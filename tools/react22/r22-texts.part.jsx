// ТЕКСТЫ УРОКА 22 «React Router — часть 1». Узбекский — дословно из решения (docs/resheniya-react/urok-22.md, раздел 3, с
// правкой Р1 редактора: «qiya chiziq»), русский и английский — тем же смыслом. Сверх решения (печатное и подсказки): eyebrow,
// ask показов, askDone, s4.ph / hints / no (noQuotes, other, other2, crash, syntax, empty, cyr), s5.askTwin / askDone / opts,
// s8.askDone / hints / no.order, s9.askFix / askDone / hints / last / no.fix, s10.askDone / ph / hints / checks / no (path,
// syntax, white, fill, cyr, home), e1.ask / roles.
Object.assign(UI, {
  goTo: L3("Manzil: {q}", 'Адрес: {q}', 'Address: {q}'),
  addrHint: L3("Manzil satri", 'Адресная строка', 'Address bar'),
  term: L3("Terminal", 'Терминал', 'Terminal'),
  slot: L3("Bu yerga", 'Сюда', 'Here')
});
const NO_SYNTAX = L3("Hechqisi yo'q! Qizil oyna chiqdi: Vite faylni o'qiy olmadi. Qavslar va belgilarni tekshiring.", 'Ничего страшного! Вышло красное окно: Vite не смог прочитать файл. Проверь скобки и знаки.', "No problem! A red window came up: Vite couldn't read the file. Check the brackets and signs.");
const NO_EMPTY = L3("Oldin maydonga yozing.", 'Сначала напиши в поле.', 'First write in the field.');
const NO_CYR = L3("Hechqisi yo'q! Kodda faqat lotin harflari bo'ladi.", 'Ничего страшного! В коде только латинские буквы.', 'No problem! Code uses only Latin letters.');
const NO_WHITE = L3("Hechqisi yo'q! Oq sahifa chiqdi. Konsoldagi qizil yozuvni o'qing: u qaysi nom topilmaganini aytadi.", 'Ничего страшного! Страница побелела. Прочитай красную строку в консоли: она подскажет, какое имя не нашлось.', "No problem! The page went white. Read the red line in the console: it tells you which name wasn't found.");
const HINT_SAMPLE = L3("Pastdagi namunaga qarang va xuddi shunday yozing.", 'Посмотри на образец внизу и напиши так же.', 'Look at the sample below and write the same.');
const NO_HTML = L3("Unday emas: React saytida manzil oxirida html bo'lmaydi.", 'Не то: в React-сайте в конце адреса нет html.', "Not that: in a React site, the address doesn't end with html.");
const C = {
  s1: {
    eyebrow: L3("Sahifalar", 'Страницы', 'Pages'),
    say: [
      L3("Saytimiz katta bo'lib ketdi: bosh sahifa, do'kon, profil, qidiruv, hammasi bitta uzun lentada. Alohida sahifalar kerak!", 'Наш сайт разросся: главная, лавка, профиль, поиск, всё одной длинной лентой. Нужны отдельные страницы!', 'Our site has grown: home, shop, profile, search, all in one long strip. We need separate pages!'),
      L3("HTML kursida har bir sahifa alohida fayl edi-ku. Men aniq bilaman: shop.html faylini yaratib, ichiga do'konni qo'ysam bo'ldi. Qani, shu manzilni ochib ko'ring.", 'В курсе HTML каждая страница была отдельным файлом. Я точно знаю: создам файл shop.html, положу в него лавку, и готово. Ну-ка, открой этот адрес.', 'In the HTML course every page was a separate file. I know for sure: I create a shop.html file, put the shop in it, and that is it. Go on, open that address.'),
      L3("Bo'm-bo'sh! React bu faylni bilmaydi ham. Unda React saytida sahifalar qanday yasaladi? Bugun bilib olamiz.", 'Совсем пусто! React даже не знает этот файл. Тогда как делают страницы в React-сайте? Сегодня узнаем.', "Completely empty! React doesn't even know this file. Then how are pages made in a React site? Today we find out.")
    ],
    ask: L3("Manzil satriga shop.html yozib oching", 'Напиши в адресной строке shop.html и открой', 'Type shop.html into the address bar and open it'),
    askDone: L3("Topishmoq: har bir sahifa uchun alohida HTML fayl kerakmi?", 'Загадка: нужен ли отдельный HTML-файл на каждую страницу?', 'Riddle: does every page need its own HTML file?'),
    hint: L3("Manzil satrini bosing, oxiriga qiya chiziq va shop.html yozing, keyin Enter bosing.", 'Нажми на адресную строку, допиши в конце косую черту и shop.html, потом нажми Enter.', 'Click the address bar, add a slash and shop.html at the end, then press Enter.')
  },
  s2: {
    eyebrow: L3("React Router", 'React Router', 'React Router'),
    say: [
      L3("Sahifalar uchun maxsus kutubxona bor: React Router. Terminalda npm install react-router yozamiz. package.json faylida yangi qator paydo bo'ldi.", 'Для страниц есть особая библиотека: React Router. В терминале пишем npm install react-router. В файле package.json появилась новая строка.', 'There is a special library for pages: React Router. In the terminal we type npm install react-router. A new line appeared in the package.json file.'),
      L3("Eski videolarda react-router-dom deb yozilgan bo'lishi mumkin. Yangi versiyada hammasi react-router ichida.", 'В старых видео может быть написано react-router-dom. В новой версии всё внутри react-router.', 'Old videos may say react-router-dom. In the new version everything is inside react-router.'),
      L3("Har bir sahifa bu oddiy komponent. Ularni pages papkasiga qo'yamiz: Home, Shop va Profile.", 'Каждая страница — это обычный компонент. Кладём их в папку pages: Home, Shop и Profile.', 'Every page is an ordinary component. We put them into the pages folder: Home, Shop and Profile.')
    ],
    help: [
      L3("Terminaldagi buyruqqa va pages papkasidagi uchta faylga qarang.", 'Посмотри на команду в терминале и на три файла в папке pages.', 'Look at the command in the terminal and the three files in the pages folder.'),
      L3("Sahifa React'da alohida fayl emas, alohida komponent.", 'Страница в React — не отдельный файл, а отдельный компонент.', 'In React a page is not a separate file but a separate component.'),
      L3("Bitta kitob, ichida boblar bor: varaqlaysiz, kitob o'sha-o'sha.", 'Одна книга, внутри главы: листаешь, а книга та же.', 'One book with chapters inside: you turn the pages, and it is the same book.')
    ],
    ask: L3("Kuzating: React Router qanday o'rnatiladi?", 'Смотри: как ставится React Router?', 'Watch: how is React Router installed?'),
    askDone: L3("Har bir sahifa alohida komponent", 'Каждая страница — отдельный компонент', 'Every page is a separate component')
  },
  s3: {
    eyebrow: L3("Routes va Route", 'Routes и Route', 'Routes and Route'),
    say: [
      L3("Butun ilova BrowserRouter ichiga o'raladi, bu main.jsx faylida. App ichida esa Routes, uning ichida har bir sahifa uchun Route.", 'Всё приложение оборачивается в BrowserRouter, это в файле main.jsx. А в App — Routes, а в нём на каждую страницу свой Route.', 'The whole app is wrapped in BrowserRouter, in the main.jsx file. And inside App there is Routes, with a Route for every page inside it.'),
      L3("Route ikki narsani bog'laydi: path, ya'ni manzil degani, va element, ya'ni shu manzilda qaysi komponent chiqishi degani.", 'Route связывает две вещи: path, то есть адрес, и element, то есть какой компонент выйдет по этому адресу.', 'Route links two things: path, that is the address, and element, that is which component shows up at that address.'),
      L3("Manzilga shop yozamiz: do'kon chiqdi. profile yozamiz: profil. Topishmoq yechildi: HTML fayl bitta, Router manzilga qarab komponentni almashtiradi.", 'Пишем в адрес shop: вышла лавка. Пишем profile: профиль. Загадка разгадана: HTML-файл один, Router меняет компонент по адресу.', 'We type shop into the address: the shop shows up. We type profile: the profile. Riddle solved: there is one HTML file, and Router swaps the component by the address.')
    ],
    help: [
      L3("Har bir Route'dagi path va element juftiga qarang.", 'Посмотри на пару path и element в каждом Route.', 'Look at the path and element pair in every Route.'),
      L3("Manzil o'zgarsa, Router mos komponentni chiqaradi. npm run dev paytida ham, haqiqiy saytda ham shunday.", 'Меняется адрес — Router выводит нужный компонент. И при npm run dev, и на настоящем сайте — так же.', 'When the address changes, Router shows the matching component. Both with npm run dev and on the real site.'),
      L3("Liftdagi tugmalar kabi: qavat raqamini bossangiz, o'sha qavat ochiladi.", 'Как кнопки в лифте: нажимаешь номер этажа — открывается этот этаж.', 'Like the buttons in a lift: press the floor number, and that floor opens.')
    ],
    ask: L3("Kuzating: manzil o'zgarsa, nima bo'ladi?", 'Смотри: что будет, когда меняется адрес?', 'Watch: what happens when the address changes?'),
    askDone: L3("HTML fayl bitta, Router komponentni almashtiradi", 'HTML-файл один, Router меняет компонент', 'One HTML file, Router swaps the component')
  },
  s4: {
    eyebrow: L3("Route", 'Route', 'Route'),
    ask: [
      L3("Do'kon manzilida qaysi komponent chiqsin? Yozing", 'Какой компонент выйдет по адресу лавки? Напиши', 'Which component shows up at the shop address? Write it'),
      L3("Profil sahifasiga manzil bering", 'Дай адрес странице профиля', 'Give the profile page an address')
    ],
    askDone: L3("Ikkala sahifa ham ochilyapti", 'Обе страницы открываются', 'Both pages open'),
    ph: ['<…', '"/…"'],
    hints: [
      [
        L3("Bu Route do'kon manzili uchun. Do'kon komponentining nomi nima?", 'Этот Route для адреса лавки. Как называется компонент лавки?', 'This Route is for the shop address. What is the shop component called?'),
        L3("element'ga komponent tegi kerak: burchakli qavslar, nom va qiya chiziq.", 'В element нужен тег компонента: угловые скобки, имя и косая черта.', 'element needs the component tag: angle brackets, the name and a slash.'),
        HINT_SAMPLE
      ],
      [
        L3("Profil sahifasi qaysi manzilda ochilsin?", 'По какому адресу будет открываться профиль?', 'At which address should the profile open?'),
        L3("Manzil matn: qo'shtirnoq ichida, qiya chiziq va profile.", 'Адрес — это текст: в кавычках, косая черта и profile.', 'The address is text: in quotes, a slash and profile.'),
        HINT_SAMPLE
      ]
    ],
    no: {
      bare: L3("element atributiga komponent nomi emas, uning tegi kerak.", 'В атрибут element нужно не имя компонента, а его тег.', "The element attribute needs the component's tag, not its name."),
      str: L3("Hechqisi yo'q! Qo'shtirnoq ichida bu oddiy so'z: sahifada do'kon emas, Shop so'zi chiqdi.", 'Ничего страшного! В кавычках это просто слово: на странице вышла не лавка, а слово Shop.', 'No problem! In quotes it is just a word: the page shows the word Shop, not the shop.'),
      lower: L3("Unday emas: kichik harf bilan React buni HTML tegi deb o'ylaydi.", 'Не то: с маленькой буквы React думает, что это тег HTML.', 'Not that: with a small letter React thinks it is an HTML tag.'),
      okSlash: L3("Ishladi! Lekin odatda manzil qiya chiziq bilan boshlanadi.", 'Сработало! Но обычно адрес начинается с косой черты.', 'It worked! But an address usually starts with a slash.'),
      file: L3("Hechqisi yo'q! Bu fayl nomi. Manzil saytdagi yo'l: qiya chiziq va profile.", 'Ничего страшного! Это имя файла. Адрес — путь на сайте: косая черта и profile.', 'No problem! That is a file name. The address is the path on the site: a slash and profile.'),
      html: NO_HTML,
      noQuotes: L3("Manzil bu matn: uni qo'shtirnoq ichiga oling.", 'Адрес — это текст: возьми его в кавычки.', 'The address is text: put it in quotes.'),
      other: L3("Bu manzilda boshqa sahifa chiqdi. Do'kon komponentini yozing.", 'По этому адресу вышла другая страница. Напиши компонент лавки.', 'A different page showed up at this address. Write the shop component.'),
      other2: L3("Profil manzilida profil ochilmadi. Manzilni tekshiring.", 'По адресу профиля профиль не открылся. Проверь адрес.', "The profile didn't open at the profile address. Check the address."),
      crash: NO_WHITE,
      syntax: NO_SYNTAX,
      empty: NO_EMPTY,
      cyr: NO_CYR
    },
    ok: L3("Barakalla! Manzil yozildi va sahifa ochildi.", 'Молодец! Адрес записан, и страница открылась.', 'Well done! The address is written and the page opened.')
  },
  s5: {
    eyebrow: L3("Nima chiqadi?", 'Что выйдет?', 'What will show up?'),
    ask: L3("Nima chiqadi? Variantni tanlang", 'Что выйдет? Выбери вариант', 'What will show up? Choose an option'),
    askTwin: L3("Yana bittasi: nima chiqadi?", 'Ещё один: что выйдет?', 'One more: what will show up?'),
    askDone: L3("Router qanday ishlashini bilasiz", 'Ты знаешь, как работает Router', 'You know how Router works'),
    right: L3("To'ppa-to'g'ri! Router qanday ishlashini tushundingiz.", 'Точно! Теперь ясно, как работает Router.', 'Exactly! You understood how Router works.'),
    why: L3("Qiziq-a? Bunday manzilli Route yo'q, shuning uchun sahifa bo'sh qoldi. Bunday paytda nima ko'rsatishni keyingi darsda o'rganamiz.", 'Интересно, да? Route с таким адресом нет, поэтому страница осталась пустой. Что показывать в таком случае, узнаем на следующем уроке.', "Interesting, right? There is no Route with that address, so the page stayed empty. What to show in that case we learn in the next lesson."),
    no: L3("Shu manzilli Route bormi? Route qayerda turibdi?", 'Есть ли Route с таким адресом? Где стоит Route?', 'Is there a Route with that address? Where does the Route stand?'),
    opts: {
      home: L3("Bosh sahifa", 'Главная', 'Home page'),
      shop: L3("Do'kon", 'Лавка', 'Shop'),
      profile: L3("Profil", 'Профиль', 'Profile'),
      empty: L3("Faqat Kodi Run sarlavhasi", 'Только заголовок Kodi Run', 'Only the Kodi Run heading'),
      err: L3("Oq sahifa, qizil yozuv", 'Белая страница, красная строка', 'A white page, a red line')
    }
  },
  s6: {
    eyebrow: L3("Link", 'Link', 'Link'),
    say: [
      L3("Manzilni har safar qo'lda yozmaymiz, menyu kerak. Router'da buning uchun Link bor. to atributiga manzil yoziladi.", 'Писать адрес руками каждый раз не будем, нужно меню. Для этого в Router есть Link. Адрес пишется в атрибут to.', "We won't type the address by hand every time, we need a menu. Router has Link for that. The address goes into the to attribute."),
      L3("Bosamiz: do'kon, profil, bosh sahifa. Manzil va sahifa almashyapti, oq miltillash yo'q. Menyu Routes'dan tashqarida, shuning uchun hamma sahifada bor.", 'Нажимаем: лавка, профиль, главная. Адрес и страница меняются, белой вспышки нет. Меню вне Routes, поэтому оно есть на всех страницах.', "We click: shop, profile, home. The address and page change, with no white flash. The menu is outside Routes, so it's on every page.")
    ],
    help: [
      L3("Menyudagi Link teglariga va manzil satriga qarang.", 'Посмотри на теги Link в меню и на адресную строку.', 'Look at the Link tags in the menu and at the address bar.'),
      L3("Link sahifani qayta yuklamay, faqat manzil va komponentni almashtiradi.", 'Link не перезагружает страницу, а меняет только адрес и компонент.', "Link doesn't reload the page, it only swaps the address and the component."),
      L3("Xonalar orasidagi eshik kabi: ko'chaga chiqmay, boshqa xonaga o'tasiz.", 'Как дверь между комнатами: не выходя на улицу, переходишь в другую комнату.', 'Like a door between rooms: you go to another room without going outside.')
    ],
    ask: L3("Kuzating: Link bosilganda nima bo'ladi?", 'Смотри: что будет, когда нажимают Link?', 'Watch: what happens when Link is clicked?'),
    askDone: L3("Link sahifani qayta yuklamaydi", 'Link не перезагружает страницу', "Link doesn't reload the page")
  },
  s7: {
    eyebrow: L3("a yoki Link", 'a или Link', 'a or Link'),
    say: [
      L3("Nega oddiy a tegi emas? Tekshiramiz. Menyuda tangalar bor, ular App holatida. Link bilan yuramiz: tangalar bir yuz yigirma, joyida.", 'Почему не обычный тег a? Проверим. В меню есть монеты, они в состоянии App. Ходим через Link: монет сто двадцать, на месте.', 'Why not an ordinary a tag? Let us check. The menu has coins, they are in the App state. We move with Link: a hundred and twenty coins, still there.'),
      L3("Endi a tegini qo'yamiz. Oq miltillash, ya'ni sayt boshidan yuklandi degani. Tangalar yana yuzta bo'lib qoldi! Holat o'chib ketdi.", 'Теперь ставим тег a. Белая вспышка, то есть сайт загрузился заново. Монет снова сто! Состояние стёрлось.', 'Now we put an a tag. A white flash, that means the site loaded from the start. A hundred coins again! The state got wiped.'),
      L3("Qoida: o'z saytingiz ichida Link, boshqa saytga a tegi.", 'Правило: внутри своего сайта — Link, на другой сайт — тег a.', 'The rule: inside your own site, Link; to another site, the a tag.')
    ],
    help: [
      L3("Tangalar soniga va oq miltillashga qarang.", 'Посмотри на число монет и на белую вспышку.', 'Look at the number of coins and the white flash.'),
      L3("a tegi saytni qayta yuklaydi va holat yo'qoladi. Link esa yo'q.", 'Тег a перезагружает сайт, и состояние пропадает. А Link — нет.', "The a tag reloads the site and the state is lost. Link doesn't."),
      L3("Boshqa xonaga o'tish uchun uydan chiqib, qaytadan kirishga hojat yo'q.", 'Чтобы перейти в другую комнату, не нужно выходить из дома и заходить снова.', "To go to another room, you don't need to leave the house and come in again.")
    ],
    ask: L3("Kuzating: tangalar nima bo'ladi?", 'Смотри: что будет с монетами?', 'Watch: what happens to the coins?'),
    askDone: L3("Sayt ichida Link, boshqa saytga a", 'Внутри сайта Link, на другой сайт a', 'Inside the site Link, to another site a')
  },
  s8: {
    eyebrow: L3("Menyu", 'Меню', 'Menu'),
    ask: L3("Saytga menyu yig'ing: tangalar o'tishda saqlansin", 'Собери меню сайта: пусть монеты сохраняются при переходе', 'Build the site menu: the coins should stay when moving between pages'),
    askDone: L3("Menyu ishlayapti, tangalar joyida", 'Меню работает, монеты на месте', 'The menu works, the coins are still there'),
    hints: [
      L3("Kod tepadan pastga yoziladi. Hozir qaysi qism kerak?", 'Код пишется сверху вниз. Какой кусочек нужен сейчас?', 'Code is written top to bottom. Which piece is needed now?'),
      L3("Menyu nav ichida, har bir havola Link bilan ochilib yopiladi.", 'Меню внутри nav, каждая ссылка открывается и закрывается Link.', 'The menu is inside nav, every link opens and closes with Link.'),
      L3("Yonib turgan joyga qarang va shu joyga mos bo'lakni bosing.", 'Посмотри на горящее место и нажми подходящий кусочек.', 'Look at the glowing place and press the piece that fits it.')
    ],
    no: {
      aTag: L3("a tegi bilan sayt qayta yuklandi va tangalar yo'qoldi.", 'С тегом a сайт перезагрузился, и монеты пропали.', 'With the a tag the site reloaded and the coins were lost.'),
      href: L3("Hechqisi yo'q! Link'da manzil to atributiga yoziladi.", 'Ничего страшного! У Link адрес пишется в атрибут to.', 'No problem! With Link, the address goes into the to attribute.'),
      html: NO_HTML,
      order: L3("Hechqisi yo'q! Bu bo'lak keyinroq kerak. Yonib turgan joyga qarang.", 'Ничего страшного! Этот кусочек нужен позже. Посмотри на горящее место.', 'No problem! This piece is needed later. Look at the glowing place.')
    },
    ok: L3("Juda zo'r! Menyu ishlayapti, tangalar joyida.", 'Очень круто! Меню работает, монеты на месте.', 'Really great! The menu works, the coins are still there.')
  },
  s9: {
    eyebrow: L3("Buzilgan sahifalar", 'Сломанные страницы', 'Broken pages'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и исправь', 'Press the broken line and fix it'),
    askFix: L3("To'g'ri tuzatishni tanlang", 'Выбери правильное исправление', 'Choose the right fix'),
    askDone: L3("Uchala sayt ham ishlayapti", 'Все три сайта работают', 'All three sites work'),
    hints: [
      L3("Sahifaga va konsolga qarang: qaysi komponentda xato chiqdi?", 'Посмотри на страницу и консоль: в каком компоненте вышла ошибка?', 'Look at the page and the console: which component had the error?'),
      L3("Ikkala faylni ham ko'ring: main.jsx va App.jsx.", 'Посмотри оба файла: main.jsx и App.jsx.', 'Look at both files: main.jsx and App.jsx.')
    ],
    last: [
      L3("main.jsx faylida App BrowserRouter ichida emas.", 'В файле main.jsx App не внутри BrowserRouter.', 'In the main.jsx file, App is not inside BrowserRouter.'),
      L3("Do'kon havolasida manzil to emas, href atributida turibdi.", 'В ссылке на лавку адрес стоит не в to, а в атрибуте href.', 'In the shop link, the address is in the href attribute, not in to.'),
      L3("Do'kon Route'ida element'ga komponent nomi yozilgan, tegi emas.", 'В Route лавки в element записано имя компонента, а не его тег.', "In the shop Route, element has the component's name, not its tag.")
    ],
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      fix: L3("Bu tuzatish ishlamadi. Sahifa va konsolga qarang, boshqasini tanlang.", 'Это исправление не сработало. Посмотри на страницу и консоль, выбери другое.', "This fix didn't work. Look at the page and the console, choose another one.")
    },
    ok: L3("Barakalla! Sahifalar yana ochilyapti.", 'Молодец! Страницы снова открываются.', 'Well done! The pages open again.')
  },
  s10: {
    eyebrow: L3("Men haqimda", 'Обо мне', 'About me'),
    say: [
      L3("Endi o'z sahifangiz! Men haqimda sahifasini yasang: fayl, import, Route va menyudagi Link.", 'Теперь своя страница! Сделай страницу «Обо мне»: файл, import, Route и Link в меню.', 'Now your own page! Make an About me page: the file, the import, the Route and a Link in the menu.')
    ],
    ask: L3("About sahifasini yarating va menyuga qo'shing", 'Создай страницу About и добавь её в меню', 'Create the About page and add it to the menu'),
    askDone: L3("Saytingizda to'rtta sahifa", 'На твоём сайте четыре страницы', 'Your site has four pages'),
    ph: { imp: 'import …', link: '<Link …', route: '<Route …' },
    hints: [
      L3("Uchta joy: import, menyudagi havola va Route. About.jsx fayli tayyor turibdi.", 'Три места: import, ссылка в меню и Route. Файл About.jsx уже готов.', 'Three places: the import, the menu link and the Route. The About.jsx file is ready.'),
      L3("Tepadagi Profile qatorlariga qarang va xuddi shunday yozing, faqat About va about bilan.", 'Посмотри на строки Profile выше и напиши так же, только с About и about.', 'Look at the Profile lines above and write the same, only with About and about.'),
      HINT_SAMPLE
    ],
    checks: [
      L3("about manzili sahifani ochadi", 'Адрес about открывает страницу', 'The about address opens the page'),
      L3("Menyuda havola bor", 'В меню есть ссылка', 'The menu has a link'),
      L3("Tangalar saqlanadi", 'Монеты сохраняются', 'The coins stay'),
      L3("Bosh sahifa ishlaydi", 'Главная работает', 'The home page works')
    ],
    no: {
      notFound: L3("about manzilida sahifa bo'sh. Route joyidami?", 'По адресу about страница пустая. Route на месте?', 'The page at the about address is empty. Is the Route in place?'),
      noMenu: L3("Hechqisi yo'q! Sahifa ochilyapti, lekin menyuda unga yo'l yo'q.", 'Ничего страшного! Страница открывается, но в меню к ней нет пути.', "No problem! The page opens, but the menu has no way to it."),
      reload: L3("Unday emas: o'tishda tangalar yo'qoldi. Link ishlating.", 'Не то: при переходе монеты пропали. Используй Link.', 'Not that: the coins were lost when moving. Use Link.'),
      noImport: L3("About komponenti App fayliga import qilinmagan.", 'Компонент About не импортирован в файл App.', "The About component isn't imported into the App file."),
      path: L3("Vite bu faylni topa olmadi. Fayl pages papkasida turibdi.", 'Vite не нашёл этот файл. Файл лежит в папке pages.', "Vite couldn't find this file. The file is in the pages folder."),
      home: L3("Bosh sahifa ochilmay qoldi. Yangi qatorlarni tekshiring.", 'Главная перестала открываться. Проверь новые строки.', 'The home page stopped opening. Check the new lines.'),
      white: NO_WHITE,
      syntax: NO_SYNTAX,
      fill: L3("Uchala joyni ham to'ldiring.", 'Заполни все три места.', 'Fill in all three places.'),
      cyr: NO_CYR
    },
    ok: L3("Ajoyib! Saytingizda endi to'rtta sahifa bor.", 'Отлично! На твоём сайте теперь четыре страницы.', 'Great! Your site now has four pages.')
  },
  e1: {
    eyebrow: L3("React Router", 'React Router', 'React Router'),
    say: [
      L3("Esingizdami, har bir sahifa uchun HTML fayl kerak degandim? Adashibman! React saytida HTML fayl bitta. Router manzilga qarab kerakli komponentni ko'rsatadi.", 'Помнишь, я говорил, что на каждую страницу нужен HTML-файл? Я ошибся! В React-сайте HTML-файл один. Router по адресу показывает нужный компонент.', 'Remember I said every page needs an HTML file? I was wrong! A React site has one HTML file. Router shows the right component by the address.'),
      L3("Route manzil va komponentni bog'laydi, hammasi Routes ichida. Sayt ichida Link bilan yuramiz, shunda holat saqlanadi.", 'Route связывает адрес и компонент, все они внутри Routes. По сайту ходим через Link, тогда состояние сохраняется.', 'Route links the address and the component, and all of them sit inside Routes. We move around the site with Link, and the state stays.'),
      L3("Har bir qahramonga alohida sahifa kerak bo'lsa-chi? Yuzta Route yozamizmi? Yo'q! Keyingi darsda manzildagi parametrlar.", 'А если каждому герою нужна своя страница? Писать сто Route? Нет! На следующем уроке — параметры в адресе.', 'What if every hero needs their own page? Do we write a hundred Routes? No! In the next lesson: parameters in the address.')
    ],
    ask: L3("React Router", 'React Router', 'React Router'),
    roles: {
      html: L3("bitta HTML", 'один HTML', 'one HTML'),
      route: L3("Route: path va element", 'Route: path и element', 'Route: path and element'),
      link: L3("Link to", 'Link to', 'Link to'),
      a: L3("a = qayta yuklash", 'a = перезагрузка', 'a = reload')
    }
  }
};
