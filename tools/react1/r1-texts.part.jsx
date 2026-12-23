// Тексты Урока 1 курса React «Что такое React» — узбекский дословно из решения docs/resheniya-react/urok-01.md (раздел 3,
// с правками раунда urok-01/). Русский и английский — тот же смысл и длина. Подписи (eyebrow, ask, askDone), которых в
// решении нет, — короткие, по смыслу экрана. Добавлено сверх решения (отчёт): подсказки S3 и S6, причина notCardF в S6
// (Footer → HeroList), объяснения why[0] и why[2] в S8 и короткие похвалы раундов S8.
const HEROES = [
  { k: 'kodi', n: 'Kodi', p: 30, g: 'kodi', c: '#FA4F28' }, { k: 'robo', n: 'Robo', p: 50, g: 'robo', c: '#5C6CF0' },
  { k: 'uchqun', n: 'Uchqun', p: 40, g: 'bolt', c: '#E8A317' }, { k: 'bulut', n: 'Bulut', p: 20, g: 'cloud', c: '#2B9BD6' },
  { k: 'yulduz', n: 'Yulduz', p: 35, g: 'robo', c: '#12A150' }, { k: 'shamol', n: 'Shamol', p: 25, g: 'cloud', c: '#7B5CD6' },
  { k: 'olov', n: 'Olov', p: 45, g: 'bolt', c: '#E4572E' }, { k: 'muz', n: 'Muz', p: 30, g: 'cloud', c: '#3BA7B8' },
  { k: 'tosh', n: 'Tosh', p: 50, g: 'robo', c: '#6B7280' }, { k: 'barg', n: 'Barg', p: 20, g: 'kodi', c: '#4CAF50' },
  { k: 'quyosh', n: 'Quyosh', p: 40, g: 'bolt', c: '#F59E0B' }, { k: 'oy', n: 'Oy', p: 25, g: 'cloud', c: '#6366F1' },
  { k: 'lochin', n: 'Lochin', p: 45, g: 'kodi', c: '#B45309' }, { k: 'burgut', n: 'Burgut', p: 35, g: 'robo', c: '#0F766E' },
  { k: 'chaqmoq', n: 'Chaqmoq', p: 50, g: 'bolt', c: '#CA8A04' }, { k: 'tulqin', n: "To'lqin", p: 30, g: 'cloud', c: '#0EA5E9' },
  { k: 'qor', n: 'Qor', p: 20, g: 'cloud', c: '#64748B' }, { k: 'sher', n: 'Sher', p: 45, g: 'kodi', c: '#D97706' },
  { k: 'bori', n: "Bo'ri", p: 40, g: 'robo', c: '#475569' }, { k: 'tulpor', n: 'Tulpor', p: 35, g: 'bolt', c: '#BE123C' }
];

