// ТЕКСТЫ УРОКА 30 «Финальный проект». Узбекский — дословно из решения (docs/resheniya-react/urok-30.md, раздел 3; раунд —
// urok-30/), русский и английский — тем же смыслом. Сверх решения (печатное и подсказки): eyebrow, askDone станций,
// подсказки и образцы станций (hints, last), общие причины полей (NO30: blank, cyr, syntax, white, other) и причины станций,
// которых решение не называло (noMap, count, byHand, stuck, case, msgWrong, noLink, noAbout, loopDeps), «найди и почини»
// (askFix, goal, hints, last, no.fix), S13 (help[0], help[2], no.empty, no.nickBad, кнопки), E1 (ask, roles).
Object.assign(UI, {
  themes: [L3("Klub", 'Клуб', 'Club'), L3("Blog", 'Блог', 'Blog'), L3("Vazifalar", 'Задачи', 'Tasks')],
  themeSub: [L3("a'zolar ro'yxati", 'список участников', 'list of members'), L3("postlar", 'посты', 'posts'), L3("vazifalar ro'yxati", 'список задач', 'to-do list')],
  stations: [L3("Komponent", 'Компонент', 'Component'), L3("Props va map", 'Props и map', 'Props and map'), L3("Holat", 'Состояние', 'State'), L3("Forma", 'Форма', 'Form'), L3("Qidiruv", 'Поиск', 'Search'), L3("Sahifalar", 'Страницы', 'Pages'), L3("Server", 'Сервер', 'Server'), L3("Tillar", 'Языки', 'Languages'), L3("Internet", 'Интернет', 'Online')],
  uslub: L3("Uslub", 'Стиль', 'Style'),
  bekat: L3("Bekat", 'Станция', 'Station'),
  net: L3("Internet", 'Интернет', 'Internet'),
  netFast: L3("tez", 'быстрый', 'fast'),
  netSlow: L3("sekin", 'медленный', 'slow'),
  netOff: L3("yo'q", 'нет', 'off'),
  reload: L3("Sahifani yangilash", 'Обновить страницу', 'Reload the page'),
  reqs: L3("So'rovlar", 'Запросы', 'Requests'),
  color: L3("Rang", 'Цвет', 'Colour'),
  icon: L3("Ikonka", 'Иконка', 'Icon'),
  addFile: L3("Fayl qo'shish", 'Добавить файл', 'Add the file'),
  commitPush: L3("Commit va push", 'Commit и push', 'Commit and push'),
  addrPh: L3("o'ylab topilgan nik", 'выдуманный ник', 'made-up nickname'),
  nextIdea: L3("Keyingi qadam: o'z g'oyangiz", 'Дальше: своя идея', 'Next: your own idea'),
  pc: L3("Sizning saytingiz", 'Твой сайт', 'Your site'),
  empty: L3("Bo'sh Vite loyihasi", 'Пустой проект Vite', 'Empty Vite project')
});
// Общие причины полей станций (сверх решения).
const NO30 = {
  blank: L3("Oldin bo'sh maydonni to'ldiring.", 'Сначала заполни пустое поле.', 'Fill in the empty field first.'),
  cyr: L3("Kodda faqat lotin harflari bo'ladi. Rus harflarini olib tashlang.", 'В коде только латинские буквы. Убери русские буквы.', 'Code uses Latin letters only. Remove the Cyrillic letters.'),
  syntax: L3("Vite qizil oyna ko'rsatdi: qavs yoki qo'shtirnoq yetishmayapti. Qatorni qayta ko'ring.", 'Vite показал красное окно: не хватает скобки или кавычки. Посмотри строку ещё раз.', 'Vite showed a red overlay: a bracket or a quote is missing. Look at the line again.'),
  white: L3("Sahifa oppoq bo'lib qoldi, konsolda qizil yozuv. Yozganingizni qayta ko'ring.", 'Страница стала белой, в консоли красная запись. Посмотри ещё раз на свой код.', 'The page went white and there is a red message in the console. Look at what you wrote again.'),
  other: L3("Natija hali boshqacha. Sahifaga qarang va yana urinib ko'ring.", 'Результат пока другой. Посмотри на страницу и попробуй ещё раз.', 'The result is still different. Look at the page and try again.')
};
const C = {
  s1: {
    eyebrow: L3("Yakuniy loyiha", 'Финальный проект', 'Final project'),
    say: [
      L3("Xush kelibsiz! Bugun maxsus kun: o'z saytingizni yasaymiz, boshidan oxirigacha. Mavzuni tanlang: klub, blog yoki vazifalar ro'yxati.", 'Добро пожаловать! Сегодня особый день: делаем твой собственный сайт, от начала до конца. Выбери тему: клуб, блог или список задач.', "Welcome! Today is a special day: we build your own site from start to finish. Choose a topic: a club, a blog or a to-do list."),
      L3("Zo'r tanlov! Rostini aytsam, men shunday o'ylardim: haqiqiy saytni jamoa oylab yozadi, bizga bu og'irlik qiladi. Qani, tekshirib ko'ramiz.", 'Отличный выбор! Честно говоря, я думал так: настоящий сайт команда пишет месяцами, нам это не по силам. Давай проверим.', "Great choice! To be honest, I used to think this: a real site takes a team months to write, it is too much for us. Let's check.")
    ],
    ask: L3("Saytingiz mavzusini tanlang", 'Выбери тему своего сайта', 'Choose the topic of your site'),
    askDone: L3("Topishmoq: haqiqiy saytni bir darsda yasash mumkinmi?", 'Загадка: можно ли сделать настоящий сайт за один урок?', 'Riddle: can you build a real site in one lesson?')
  },
  s2: {
    eyebrow: L3("Xarita", 'Карта', 'Map'),
    say: [
      L3("Mana yo'limiz: to'qqizta bekat. Har bir bekat bitta mavzu: komponent, props, holat, forma, qidiruv, sahifalar, server, tillar va internet.", 'Вот наш путь: девять станций. Каждая станция — одна тема: компонент, props, состояние, форма, поиск, страницы, сервер, языки и интернет.', 'Here is our route: nine stations. Each station is one topic: component, props, state, form, search, pages, server, languages and the internet.'),
      L3("Har bekatda saytingiz bir qadam o'sadi. Bo'sh Vite loyihasidan boshlaymiz.", 'На каждой станции твой сайт вырастает на шаг. Начинаем с пустого проекта Vite.', 'At every station your site grows one step. We start with an empty Vite project.')
    ],
    ask: L3("To'qqizta bekat", 'Девять станций', 'Nine stations'),
    askDone: L3("Har bekatda sayt bir qadam o'sadi", 'На каждой станции сайт растёт на шаг', 'At every station the site grows one step'),
    help: [
      L3("Xaritadagi to'qqizta bekatga qarang.", 'Посмотри на девять станций на карте.', 'Look at the nine stations on the map.'),
      L3("Har bir bekatda bitta o'rgangan narsangizni ishlatasiz.", 'На каждой станции ты используешь одну вещь, которую уже изучил.', 'At every station you use one thing you have already learned.'),
      L3("Uy g'ishtma-g'isht quriladi.", 'Дом строится кирпич за кирпичом.', 'A house is built brick by brick.')
    ]
  },
  s3: {
    ask: L3("Header komponentini yozing: saytingiz nomi chiqsin", 'Напиши компонент Header: пусть появится название твоего сайта', 'Write the Header component: let the name of your site appear'),
    askDone: L3("Shapka tayyor", 'Шапка готова', 'The header is ready'),
    hints: [
      L3("Uchta joy bor: sarlavha matni, eksport qatori va App ichidagi teg. Qaysi biri bo'sh?", 'Три места: текст заголовка, строка export и тег внутри App. Какое пустое?', 'There are three places: the heading text, the export line and the tag inside App. Which one is empty?'),
      L3("Eksport qatori export def\u0061ult bilan boshlanadi. Komponent tegi katta harf bilan yoziladi.", 'Строка export начинается с export def\u0061ult. Тег компонента пишется с большой буквы.', 'The export line starts with export def\u0061ult. A component tag starts with a capital letter.')
    ],
    last: L3("Sarlavhaga saytingiz nomini, oxirgi qatorga export def\u0061ult Header, App'ga Header tegini yozing.", 'В заголовок — название сайта, в последнюю строку — export def\u0061ult Header, в App — тег Header.', 'Put your site name in the heading, export def\u0061ult Header on the last line and the Header tag in App.'),
    sample: ['<h1>Robot klubi</h1>', 'export def\u0061ult Header;', '<Header />'],
    no: {
      noExport: L3("Komponent eksport qilinmagan, App uni ko'rmayapti.", 'Компонент не экспортирован, App его не видит.', 'The component is not exported, so App cannot see it.'),
      lower: L3("Hechqisi yo'q! Komponent nomi katta harf bilan boshlanadi.", 'Ничего страшного! Имя компонента начинается с большой буквы.', 'No problem! A component name starts with a capital letter.')
    },
    ok: L3("Barakalla! Saytingizning shapkasi tayyor.", 'Молодец! Шапка твоего сайта готова.', 'Well done! The header of your site is ready.')
  },
  s4: {
    ask: L3("Kartochkalarni massivdan map bilan chiqaring", 'Выведи карточки из массива через map', 'Show the cards from the array with map'),
    askDone: L3("Uchta kartochka massivdan", 'Три карточки из массива', 'Three cards from the array'),
    hints: [
      L3("map har bir item uchun bitta Card tegini qaytaradi. Har bir kartochkaga nima kerak?", 'map возвращает тег Card на каждый item. Что нужно каждой карточке?', 'map returns one Card tag for each item. What does each card need?'),
      L3("key, title va text: hammasi item ichida.", 'key, title и text: всё это внутри item.', 'key, title and text: they are all inside item.')
    ],
    last: L3("item'dan key, title va text'ni bering.", 'Дай key, title и text из item.', 'Give key, title and text from item.'),
    sample: ['items.map((item) => <Card key={item.id} title={item.title} text={item.text} />)'],
    no: {
      noKey: L3("Konsolda key haqida yozuv bor.", 'В консоли запись про key.', 'There is a message about key in the console.'),
      noProps: L3("Hechqisi yo'q! Kartochkalar bo'sh. Props'ni obyektdan bering.", 'Ничего страшного! Карточки пустые. Передай props из объекта.', 'No problem! The cards are empty. Pass the props from the object.'),
      noMap: L3("Kartochkalar chiqmadi. map har bir narsadan teg qaytaradi, forEach esa hech narsa qaytarmaydi.", 'Карточки не появились. map возвращает тег для каждой вещи, а forEach ничего не возвращает.', 'No cards appeared. map returns a tag for every item, while forEach returns nothing.'),
      count: L3("Kartochkalar soni massivdagidek uchta bo'lishi kerak.", 'Карточек должно быть три, как в массиве.', 'There should be three cards, as in the array.'),
      byHand: L3("Hamma kartochka bir xil bo'lib qoldi. Matnni qo'lda yozmang, item'dan oling.", 'Все карточки одинаковые. Не пиши текст руками, бери его из item.', 'All the cards are the same. Do not type the text by hand, take it from item.')
    },
    ok: L3("Barakalla! Uchta kartochka chiqdi.", 'Молодец! Появились три карточки.', 'Well done! Three cards appeared.')
  },
  s5: {
    ask: L3("Kartochkaga yurakcha tugmasini qo'shing: bosilganda son oshsin", 'Добавь карточке кнопку-сердечко: при нажатии число растёт', 'Add a heart button to the card: the number grows when you press it'),
    askDone: L3("Yurakchalar sanayapti", 'Сердечки считают', 'The hearts are counting'),
    hints: [
      L3("onClick'ga bosilganda ishlaydigan funksiya kerak. Strelka bilan yozilganmi?", 'В onClick нужна функция, которая сработает при нажатии. Она записана стрелкой?', 'onClick needs a function that runs on a press. Is it written as an arrow?'),
      L3("Son faqat noldan katta bo'lsa ko'rinsin.", 'Число пусть видно только больше нуля.', 'Let the number show only when it is greater than zero.')
    ],
    last: L3("onClick'ga strelkali funksiya yozing: u likes'ni bittaga oshiradi. Shartda likes noldan katta bo'lsin. Namuna pastda.", 'В onClick напиши стрелку: она увеличивает likes на один. В условии likes больше нуля. Образец внизу.', 'Write an arrow in onClick: it adds one to likes. In the condition, likes is greater than zero. The sample is below.'),
    sample: ['() => setLikes(likes + 1)', 'likes > 0'],
    no: {
      called: L3("Funksiya darrov ishlab ketdi. Strelka bilan bering.", 'Функция сработала сразу. Передай её стрелкой.', 'The function ran right away. Pass it with an arrow.'),
      zero: L3("Hechqisi yo'q! Nol ham ko'rinib qoldi. Shart aniq bo'lsin: noldan katta.", 'Ничего страшного! Ноль тоже показался. Пусть условие будет точным: больше нуля.', 'No problem! The zero showed up too. Make the condition exact: greater than zero.'),
      stuck: L3("Bosildi, lekin son o'zgarmadi. setLikes'ga likes'dan bitta ko'p son bering.", 'Нажали, а число не изменилось. Дай в setLikes число на один больше likes.', 'It was pressed, but the number did not change. Give setLikes a number one more than likes.')
    },
    ok: L3("Barakalla! Yurakchalar sanayapti.", 'Молодец! Сердечки считают.', 'Well done! The hearts are counting.')
  },
  s6: {
    ask: L3("Yangi narsa qo'shadigan forma yozing", 'Напиши форму, которая добавляет новое', 'Write a form that adds a new item'),
    askDone: L3("Forma yangi kartochka qo'shadi", 'Форма добавляет новую карточку', 'The form adds a new card'),
    hints: [
      L3("Sahifa qayta ochilmasligi uchun event'da qaysi funksiya chaqiriladi?", 'Какую функцию вызвать у event, чтобы страница не открылась заново?', 'Which function of event stops the page from reloading?'),
      L3("Bo'sh nomni to'xtating, eski massivni uch nuqta bilan yangisiga soling.", 'Останови пустое имя, а старый массив переложи в новый через три точки.', 'Stop an empty name and pour the old array into a new one with the three dots.')
    ],
    last: L3("event'da preventDefault funksiyasini chaqiring, bo'sh nomni to'xtating va uch nuqta bilan yangi massiv bering. Namuna pastda.", 'Вызови у event функцию preventDefault, останови пустое имя и дай новый массив через три точки. Образец внизу.', 'Call preventDefault on event, stop an empty name and give a new array with the three dots. The sample is below.'),
    sample: ['preventDefault()', 'name === ""', '[...items, newItem]'],
    no: {
      reload: L3("Sahifa qayta ochildi.", 'Страница открылась заново.', 'The page reloaded.'),
      push: L3("Hechqisi yo'q! Holatga yangi massiv bering: uch nuqta bilan.", 'Ничего страшного! Дай состоянию новый массив: с тремя точками.', 'No problem! Give the state a new array: with the three dots.'),
      empty: L3("Unday emas: bo'sh narsa ham qo'shildi.", 'Не так: пустая вещь тоже добавилась.', 'Not quite: an empty item was added too.')
    },
    ok: L3("Barakalla! Saytingiz to'ldirilyapti.", 'Молодец! Твой сайт наполняется.', 'Well done! Your site is filling up.')
  },
  s7: {
    ask: L3("Qidiruv qo'shing: katta-kichik harf farq qilmasin", 'Добавь поиск: большие и маленькие буквы не важны', 'Add search: capital and small letters should not matter'),
    askDone: L3("Qidiruv ishlayapti", 'Поиск работает', 'Search works'),
    hints: [
      L3("Maydon qidiruv holatini o'zgartirsin, ro'yxatni emas.", 'Поле пусть меняет состояние поиска, а не список.', 'Let the field change the search state, not the list.'),
      L3("shown items'dan ajratiladi: ikkala tomon ham kichik harfda bo'lsin. Yozuv faqat bo'sh ro'yxatda chiqsin.", 'shown отбирается из items: обе стороны маленькими буквами. Запись — только при пустом списке.', 'shown is filtered from items: both sides in small letters. The message only for an empty list.')
    ],
    last: L3("Maydon setQuery'ni chaqirsin, ikkala tomonga toLowerCase qo'shing, yozuv esa shown bo'sh bo'lganda chiqsin. Namuna pastda.", 'Пусть поле вызывает setQuery, добавь toLowerCase с обеих сторон, а запись пусть появляется, когда shown пустой. Образец внизу.', 'Let the field call setQuery, add toLowerCase on both sides, and let the message show when shown is empty. The sample is below.'),
    sample: ['setQuery(e.target.value)', 'item.title.toLowerCase().includes(query.toLowerCase())', 'shown.length === 0'],
    no: {
      lost: L3("Matn o'chirilganda narsalar qaytmadi. Asl ro'yxatga tegmang.", 'Когда текст стёрли, вещи не вернулись. Не трогай исходный список.', 'When the text was erased, the items did not come back. Do not touch the original list.'),
      noMsg: L3("Hechqisi yo'q! Hech narsa topilmaganda sahifa jim.", 'Ничего страшного! Когда ничего не найдено, страница молчит.', 'No problem! When nothing is found, the page stays silent.'),
      case: L3("Katta harf bilan izlaganda hech narsa topilmadi. Ikkala tomonni ham toLowerCase bilan kichik qiling.", 'Поиск большими буквами ничего не нашёл. Сделай обе стороны маленькими через toLowerCase.', 'Searching in capital letters found nothing. Make both sides small with toLowerCase.'),
      msgWrong: L3("Yozuv narsalar bor paytda ham chiqyapti. U faqat ro'yxat bo'sh bo'lganda chiqsin.", 'Запись появляется, даже когда вещи есть. Пусть она появляется только при пустом списке.', 'The message shows even when there are items. Let it show only when the list is empty.')
    },
    ok: L3("Barakalla! Qidiruv ishlayapti.", 'Молодец! Поиск работает.', 'Well done! Search works.')
  },
  s8: {
    ask: L3("Ikki sahifa va menyu qo'shing: bosh sahifa va «Men haqimda»", 'Добавь две страницы и меню: главная и «Обо мне»', 'Add two pages and a menu: home and «About me»'),
    askDone: L3("Saytda sahifalar va menyu bor", 'На сайте есть страницы и меню', 'The site has pages and a menu'),
    hints: [
      L3("Har bir sahifaga Route kerak: path va element. Menyuda qaysi teg sahifani qayta yuklamaydi?", 'Каждой странице нужен Route: path и element. Какой тег в меню не перезагружает страницу?', 'Each page needs a Route: path and element. Which tag in the menu does not reload the page?'),
      L3("Noma'lum manzil uchun path yulduzcha bo'ladi.", 'Для неизвестного адреса path — звёздочка.', 'For an unknown address the path is a star.')
    ],
    last: L3("Menyuga about sahifasiga NavLink, Route'larga about sahifasi va yulduzcha yozing. Namuna pastda.", 'В меню — NavLink на страницу about, в Route — страницу about и звёздочку. Образец внизу.', 'In the menu, a NavLink to the about page; in the Routes, the about page and the star. The sample is below.'),
    sample: ['<NavLink to="/about">Men haqimda</NavLink>', '<Route path="/about" element={<About />} />', '<Route path="*" element={<NotFound />} />'],
    no: {
      aTag: L3("Sahifa qayta yuklandi. Menyuda NavLink bo'lsin.", 'Страница перезагрузилась. В меню пусть будет NavLink.', 'The page reloaded. Use NavLink in the menu.'),
      no404: L3("Hechqisi yo'q! Noma'lum manzilda ekran bo'sh.", 'Ничего страшного! На неизвестном адресе экран пустой.', 'No problem! On an unknown address the screen is empty.'),
      noLink: L3("Menyuda about sahifasiga havola yo'q. NavLink'ning to qiymatiga qarang.", 'В меню нет ссылки на страницу about. Посмотри на значение to у NavLink.', 'The menu has no link to the about page. Look at the to value of NavLink.'),
      noAbout: L3("Havola bosildi, lekin Men haqimda sahifasi chiqmadi. Route'dagi path va element'ga qarang.", 'Ссылку нажали, а страница «Обо мне» не появилась. Посмотри на path и element в Route.', 'The link was pressed, but the «About me» page did not appear. Look at path and element in Route.')
    },
    ok: L3("Barakalla! Saytingizda endi sahifalar bor.", 'Молодец! Теперь на твоём сайте есть страницы.', 'Well done! Your site now has pages.')
  },
  s9: {
    ask: L3("Ma'lumotni serverdan oling: yuklanish va xatoni ham ko'rsating", 'Получи данные с сервера: покажи и загрузку, и ошибку', 'Get the data from the server: show loading and the error too'),
    askDone: L3("Ma'lumot serverdan keladi", 'Данные приходят с сервера', 'The data comes from the server'),
    hints: [
      L3("So'rov sahifa ochilganda bir marta ketsin. Massivga nima yoziladi?", 'Запрос пусть уходит один раз при открытии. Что пишется в массив?', 'Let the request go once when the page opens. What goes into the array?'),
      L3("Holatga javobning data qismi tushsin. Yuklanish har qanday holatda tugasin.", 'В состояние — часть data из ответа. Загрузка пусть заканчивается в любом случае.', 'Put the data part of the response into the state. Let loading end in any case.')
    ],
    last: L3("Massivni bo'sh qoldiring, holatga res.data'dan oltita narsa bering va oxirida finally yozing. Namuna pastda.", 'Оставь массив пустым, дай в состояние шесть вещей из res.data, а в конце напиши finally. Образец внизу.', 'Leave the array empty, put six things from res.data into the state and write finally at the end. The sample is below.'),
    sample: ['}, []);', 'res.data.slice(0, 6)', '.finally(() => setLoading(false));'],
    no: {
      loop: L3("So'rovlar to'xtamay ketdi. So'rov useEffect ichida bo'lsin.", 'Запросы пошли без остановки. Запрос должен быть внутри useEffect.', 'The requests never stop. The request should be inside useEffect.'),
      loopDeps: L3("So'rovlar to'xtamay ketdi. Bo'sh massiv qo'ying: so'rov faqat bir marta ketadi.", 'Запросы пошли без остановки. Поставь пустой массив: запрос уйдёт один раз.', 'The requests never stop. Put an empty array: the request goes only once.'),
      noData: L3("Hechqisi yo'q! Holatga butun javob tushdi. data qismini oling.", 'Ничего страшного! В состояние попал весь ответ. Возьми часть data.', 'No problem! The whole response went into the state. Take the data part.'),
      forever: L3("Unday emas: internet yo'q bo'lganda yuklanish abadiy qoldi.", 'Не так: без интернета загрузка осталась навсегда.', 'Not quite: without the internet, loading stays forever.')
    },
    ok: L3("Barakalla! Saytingiz serverdan ma'lumot olyapti.", 'Молодец! Твой сайт получает данные с сервера.', 'Well done! Your site gets data from the server.')
  },
  s10: {
    ask: L3("Uchta matnni o'zbek va rus tilida lug'atga yozing", 'Запиши три текста в словарь на узбекском и русском', 'Write three texts into the dictionary in Uzbek and Russian'),
    askDone: L3("Sayt ikki tilda", 'Сайт на двух языках', 'The site speaks two languages'),
    hints: [
      L3("Rus lug'atida uchta so'z kerak: sarlavha, tugma va topilmadi yozuvi.", 'В русском словаре нужны три слова: заголовок, кнопка и запись «ничего не найдено».', 'The Russian dictionary needs three words: the heading, the button and the not found message.'),
      L3("t'ga lug'atdagi kalit beriladi: kalit lug'atdagidek yozilsin.", 'В t передаётся ключ из словаря: пиши его так же, как в словаре.', 't gets a key from the dictionary: write it exactly as in the dictionary.')
    ],
    last: L3("Rus so'zlarini yozing va t'ga title kalitini bering.", 'Напиши русские слова и передай в t ключ title.', 'Write the Russian words and pass the title key to t.'),
    sample: ['title: "Клуб роботов"', 'add: "Добавить"', 'none: "Ничего не найдено"', 't("title")'],
    no: {
      keyShown: L3("Sahifada kalit ko'rinyapti.", 'На странице виден ключ.', 'The key shows on the page.'),
      sameLang: L3("Hechqisi yo'q! Til almashdi, matn esa o'zgarmadi.", 'Ничего страшного! Язык сменился, а текст не изменился.', 'No problem! The language changed, but the text did not.')
    },
    ok: L3("Barakalla! Saytingiz ikki tilda gapiryapti.", 'Молодец! Твой сайт говорит на двух языках.', 'Well done! Your site speaks two languages.')
  },
  s11: {
    eyebrow: L3("Uslub", 'Стиль', 'Style'),
    say: [L3("Endi saytingizga o'z ko'rinishini bering: rang va shapkadagi ikonka. Bu bekat majburiy emas, lekin chiroyli!", 'Теперь дай сайту свой вид: цвет и иконку в шапке. Эта станция не обязательна, но красиво!', "Now give your site its own look: a colour and an icon in the header. This station is optional, but it's pretty!")],
    ask: L3("Rang va ikonkani tanlang", 'Выбери цвет и иконку', 'Choose a colour and an icon'),
    askDone: L3("Sayt endi sizniki", 'Сайт теперь твой', 'The site is yours now'),
    ok: L3("Ajoyib! Sayt endi aynan sizniki.", 'Отлично! Теперь сайт именно твой.', 'Great! The site is truly yours now.')
  },
  s12: {
    eyebrow: L3("Toping va tuzating", 'Найди и почини', 'Find and fix'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и почини', 'Tap the broken line and fix it'),
    askFix: L3("Endi tuzatishni tanlang", 'Теперь выбери исправление', 'Now choose the fix'),
    askDone: L3("Sayt yana ishlayapti", 'Сайт снова работает', 'The site works again'),
    r: [{ say: L3("Bu yerda ikki mavzu to'qnashdi: forma va massiv. Qaysi qator ro'yxatni buzdi?", 'Здесь столкнулись две темы: форма и массив. Какая строка сломала список?', 'Two topics collided here: the form and the array. Which line broke the list?') }, { say: null }, { say: null }],
    goal: [
      L3("Qo'shish bosildi: sahifa oppoq", 'Нажали «Добавить»: страница белая', 'Pressed «Add»: the page is white'),
      L3("Serverga so'rovlar to'xtamayapti", 'Запросы к серверу не останавливаются', 'The requests to the server never stop'),
      L3("Qidiruv o'chirildi, narsalar qaytmadi", 'Поиск стёрли, а вещи не вернулись', 'The search was erased, but the items did not come back')
    ],
    hints: [
      L3("Natijaga qarang: qaysi mavzu buzildi?", 'Посмотри на результат: какая тема сломалась?', 'Look at the result: which topic broke?'),
      L3("Holatga nima yozilayotganiga va useEffect massiviga qarang.", 'Посмотри, что пишется в состояние и что в массиве useEffect.', 'Look at what goes into the state and into the useEffect array.')
    ],
    last: [
      L3("setItems'ga son tushyapti: push massiv emas, son qaytaradi. Shu qatorni bosing.", 'В setItems попадает число: push возвращает не массив, а число. Нажми эту строку.', 'A number goes into setItems: push returns a number, not an array. Tap that line.'),
      L3("useEffect'ning massivi yo'q: so'rov har chizishda ketadi. Yopilish qatorini bosing.", 'У useEffect нет массива: запрос уходит при каждой отрисовке. Нажми строку закрытия.', 'useEffect has no array: the request goes on every render. Tap the closing line.'),
      L3("Qidiruv maydoni items'ni o'zgartiryapti. onChange qatorini bosing.", 'Поле поиска меняет items. Нажми строку onChange.', 'The search field changes items. Tap the onChange line.')
    ],
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      fix: L3("Bu tuzatish yordam bermadi. Natijaga qarang va boshqasini tanlang.", 'Это исправление не помогло. Посмотри на результат и выбери другое.', 'This fix did not help. Look at the result and choose another one.')
    },
    ok: L3("Barakalla! Saytingiz yana ishlayapti.", 'Молодец! Твой сайт снова работает.', 'Well done! Your site works again.')
  },
  s13: {
    eyebrow: L3("Internet", 'Интернет', 'Online'),
    say: [
      L3("Oxirgi bekat: internet! build, push va Vercel. Bularni bilasiz, men tez ko'rsataman.", 'Последняя станция: интернет! build, push и Vercel. Ты это знаешь, я покажу быстро.', 'The last station: the internet! build, push and Vercel. You know these, so I will show them quickly.'),
      L3("Endi siz: vercel.json faylini qo'shing va push qiling. Keyin manzil o'ylab toping: haqiqiy ism-familiya emas, o'ylab topilgan nik.", 'Теперь ты: добавь файл vercel.json и сделай push. Потом придумай адрес: не настоящие имя и фамилию, а выдуманный ник.', 'Now you: add the vercel.json file and push. Then come up with an address: not your real full name, but a made-up nickname.')
    ],
    ask: L3("vercel.json qo'shing, push qiling va manzilni yozing", 'Добавь vercel.json, сделай push и напиши адрес', 'Add vercel.json, push and write the address'),
    askDone: L3("Sayt internetda", 'Сайт в интернете', 'The site is online'),
    help: [
      L3("Tugmalarga va manzil maydoniga qarang.", 'Посмотри на кнопки и на поле адреса.', 'Look at the buttons and at the address field.'),
      L3("Bu nom band bo'lsa, Vercel manzil oxiriga o'zi qo'shimcha qo'shadi.", 'Если это имя занято, Vercel сам добавит что-то в конец адреса.', 'If this name is taken, Vercel adds something to the end of the address by itself.'),
      L3("Uyingizga manzil qo'yganday: endi do'stlaringiz sizni topa oladi.", 'Как вывеска с адресом на доме: теперь друзья тебя найдут.', 'Like putting an address on your house: now your friends can find you.')
    ],
    no: {
      cyr: L3("Manzilda faqat lotin harflari, raqam va chiziqcha bo'ladi.", 'В адресе только латинские буквы, цифры и дефис.', 'The address has only Latin letters, digits and hyphens.'),
      space: L3("Hechqisi yo'q! Manzilda bo'sh joy bo'lmaydi. Chiziqcha qo'ying.", 'Ничего страшного! В адресе не бывает пробелов. Поставь дефис.', 'No problem! An address has no spaces. Put a hyphen.'),
      noJson: L3("Unday emas: Men haqimda sahifasi to'g'ridan-to'g'ri ochilmadi. vercel.json joyidami?", 'Не так: страница «Обо мне» напрямую не открылась. vercel.json на месте?', 'Not quite: the «About me» page did not open directly. Is vercel.json in place?'),
      empty: L3("Oldin manzilga nom yozing.", 'Сначала напиши имя для адреса.', 'First write a name for the address.'),
      nickBad: L3("Manzil uchun ikki-yigirmata belgi: lotin harflari, raqam va chiziqcha.", 'Для адреса нужно от двух до двадцати знаков: латинские буквы, цифры и дефис.', 'The address needs two to twenty characters: Latin letters, digits and hyphens.')
    },
    ok: L3("Saytingiz internetda! Havolani do'stlaringizga yuboring.", 'Твой сайт в интернете! Отправь ссылку друзьям.', 'Your site is online! Send the link to your friends.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, haqiqiy saytni bir darsda yasab bo'lmaydi degandim? Adashibman! Siz to'qqizta bekatdan o'tdingiz va saytingiz internetda.", 'Помнишь, я говорил, что настоящий сайт за один урок не сделать? Я ошибся! Позади девять станций, и твой сайт в интернете.', 'Remember I said a real site cannot be built in one lesson? I was wrong! You passed nine stations and your site is online.'),
      L3("Komponentlar, props, holat, forma, qidiruv, sahifalar, server, tillar va internet. Hammasini o'zingiz yozdingiz.", 'Компоненты, props, состояние, форма, поиск, страницы, сервер, языки и интернет. Весь этот код — твой.', 'Components, props, state, a form, search, pages, a server, languages and the internet. You wrote all of it yourself.'),
      L3("Endi o'z g'oyangizni o'ylab toping va uni React'da yasang. Siz bunga tayyorsiz! Omad!", 'Теперь придумай свою идею и сделай её на React. У тебя для этого всё есть! Удачи!', 'Now come up with your own idea and build it in React. You are ready for it! Good luck!')
    ],
    ask: L3("Saytingiz internetda", 'Твой сайт в интернете', 'Your site is online')
  }
};