const C = {
  s1: {
    eyebrow: L3('Kirish', 'Начало', 'Start'),
    say: [
      L3("Salom! JavaScript darslaridagi «Kodi Run» o'yini esingizdami? Endi uning saytini qilyapman. Mana, to'rtta qahramon kartochkasi.",
        'Привет! Помнишь игру «Kodi Run» с уроков JavaScript? Теперь я делаю её сайт. Вот четыре карточки героев.',
        "Hi! Remember the “Kodi Run” game from the JavaScript lessons? Now I'm making its website. Here are four hero cards."),
      L3("O'yinchilar yozishibdi: har bir kartochkaga yulduzcha qo'shing! Qani, yordam bering: kartochkalarni bittalab bosing.",
        'Игроки пишут: добавь звёздочку на каждую карточку! Давай, помоги: нажимай на карточки по одной.',
        'The players are asking: add a star to every card! Come on, help me: tap the cards one by one.'),
      L3("Rahmat! Lekin qarang: endi qahramonlar yigirmata bo'ldi. Hammasiga yana qo'lda qo'shamizmi? Bittasini albatta unutib qo'yamiz-ku.",
        'Спасибо! Но смотри: героев стало двадцать. Снова добавлять всем вручную? Одну точно забудем.',
        'Thanks! But look: now there are twenty heroes. Add the star to all of them by hand again? We’re sure to forget one.'),
      L3("Do'stim aytdi: React'da bunday ish bir joyda qilinadi. Menimcha, React yangi til, demak, HTML va JavaScript'ni unutamiz. Siz nima deysiz?",
        'Друг сказал: в React такое делается в одном месте. По-моему, React — новый язык, значит, HTML и JavaScript забываем. А ты что скажешь?',
        'A friend said that in React this is done in one place. I think React is a new language, so we forget HTML and JavaScript. What do you say?')
    ],
    ask: L3("Har bir kartochkani bosib, yulduzcha qo'shing", 'Нажми на каждую карточку и добавь звёздочку', 'Tap each card to add a star'),
    askWait: L3("Kodi saytini kuzating", 'Смотри на сайт Коди', 'Watch Kodi’s site'),
    askDone: L3("Topishmoq: React yangi tilmi, HTML va JavaScript endi kerak emasmi?", 'Загадка: React — новый язык, и HTML с JavaScript больше не нужны?', 'Riddle: is React a new language, so HTML and JavaScript are no longer needed?')
  },
  s2: {
    eyebrow: L3('Komponent', 'Компонент', 'Component'),
    steps: [
      L3("Keling, saytga boshqacha qaraymiz. Kartochkalar bir xil-ku: rasm, ism, kuch. Faqat ichidagi ma'lumot har xil.",
        'Давай посмотрим на сайт по-другому. Карточки ведь одинаковые: картинка, имя, сила. Разные только данные внутри.',
        'Let’s look at the site differently. The cards are all alike: a picture, a name, power. Only the data inside is different.'),
      L3("Shunday bir xil bo'lakni bir marta yasab, unga nom beramiz: HeroCard. Bunday bo'lakni komponent deyishadi, ya'ni nomi bor va qayta-qayta ishlatiladigan bo'lak degani.",
        'Такой одинаковый кусок делаем один раз и даём ему имя: HeroCard. Такой кусок называют компонентом, то есть куском с именем, который используют снова и снова.',
        'We make such a repeating piece once and give it a name: HeroCard. Such a piece is called a component, that is, a named piece we use again and again.'),
      L3("Endi kuzatib turing: yulduzchani faqat HeroCard komponentiga qo'shaman. Voy-voy, yigirmatasi ham bir zumda o'zgardi!",
        'Теперь смотри: добавляю звёздочку только в компонент HeroCard. Ого, все двадцать изменились в один миг!',
        'Now watch: I add a star only to the HeroCard component. Whoa, all twenty changed in an instant!'),
      L3("Butun sayt ham komponentlardan yig'iladi: tepada Header, o'rtada qahramonlar ro'yxati, pastda Footer. Xuddi LEGO g'ishtchalaridek.",
        'И весь сайт тоже собирается из компонентов: наверху Header, в середине список героев, внизу Footer. Прямо как из кубиков LEGO.',
        'And the whole site is built from components too: Header at the top, the list of heroes in the middle, Footer at the bottom. Just like LEGO bricks.')
    ],
    help: [
      L3("Kartochkalarga qarang: ramkasi bir xil, ichidagi ism va kuch har xil.", 'Смотри на карточки: рамка одинаковая, а имя и сила внутри разные.', 'Look at the cards: the frame is the same, the name and power inside are different.'),
      L3("Komponent bir marta yasaladi. Uni o'zgartirsak, u turgan hamma joy o'zgaradi.", 'Компонент делают один раз. Изменишь его — изменятся все места, где он стоит.', 'A component is made once. Change it, and every place where it stands changes.'),
      L3("O'yindagi qahramon kiyimiga o'xshaydi: kiyimni bir marta chizasiz, hamma qahramon kiyadi.", 'Как одежда героя в игре: рисуешь её один раз, а носят все герои.', 'It’s like a hero’s outfit in a game: you draw it once, and every hero wears it.')
    ],
    ask: L3("Kartochkalarni kuzating", 'Смотри на карточки', 'Watch the cards'),
    askDone: L3("Komponent bir marta yasaladi, ko'p joyda ishlaydi", 'Компонент делают один раз, а работает он во многих местах', 'A component is made once and works in many places'),
    tpl: L3("komponent", 'компонент', 'component')
  },
  s3: {
    eyebrow: L3("Bir xil bo'laklar", 'Одинаковые куски', 'Repeating pieces'),
    say: L3("Mana, boshqa sayt: KodiGram. Bu yerda ham bir xil bo'laklar yashiringan. Qani, topa olasizmi?",
      'Вот другой сайт: KodiGram. Здесь тоже спрятались одинаковые куски. Ну что, найдёшь?',
      'Here’s another site: KodiGram. Repeating pieces are hiding here too. Well, can you find them?'),
    ask: L3("Sahifadagi bir xil bo'laklarni toping va hammasini bosing", 'Найди на странице одинаковые куски и нажми на все', 'Find the repeating pieces on the page and tap all of them'),
    askDone: L3("Uchala post bitta Post komponentidan", 'Все три поста — из одного компонента Post', 'All three posts come from one Post component'),
    no: {
      unique: L3("Hechqisi yo'q! Bu qism sahifada bitta, boshqasiga o'xshamaydi. Takrorlanadigan bo'laklarni qidiring.",
        'Ничего страшного! Эта часть на странице одна, она ни на что не похожа. Ищи куски, которые повторяются.',
        'No problem! This part appears only once on the page, it isn’t like anything else. Look for pieces that repeat.')
    },
    hints: [
      L3("Sahifani tepadan pastga ko'zdan kechiring: qaysi bo'lak bir necha marta uchraydi?", 'Пройди глазами страницу сверху вниз: какой кусок встречается несколько раз?', 'Scan the page from top to bottom: which piece appears several times?'),
      L3("Shapka, menyu va pastki qism bittadan. O'rtadagi bo'laklarga qarang.", 'Шапка, меню и низ — по одному. Смотри на куски в середине.', 'The header, the menu and the bottom part appear once each. Look at the pieces in the middle.'),
      L3("Rasm, matn va layk tugmasi bor bo'laklarni bosing: ular uchta.", 'Нажми на куски с картинкой, текстом и кнопкой лайка: их три.', 'Tap the pieces with a picture, text and a like button: there are three of them.')
    ],
    ok: L3("Barakalla! Uchala post bitta komponentdan chiqqan, uning nomi Post. Faqat rasm va matni har xil.",
      'Молодец! Все три поста вышли из одного компонента, его имя — Post. Разные только картинка и текст.',
      'Well done! All three posts come from one component named Post. Only the picture and text are different.')
  },
  s4: {
    eyebrow: L3("Qani, o'ylang", 'Подумай', 'Think'),
    say: L3("Post komponentida layk tugmasi ko'k bo'ldi. Nechta post o'zgaradi?", 'В компоненте Post кнопка лайка стала синей. Сколько постов изменится?', 'The like button in the Post component turned blue. How many posts will change?'),
    ask: L3("Post komponentida layk tugmasi ko'k bo'ldi. Nechta post o'zgaradi?", 'В компоненте Post кнопка лайка стала синей. Сколько постов изменится?', 'The like button in the Post component turned blue. How many posts will change?'),
    askDone: L3("Komponent o'zgarsa, uni ishlatgan hamma joy o'zgaradi", 'Компонент изменился — изменились все места, где он стоит', 'The component changed, so every place that uses it changed'),
    opts: { one: L3("Faqat bitta", 'Только один', 'Only one'), three: L3("Uchalasi ham", 'Все три', 'All three'), zero: L3("Hech biri", 'Ни один', 'None') },
    right: L3("To'ppa-to'g'ri! Komponent bitta, demak, uni ishlatgan uchala post ham o'zgaradi.",
      'В точку! Компонент один, значит, изменятся все три поста, где он стоит.',
      'Spot on! There’s one component, so all three posts that use it will change.'),
    no: {
      one: L3("Unday emas: postlar alohida chizilmagan, uchalasi ham bitta Post komponentidan chiqadi.",
        'Не совсем: посты не нарисованы по отдельности, все три выходят из одного компонента Post.',
        'Not quite: the posts aren’t drawn separately, all three come from one Post component.'),
      zero: L3("Komponent o'zgarsa, uni ishlatgan hamma joy darrov o'zgaradi.",
        'Если компонент меняется, сразу меняются все места, где он используется.',
        'When a component changes, every place that uses it changes right away.')
    }
  },
  s5: {
    eyebrow: L3("React nima?", 'Что такое React', 'What is React'),
    steps: [
      L3("Xo'sh, React o'zi nima? React bu JavaScript kutubxonasi, ya'ni boshqa dasturchilar yozib qo'ygan tayyor kodlar to'plami degani. U Facebook kompaniyasida yaratilgan.",
        'Так что же такое React? React — это библиотека JavaScript, то есть набор готового кода, который написали другие программисты. Его создали в компании Facebook.',
        'So what is React? React is a JavaScript library, that is, a set of ready-made code written by other programmers. It was created at the company Facebook.'),
      L3("Instagram, Facebook, Netflix saytlari ham React'dan foydalanadi. Ular ham komponentlardan yig'iladi: post, tugma, menyu.",
        'Сайты Instagram, Facebook и Netflix тоже используют React. Они тоже собраны из компонентов: пост, кнопка, меню.',
        'The Instagram, Facebook and Netflix websites use React too. They are also built from components: a post, a button, a menu.'),
      L3("Nomi ham bejiz emas: «react» inglizcha javob qaytarmoq degani. Ma'lumot o'zgarsa, React sahifadagi kerakli joyni o'zi yangilaydi. Mana, layk bosildi va son o'zi oshdi!",
        'И имя не случайное: «react» по-английски значит «отвечать». Меняются данные — React сам обновляет нужное место на странице. Вот, лайк нажали, и число выросло само!',
        'And the name isn’t random: “react” means to respond. When data changes, React updates the right spot on the page by itself. Look, someone pressed like and the number went up by itself!')
    ],
    help: [
      L3("Har bir saytda bir xil bo'laklarni ko'ryapsizmi? Post, tugma, menyu.", 'Видишь одинаковые куски на каждом сайте? Пост, кнопка, меню.', 'Do you see the repeating pieces on each site? A post, a button, a menu.'),
      L3("React bu kutubxona, ya'ni JavaScript ustiga qo'shilgan tayyor yordamchi degani.", 'React — это библиотека, то есть готовый помощник поверх JavaScript.', 'React is a library, that is, a ready-made helper on top of JavaScript.'),
      L3("Telefoningizdagi Instagram'da layk bosganda son o'zi o'zgaradi-ku, sahifa qayta ochilmaydi.", 'В Instagram на телефоне нажимаешь лайк — число меняется само, страница не открывается заново.', 'In Instagram on your phone, you press like and the number changes by itself; the page doesn’t reopen.')
    ],
    ask: L3("Kuzating: React nima qiladi?", 'Смотри: что делает React?', 'Watch: what does React do?'),
    askDone: L3("React bu JavaScript kutubxonasi", 'React — библиотека JavaScript', 'React is a JavaScript library'),
    lib: L3("JavaScript kutubxonasi", 'библиотека JavaScript', 'a JavaScript library'),
    parts: [L3("post", 'пост', 'post'), L3("tugma", 'кнопка', 'button'), L3("menyu", 'меню', 'menu')],
    noReload: L3("Sahifa qayta ochilmadi", 'Страница не перезагружалась', 'The page did not reload')
  },
  s6: {
    eyebrow: L3('Daraxt', 'Дерево', 'Tree'),
    say: L3("Komponentlar bir-birining ichida yashaydi. Eng kattasi App, ya'ni butun sayt degani. Qani, har bir bo'lakni o'z uyiga joylang.",
      'Компоненты живут друг внутри друга. Самый большой — App, то есть весь сайт. Давай, поставь каждый кусок в его дом.',
      'Components live inside each other. The biggest one is App, that is, the whole site. Come on, put each piece in its home.'),
    ask: L3("Komponentni bosing, keyin u turadigan joyni bosing", 'Нажми на компонент, потом на место, где он стоит', 'Tap a component, then the place where it belongs'),
    askDone: L3("Komponentlar daraxti tayyor", 'Дерево компонентов готово', 'The component tree is ready'),
    no: {
      notList: L3("Hechqisi yo'q! Qahramon kartochkalari to'g'ridan-to'g'ri App ichida emas, qahramonlar ro'yxati ichida turadi.",
        'Ничего страшного! Карточки героев стоят не прямо в App, а внутри списка героев.',
        'No problem! The hero cards don’t sit right inside App, they sit inside the hero list.'),
      notCard: L3("Ro'yxat ichida faqat kartochkalar yashaydi. Header esa saytning shapkasi, u App ichida turadi.",
        'В списке живут только карточки. А Header — шапка сайта, он стоит в App.',
        'Only cards live in the list. And Header is the site’s header, it sits in App.'),
      notCardF: L3("Ro'yxat ichida faqat kartochkalar yashaydi. Footer esa saytning pastki qismi, u App ichida turadi.",
        'В списке живут только карточки. А Footer — низ сайта, он стоит в App.',
        'Only cards live in the list. And Footer is the bottom of the site, it sits in App.')
    },
    hints: [
      L3("App bu butun sayt, HeroList esa qahramonlar ro'yxati. Har bir bo'lak qayerda turishini o'ylang.", 'App — весь сайт, HeroList — список героев. Подумай, где стоит каждый кусок.', 'App is the whole site, HeroList is the hero list. Think about where each piece sits.'),
      L3("Shapka va pastki qism saytning o'zida turadi. Ro'yxat ichida esa kartochkalar.", 'Шапка и низ стоят в самом сайте. А в списке — карточки.', 'The header and the bottom sit in the site itself. The list holds the cards.'),
      L3("Header va Footer App ichiga, HeroCard esa HeroList ichiga qo'yiladi.", 'Header и Footer — в App, а HeroCard — в HeroList.', 'Header and Footer go in App, and HeroCard goes in HeroList.')
    ],
    ok: L3("Juda zo'r! Mana, bu komponentlar daraxti: App ichida Header, ro'yxat va Footer, ro'yxat ichida kartochkalar.",
      'Супер! Вот это — дерево компонентов: в App — Header, список и Footer, в списке — карточки.',
      'Awesome! This is the component tree: App holds Header, the list and Footer, and the list holds the cards.'),
    pool: L3("Komponentlar", 'Компоненты', 'Components'),
    tree: L3("Komponentlar daraxti", 'Дерево компонентов', 'Component tree')
  },
  s7: {
    eyebrow: L3("Loyiha ichida", 'Внутри проекта', 'Inside the project'),
    steps: [
      L3("Endi React loyihasining ichiga bir qarang-chi. Bu App.jsx fayli, ya'ni butun saytning bosh komponenti degani.",
        'А теперь загляни внутрь проекта React. Это файл App.jsx, то есть главный компонент всего сайта.',
        'Now take a peek inside a React project. This is the App.jsx file, that is, the main component of the whole site.'),
      L3("Tanish narsalar bormi? function bu JavaScript'dagi funksiya. Ichida esa HTML teglariga o'xshagan narsalar turibdi. Buni JSX deyishadi.",
        'Есть что-то знакомое? function — это функция из JavaScript. А внутри стоят штуки, похожие на теги HTML. Это называют JSX.',
        'See anything familiar? function is a JavaScript function. And inside are things that look like HTML tags. This is called JSX.'),
      L3("Eng tepada esa App.css fayli ulangan, u chap tomonda ham turibdi. Ha, CSS ham joyida! Bularning hammasini keyingi darslarda o'zingiz yozasiz.",
        'А на самом верху подключён файл App.css, он есть и слева. Да, CSS тоже на месте! Всё это ты будешь писать сам на следующих уроках.',
        'And at the very top, the App.css file is connected; you can see it on the left too. Yes, CSS is here as well! You’ll write all of this yourself in the next lessons.')
    ],
    help: [
      L3("Rangli qatorlarga qarang: funksiya, teglar va CSS fayli.", 'Смотри на цветные строки: функция, теги и файл CSS.', 'Look at the coloured lines: the function, the tags and the CSS file.'),
      L3("JSX bu JavaScript ichida HTML teglariga o'xshab yoziladigan kod.", 'JSX — это код внутри JavaScript, похожий на теги HTML.', 'JSX is code inside JavaScript that looks like HTML tags.'),
      L3("Xuddi Bootstrap kabi: kutubxona yangi, lekin HTML va CSS o'sha-o'sha.", 'Как с Bootstrap: библиотека новая, а HTML и CSS всё те же.', 'Just like Bootstrap: the library is new, but HTML and CSS are the same.')
    ],
    ask: L3("Kuzating: kodda nimalar tanish?", 'Смотри: что в коде знакомо?', 'Watch: what in the code is familiar?'),
    askDone: L3("Ichida JavaScript, JSX va CSS", 'Внутри — JavaScript, JSX и CSS', 'Inside: JavaScript, JSX and CSS'),
    tags: {
      file: L3("bosh komponent", 'главный компонент', 'the main component'),
      fn: L3("JavaScript funksiyasi", 'функция JavaScript', 'a JavaScript function'),
      jsx: L3("JSX: HTML teglariga o'xshaydi", 'JSX: похоже на теги HTML', 'JSX: looks like HTML tags'),
      css: L3("CSS fayli", 'файл CSS', 'a CSS file')
    },
    fold: L3("3 ta import", '3 импорта', '3 imports')
  },
  s8: {
    eyebrow: L3("To'g'rimi?", 'Верно?', 'True?'),
    say: L3("Gap to'g'rimi? «Ha» yoki «Yo'q»ni bosing", 'Утверждение верно? Нажми «Да» или «Нет»', 'Is the statement true? Tap “Yes” or “No”'),
    ask: L3("Gap to'g'rimi? «Ha» yoki «Yo'q»ni bosing", 'Утверждение верно? Нажми «Да» или «Нет»', 'Is the statement true? Tap “Yes” or “No”'),
    askDone: L3("To'rttasi ham to'g'ri topildi", 'Все четыре разобраны верно', 'All four answered right'),
    yes: L3("Ha", 'Да', 'Yes'),
    no: L3("Yo'q", 'Нет', 'No'),
    rounds: [
      { a: 'yes', q: L3("Komponent saytning qayta ishlatiladigan bo'lagi.", 'Компонент — кусок сайта, который используют снова и снова.', 'A component is a piece of the site that is used again and again.'),
        why: L3("Komponent bir marta yasaladi va qayta-qayta ishlatiladi. Demak, gap to'g'ri.", 'Компонент делают один раз и используют снова и снова. Значит, это верно.', 'A component is made once and used again and again. So it’s true.') },
      { a: 'no', q: L3("Komponentni o'zgartirsak, faqat bitta joy o'zgaradi.", 'Если изменить компонент, изменится только одно место.', 'If you change a component, only one place changes.'),
        why: L3("Komponent bitta, u turgan hamma joy birga o'zgaradi.", 'Компонент один, и все места, где он стоит, меняются вместе.', 'There’s one component, and every place where it stands changes together.') },
      { a: 'yes', q: L3("React bu JavaScript kutubxonasi.", 'React — это библиотека JavaScript.', 'React is a JavaScript library.'),
        why: L3("React JavaScript ustiga qo'shilgan tayyor kodlar to'plami. Demak, gap to'g'ri.", 'React — набор готового кода поверх JavaScript. Значит, это верно.', 'React is a set of ready-made code on top of JavaScript. So it’s true.') },
      { a: 'no', q: L3("React bilan ishlash uchun CSS kerak emas.", 'Для работы с React CSS не нужен.', 'You don’t need CSS to work with React.'),
        why: L3("CSS joyida turibdi: React saytida ham sahifa CSS bilan bezatiladi.", 'CSS на месте: на сайте с React страницу тоже оформляют с помощью CSS.', 'CSS is still here: on a React site, the page is styled with CSS too.') }
    ],
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Ha, aynan shunday!", 'Да, именно так!', 'Yes, exactly!'), L3("Zo'r!", 'Отлично!', 'Great!'),
      L3("Barakalla! To'rtta gapning hammasini to'g'ri topdingiz.", 'Молодец! Все четыре утверждения разобраны верно.', 'Well done! You got all four statements right.')]
  },
  e1: {
    eyebrow: L3('Xulosa', 'Итог', 'Summary'),
    ask: L3("Dars xulosasi", 'Итог урока', 'Lesson summary'),
    say: [
      { k: ['lib', 'jsx'], text: L3("Esingizdami, React yangi til degandim? Adashibman! React bu JavaScript kutubxonasi. Ichida o'sha funksiyalar, HTML'ga o'xshagan JSX va CSS.",
        'Помнишь, я говорил, что React — новый язык? Я ошибся! React — это библиотека JavaScript. Внутри те же функции, JSX, похожий на HTML, и CSS.',
        'Remember I said React is a new language? I was wrong! React is a JavaScript library. Inside are the same functions, JSX that looks like HTML, and CSS.') },
      { k: ['comp', 'tree'], text: L3("Demak, sayt komponentlardan yig'iladi. Bitta komponent ko'p joyda ishlaydi, uni o'zgartirsak, hamma joy o'zgaradi.",
        'Итак, сайт собирается из компонентов. Один компонент работает во многих местах; изменишь его — изменится всё.',
        'So, a site is built from components. One component works in many places; change it, and everything changes.') },
      { k: [], text: L3("React loyihasini o'z kompyuteringizda qanday ochamiz? Keyingi darsda birinchi loyihani yaratamiz!",
        'А как открыть проект React на своём компьютере? На следующем уроке создадим первый проект!',
        'And how do we open a React project on your own computer? In the next lesson we’ll create our first project!') }
    ],
    roles: { comp: L3("komponent", 'компонент', 'component'), tree: L3("daraxt", 'дерево', 'tree'), lib: L3("kutubxona", 'библиотека', 'library'), jsx: L3("JSX", 'JSX', 'JSX') }
  }
};
