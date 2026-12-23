// ТЕКСТЫ УРОКА 28 «Загрузка и ошибки». Узбекский — дословно из решения (docs/resheniya-react/urok-28.md, раздел 3; раунд —
// urok-28/), русский и английский — тем же смыслом. Сверх решения (печатное и подсказки): eyebrow, ask показов, askDone,
// s4.ph / hints / no (always, other, empty, cyr, syntax), s6.askTwin / askDone / o / q, s7.askDone / hints / goal / no (not,
// place), s8.goal / askFix / askDone / hints / last / no.fix / ghost, s9.askDone / ph / hints / checks / no (then, stuck,
// white, other, empty, cyr, syntax), e1.ask / roles, подписи сети и проверок.
Object.assign(UI, {
  slot: L3("Bu yerga", 'Сюда', 'Here'),
  net: L3("Internet", 'Интернет', 'Internet'),
  netFast: L3("tez", 'быстрый', 'fast'),
  netSlow: L3("sekin", 'медленный', 'slow'),
  netOff: L3("yo'q", 'нет', 'off'),
  reload: L3("Sahifani yangilash", 'Обновить страницу', 'Reload the page'),
  runT: L3("Sinov", 'Проверка', 'Test'),
  retryRun: L3("yo'q, keyin tez va «Qayta urinish»", "нет, потом быстрый и «Qayta urinish»", "off, then fast and «Qayta urinish»"),
  late: L3("3 sekunddan keyin", 'через 3 секунды', 'after 3 seconds'),
  kinds: {
    loading: L3("Yuklanmoqda…", 'Yuklanmoqda…', 'Yuklanmoqda…'),
    error: L3("xato matni", 'текст ошибки', 'error text'),
    list: L3("ro'yxat", 'список', 'list'),
    empty: L3("bo'sh", 'пусто', 'empty'),
    white: L3("oq sahifa", 'белая страница', 'white page'),
    nobtn: L3("tugma yo'q", 'кнопки нет', 'no button')
  }
});
const NO_SYNTAX = L3("Hechqisi yo'q! Qizil oyna chiqdi: Vite faylni o'qiy olmadi. Qavslar juftini tekshiring.", 'Ничего страшного! Вышло красное окно: Vite не смог прочитать файл. Проверь пары скобок.', 'No problem! A red window appeared: Vite could not read the file. Check the pairs of brackets.');
const NO_EMPTY = L3("Oldin maydonga yozing.", 'Сначала напиши в поле.', 'First write in the field.');
const NO_CYR = L3("Hechqisi yo'q! Kodda faqat lotin harflari bo'ladi.", 'Ничего страшного! В коде только латинские буквы.', 'No problem! Code uses only Latin letters.');
const NO_WHITE = L3("Hechqisi yo'q! Oq sahifa chiqdi. Konsoldagi qizil yozuvni o'qing: u nima topilmaganini aytadi.", 'Ничего страшного! Страница побелела. Прочитай красную строку в консоли: она говорит, что не найдено.', 'No problem! The page went white. Read the red line in the console: it says what was not found.');
const C = {
  s1: {
    eyebrow: L3("Sekin internet", 'Медленный интернет', 'Slow internet'),
    say: [
      L3("Mehmonlar sahifasi ishlayapti, lekin bu tez internetda. Qani, internetni sekin qilib, sahifani yangilang.", 'Страница гостей работает, но это на быстром интернете. Ну-ка, сделай интернет медленным и обнови страницу.', 'The guests page works, but that is on fast internet. Come on, make the internet slow and reload the page.'),
      L3("Uch sekund oppoq ekran. Endi internetni butunlay o'chiring va yana yangilang.", 'Три секунды пустой экран. Теперь выключи интернет совсем и обнови ещё раз.', 'Three seconds of a blank screen. Now turn the internet off completely and reload again.'),
      L3("Oppoq ekran! Qizil yozuv konsolda, foydalanuvchi esa konsolni ko'rmaydi. Menimcha, server javob bermasa, React o'zi nima bo'lganini yozadi. Shundaymi?", 'Пустой экран! Красная строка в консоли, а пользователь консоль не видит. По-моему, если сервер не ответил, React сам напишет, что случилось. Так ведь?', "A blank screen! The red line is in the console, but the user doesn't see the console. I think if the server doesn't answer, React writes what happened by itself. Right?")
    ],
    ask: L3("Internetni «sekin» qiling va sahifani yangilang", 'Сделай интернет «медленный» и обнови страницу', 'Set the internet to «slow» and reload the page'),
    ask2: L3("Internetni «yo'q» qiling va sahifani yangilang", "Сделай интернет «нет» и обнови страницу", "Set the internet to «off» and reload the page"),
    askDone: L3("Topishmoq: server javob bermasa, React o'zi foydalanuvchiga aytadimi?", 'Загадка: если сервер не ответил, React сам скажет пользователю?', 'Riddle: if the server does not answer, will React tell the user by itself?')
  },
  s2: {
    eyebrow: L3("Yuklanish", 'Загрузка', 'Loading'),
    say: [
      L3("Oldin yuklanish. loading holati true'dan boshlanadi, ya'ni yuklanyapti degani. Javob kelganda then ichida false bo'ladi.", 'Сначала загрузка. Состояние loading начинается с true, то есть «грузится». Когда пришёл ответ, внутри then оно становится false.', 'Loading first. The loading state starts as true, that is, it is loading. When the response comes, it becomes false inside then.'),
      L3("Sahifa boshida tekshiramiz: yuklanayotgan bo'lsa, faqat yuklanmoqda yozuvini qaytaramiz. Sekin internet: uch sekund yozuv, keyin ro'yxat.", 'В начале проверяем: если идёт загрузка, возвращаем только надпись «загружается». Медленный интернет: три секунды надпись, потом список.', 'We check at the start: while it is loading, we return only the loading text. Slow internet: three seconds of the text, then the list.')
    ],
    ask: L3("Kodi yuklanish yozuvini qo'shadi", 'Коди добавляет надпись загрузки', 'Kodi adds a loading text'),
    askDone: L3("loading true bo'lsa yozuv, false bo'lsa ro'yxat", 'loading: true — надпись, false — список', 'loading: true — the text, false — the list'),
    help: [
      L3("Components'dagi loading holatiga va yozuvga qarang.", 'Посмотри на состояние loading в Components и на надпись.', 'Look at the loading state in Components and at the text.'),
      L3("Javob kelguncha foydalanuvchi kutish kerakligini ko'radi.", 'Пока нет ответа, пользователь видит, что нужно подождать.', 'Until the response comes, the user sees that they need to wait.'),
      L3("Liftda qavat raqami yonib turadi, shuning uchun kutishni bilasiz.", 'В лифте горит номер этажа, поэтому ты знаешь, что надо ждать.', 'In a lift the floor number is lit, so you know to wait.')
    ]
  },
  s3: {
    eyebrow: L3("Xato va catch", 'Ошибка и catch', 'Error and catch'),
    say: [
      L3("Endi internet yo'q. Yuklanmoqda yozuvi abadiy qoldi: javob kelmadi va then ishlamadi. React o'zi hech narsa demadi.", 'Теперь интернета нет. Надпись «загружается» осталась навсегда: ответ не пришёл, и then не сработал. React сам ничего не сказал.', 'Now there is no internet. The loading text stayed forever: no response came and then did not run. React said nothing by itself.'),
      L3("Topishmoq yechildi: xatoni biz o'zimiz ushlab, foydalanuvchiga aytamiz. then'dan keyin catch yoziladi, u so'rov muvaffaqiyatsiz bo'lganda ishlaydi.", 'Загадка решена: ошибку мы ловим сами и говорим пользователю. После then пишется catch, он срабатывает, когда запрос не удался.', 'Riddle solved: we catch the error ourselves and tell the user. After then we write catch, and it runs when the request fails.'),
      L3("catch ichida error holatiga tushunarli matn beramiz va yuklanishni tugatamiz. Ekranda: server javob bermadi. Qizil yozuv dasturchiga, bu matn foydalanuvchiga.", 'Внутри catch даём состоянию error понятный текст и заканчиваем загрузку. На экране: сервер не ответил. Красная строка — программисту, этот текст — пользователю.', 'Inside catch we give the error state a clear text and finish loading. The screen says: the server did not answer. The red line is for the programmer, this text is for the user.')
    ],
    ask: L3("Internet yo'q: Kodi xatoni ushlaydi", 'Интернета нет: Коди ловит ошибку', 'No internet: Kodi catches the error'),
    askDone: L3("React jim turadi: xatoni catch bilan o'zimiz ushlaymiz", 'React молчит: ошибку ловим сами через catch', 'React stays silent: we catch the error ourselves with catch'),
    help: [
      L3("catch qatoriga va ekrandagi matnga qarang.", 'Посмотри на строку catch и на текст на экране.', 'Look at the catch line and at the text on the screen.'),
      L3("then muvaffaqiyatda, catch muvaffaqiyatsizlikda ishlaydi.", 'then срабатывает при успехе, catch — при неудаче.', 'then runs on success, catch runs on failure.'),
      L3("Do'konda narsa tugasa, sotuvchi jim turmaydi, «tugadi» deb aytadi.", 'Если в магазине что-то закончилось, продавец не молчит, а говорит «закончилось».', 'If something runs out in a shop, the seller does not stay silent, they say «it ran out».')
    ]
  },
  s4: {
    eyebrow: L3("catch va shart", 'catch и условие', 'catch and the condition'),
    ask: [
      L3("So'rov muvaffaqiyatsiz bo'lganda nima ishlaydi? then'dan keyingi nomni yozing", 'Что срабатывает, когда запрос не удался? Напиши имя после then', 'What runs when the request fails? Write the name after then'),
      L3("Yuklanish paytida yozuv chiqsin: shartni yozing", 'Пусть во время загрузки выходит надпись: напиши условие', 'Show the text while loading: write the condition')
    ],
    askDone: L3("Uch holatda ham ekran tushunarli", 'Во всех трёх случаях экран понятный', 'The screen is clear in all three cases'),
    ph: [L3("nom", 'имя', 'name'), L3("shart", 'условие', 'condition')],
    hints: [
      [
        L3("then javob kelganda ishlaydi. Javob kelmasa-chi?", 'then срабатывает, когда пришёл ответ. А если ответа нет?', 'then runs when the response comes. What if it does not come?'),
        L3("Bu nom inglizcha «ushlab olish» degani.", 'Это имя по-английски значит «поймать».', 'This name means «to catch» in English.'),
        L3("Kichik harflar bilan catch deb yozing.", 'Напиши catch маленькими буквами.', 'Write catch in small letters.')
      ],
      [
        L3("Qaysi holat yuklanish paytida true bo'ladi?", 'Какое состояние true во время загрузки?', 'Which state is true while loading?'),
        L3("Holatning o'zini yozing, qo'shtirnoqsiz va set'siz.", 'Напиши само состояние, без кавычек и без set.', 'Write the state itself, with no quotes and no set.'),
        L3("loading deb yozing.", 'Напиши loading.', 'Write loading.')
      ]
    ],
    no: {
      then: L3("Qarang: ro'yxat keldi, ekranda esa xato matni. then faqat javob kelganda ishlaydi. Muvaffaqiyatsizlik uchun boshqa nom kerak.", 'Смотри: список пришёл, а на экране текст ошибки. then срабатывает только когда пришёл ответ. Для неудачи нужно другое имя.', 'Look: the list came, but the screen shows the error text. then runs only when the response comes. Failure needs a different name.'),
      error: L3("Hechqisi yo'q! Bunday nom yo'q. «Ushlab olish» so'zini ingliz tilida yozing.", 'Ничего страшного! Такого имени нет. Напиши слово «поймать» по-английски.', 'No problem! There is no such name. Write the word «to catch» in English.'),
      case: L3("Unday emas: catch kichik harflar bilan yoziladi.", 'Не так: catch пишется маленькими буквами.', 'Not quite: catch is written in small letters.'),
      not: L3("Teskari bo'lib qoldi: yozuv ro'yxat kelgandan keyin chiqyapti.", 'Получилось наоборот: надпись выходит после того, как пришёл список.', 'It is the other way round: the text appears after the list comes.'),
      errorCond: L3("Hechqisi yo'q! Bu xato holati. Yuklanish uchun boshqa holat bor.", 'Ничего страшного! Это состояние ошибки. Для загрузки есть другое состояние.', 'No problem! This is the error state. Loading has a different state.'),
      setter: L3("Unday emas: o'zgartiruvchi funksiya doim true kabi hisoblanadi va yozuv abadiy qoldi. Holatning o'zini yozing.", 'Не так: функция-изменитель всегда считается true, и надпись осталась навсегда. Напиши само состояние.', 'Not quite: the setter function always counts as true, and the text stayed forever. Write the state itself.'),
      str: L3("Qo'shtirnoqdagi so'z doim true kabi hisoblanadi. Qutining o'zini yozing.", 'Слово в кавычках всегда считается true. Напиши саму коробку.', 'A word in quotes always counts as true. Write the box itself.'),
      always: L3("Unday emas: bu shart doim true kabi hisoblanadi va yozuv abadiy qoldi. Yuklanish holatini yozing.", 'Не так: это условие всегда считается true, и надпись осталась навсегда. Напиши состояние загрузки.', 'Not quite: this condition always counts as true, and the text stayed forever. Write the loading state.'),
      other: L3("Jadvalga qarang: qaysi internetda ekran noto'g'ri chiqdi?", 'Посмотри на таблицу: на каком интернете экран вышел не таким?', 'Look at the table: on which internet did the screen come out wrong?'),
      empty: NO_EMPTY, cyr: NO_CYR, syntax: NO_SYNTAX
    },
    ok: L3("Barakalla! Tez, sekin va internetsiz, uchala holatda ham ekran tushunarli.", 'Молодец! Быстрый, медленный и без интернета — во всех трёх случаях экран понятный.', 'Well done! Fast, slow and with no internet, the screen is clear in all three cases.')
  },
  s5: {
    eyebrow: L3("finally va qayta urinish", 'finally и повтор', 'finally and retry'),
    say: [
      L3("setLoading false ikki joyda yozilgan: then'da ham, catch'da ham. finally bor, ya'ni har qanday holatda degani. Bir marta yozamiz.", 'setLoading false написан в двух местах: и в then, и в catch. Есть finally, то есть «в любом случае». Пишем один раз.', 'setLoading false is written in two places: in then and in catch. There is finally, that is, in any case. We write it once.'),
      L3("Xato chiqqanda qayta urinish tugmasi ham kerak. So'rovni loadUsers funksiyasiga ko'chiramiz, u boshida yuklanishni yoqadi va eski xatoni o'chiradi.", 'Когда вышла ошибка, нужна ещё кнопка повтора. Переносим запрос в функцию loadUsers, она в начале включает загрузку и стирает старую ошибку.', 'When an error appears, we also need a retry button. We move the request into the loadUsers function; at the start it turns loading on and clears the old error.'),
      L3("Internet yo'q: xato. Internetni yoqamiz, qayta urinish: ro'yxat chiqdi!", 'Интернета нет: ошибка. Включаем интернет, повтор: список вышел!', 'No internet: an error. We turn the internet on, retry: the list came out!')
    ],
    ask: L3("Kodi finally va qayta urinishni qo'shadi", 'Коди добавляет finally и повтор', 'Kodi adds finally and retry'),
    askDone: L3("finally doim ishlaydi, tugma so'rovni qaytaradi", 'finally срабатывает всегда, кнопка повторяет запрос', 'finally always runs, the button repeats the request'),
    help: [
      L3("finally qatoriga va qayta urinish tugmasiga qarang.", 'Посмотри на строку finally и на кнопку повтора.', 'Look at the finally line and at the retry button.'),
      L3("finally javob kelsa ham, kelmasa ham ishlaydi.", 'finally срабатывает и когда ответ пришёл, и когда не пришёл.', 'finally runs whether the response comes or not.'),
      L3("Imtihondan o'tsangiz ham, o'tmasangiz ham, oxirida uyga qaytasiz.", 'Сдал ты экзамен или нет, в конце ты идёшь домой.', 'Whether you pass the exam or not, at the end you go home.')
    ]
  },
  s6: {
    eyebrow: L3("Nima ko'rinadi?", 'Что будет видно?', 'What will you see?'),
    ask: L3("Ekranda nima ko'rinadi? Variantni tanlang", 'Что будет на экране? Выбери вариант', 'What will be on the screen? Choose an option'),
    askTwin: L3("Shunga o'xshash yana bittasi", 'Ещё один похожий', 'One more like it'),
    askDone: L3("Uch holat tushunarli", 'Три состояния понятны', 'The three states are clear'),
    q: L3("Internet: {m}. Sahifa ochilgach nima ko'rinadi?", 'Интернет: {m}. Что видно после открытия страницы?', 'Internet: {m}. What do you see after the page opens?'),
    o: {
      list: L3("Mehmonlar ro'yxati", 'Список гостей', 'The guests list'),
      loading: L3("Yuklanmoqda… abadiy", '«Загрузка…» навсегда', '«Loading…» forever'),
      error: L3("Server javob bermadi", '«Сервер не ответил»', '«The server did not answer»'),
      white: L3("Oq sahifa", 'Белая страница', 'A white page')
    },
    right: L3("To'ppa-to'g'ri! Uch holatni yaxshi tushundingiz.", 'В точку! Три состояния теперь тебе понятны.', 'Spot on! You understand the three states well.'),
    why: L3("Qiziq-a? Server to'rt yuz to'rt qaytarsa, axios buni muvaffaqiyatsiz deb hisoblaydi va catch ishlaydi.", 'Интересно, да? Если сервер вернул четыреста четыре, axios считает это неудачей, и срабатывает catch.', 'Interesting, right? If the server returns four hundred four, axios counts it as a failure, and catch runs.'),
    no: L3("Yuklanish qayerda tugaydi? Bu holatda then ishlaydimi yoki catch?", 'Где заканчивается загрузка? В этом случае срабатывает then или catch?', 'Where does the loading end? In this case, does then run, or catch?')
  },
  s7: {
    eyebrow: L3("Uch holat", 'Три состояния', 'Three states'),
    ask: L3("Uch holatli sahifani bo'laklardan yig'ing: yuklanish, xato, ro'yxat", 'Собери страницу с тремя состояниями из кусочков: загрузка, ошибка, список', 'Build a page with three states from pieces: loading, error, list'),
    askDone: L3("Har qanday internetda sahifa gapiradi", 'На любом интернете страница говорит, что происходит', 'On any internet the page says what is going on'),
    goal: L3("Kerak: sekin internetda oldin yozuv, keyin ro'yxat; internet yo'q bo'lsa xato matni", 'Нужно: медленный — надпись, потом список; нет — текст ошибки', 'Needed: slow — the text, then the list; off — the error text'),
    hints: [
      L3("Oldin qaysi holatni tekshiramiz: yuklanishni yoki xatoni?", 'Какое состояние проверяем первым: загрузку или ошибку?', 'Which state do we check first: loading or error?'),
      L3("Har bir tekshiruv: if, return va yopuvchi qavs. Ro'yxat eng oxirida.", 'Каждая проверка: if, return и закрывающая скобка. Список в самом конце.', 'Each check: if, return and a closing brace. The list goes at the very end.'),
      L3("Tartib: if loading, return yozuv, qavs, if error, return error, qavs, ro'yxat.", 'Порядок: if loading, return надпись, скобка, if error, return error, скобка, список.', 'The order: if loading, return the text, brace, if error, return error, brace, the list.')
    ],
    no: {
      usersCond: L3("Bo'sh massiv ham true kabi hisoblanadi. Shart yuklanishga qarab bo'lsin.", 'Пустой массив тоже считается true. Пусть условие смотрит на загрузку.', 'An empty array also counts as true. Let the condition look at the loading.'),
      order: L3("Hechqisi yo'q! Ro'yxat qaytarilgandan keyingi qatorlar ishlamaydi. Tekshiruvlar tepada bo'lsin.", 'Ничего страшного! Строки после возврата списка не выполняются. Проверки должны быть сверху.', 'No problem! The lines after the list is returned never run. The checks must be at the top.'),
      not: L3("Teskari bo'lib qoldi: yozuv ro'yxat kelgandan keyin chiqyapti.", 'Получилось наоборот: надпись выходит после того, как пришёл список.', 'It is the other way round: the text appears after the list comes.'),
      place: L3("Bu bo'lak keyinroq kerak. Hozir qaysi qator keladi?", 'Этот кусочек нужен позже. Какая строка идёт сейчас?', 'This piece is needed later. Which line comes now?')
    },
    ok: L3("Juda zo'r! Har qanday internetda sahifa nima bo'layotganini aytyapti.", 'Очень круто! На любом интернете страница говорит, что происходит.', 'Awesome! On any internet the page says what is going on.')
  },
  s8: {
    eyebrow: L3("Toping va tuzating", 'Найди и почини', 'Find and fix'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и почини её', 'Press the broken line and fix it'),
    askFix: L3("Endi tuzatishni tanlang", 'Теперь выбери исправление', 'Now choose the fix'),
    askDone: L3("Uch holat yana to'g'ri", 'Три состояния снова верные', 'The three states are right again'),
    goal: [
      L3("Internet yo'q: yuklanish abadiy qoldi", 'Интернета нет: загрузка осталась навсегда', 'No internet: the loading stayed forever'),
      L3("Tez internetda ham yuklanish tugamaydi", 'Даже на быстром интернете загрузка не заканчивается', 'Even on fast internet the loading never ends'),
      L3("Qayta urinishdan keyin ham xato matni turibdi", 'После повтора всё ещё текст ошибки', 'After the retry the error text is still there')
    ],
    ghost: L3("bu yerda qator yo'q", 'здесь нет строки', 'no line here'),
    hints: [
      L3("Sahifaga va konsolga qarang: nima buzilgan?", 'Посмотри на страницу и в консоль: что сломано?', 'Look at the page and the console: what is broken?'),
      L3("Xatoni kim ushlaydi, yuklanishni kim tugatadi, eski xatoni kim o'chiradi?", 'Кто ловит ошибку, кто заканчивает загрузку, кто стирает старую ошибку?', 'Who catches the error, who ends the loading, who clears the old error?')
    ],
    last: [
      L3("then'dan keyin catch yo'q. Bo'sh joyni bosing va catch qatorini tanlang.", 'После then нет catch. Нажми пустое место и выбери строку catch.', 'There is no catch after then. Press the empty place and choose the catch line.'),
      L3("finally yuklanishni qaytadan yoqyapti. U false qilsin.", 'finally снова включает загрузку. Пусть он ставит false.', 'finally turns the loading on again. Let it set false.'),
      L3("loadUsers eski xatoni o'chirmayapti. Bo'sh joyga setError null qo'ying.", 'loadUsers не стирает старую ошибку. Поставь на пустое место setError null.', 'loadUsers does not clear the old error. Put setError null in the empty place.')
    ],
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      fix: L3("Bu tuzatish yordam bermadi. Sahifaga qarang va boshqasini tanlang.", 'Это исправление не помогло. Посмотри на страницу и выбери другое.', 'This fix did not help. Look at the page and choose another one.')
    },
    ok: L3("Barakalla! Sahifa yana uch holatni to'g'ri ko'rsatyapti.", 'Молодец! Страница снова правильно показывает три состояния.', 'Well done! The page shows the three states correctly again.')
  },
  s9: {
    eyebrow: L3("Yangiliklar", 'Новости', 'News'),
    say: [
      L3("Endi Yangiliklar sahifangizga ham uch holat qo'shing: yuklanish, tushunarli xato matni va qayta urinish tugmasi.", 'Теперь добавь на свою страницу «Новости» три состояния: загрузку, понятный текст ошибки и кнопку повтора.', 'Now add three states to your News page too: loading, a clear error text and a retry button.')
    ],
    ask: L3("loading, error, catch, finally va tugmani yozing", 'Напиши loading, error, catch, finally и кнопку', 'Write loading, error, catch, finally and the button'),
    askDone: L3("Yangiliklar har qanday internetda ishlaydi", 'Новости работают на любом интернете', 'The news works on any internet'),
    ph: { a: L3("boshida", 'начало', 'start'), b: L3("xatoni o'chirish", 'стереть ошибку', 'clear the error'), c: L3("xato", 'ошибка', 'error'), d: L3("doim", 'всегда', 'always'), e: L3("shart", 'условие', 'condition'), f: L3("funksiya", 'функция', 'function') },
    hints: [
      L3("Har bir bo'sh joy: yuklanish qanday boshlanadi, xatoni kim ushlaydi, oxirida nima doim ishlaydi?", 'Каждое пустое место: с чего начинается загрузка, кто ловит ошибку, что всегда срабатывает в конце?', 'Each blank: how does loading start, who catches the error, what always runs at the end?'),
      L3("Mehmonlar sahifasi kodi bilan solishtiring: yuklanish true bilan boshlanadi, xatoni null bilan setError o'chiradi, keyin catch va finally, tugmada loadPosts nomi.", 'Сравни с кодом страницы гостей: загрузка начинается с true, ошибку стирает setError с null, дальше catch и finally, на кнопке имя loadPosts.', 'Compare with the guests page code: loading starts with true, setError with null clears the error, then catch and finally, and the button gets the name loadPosts.'),
      L3("Pastdagi namunaga qarang va maydonlarni xuddi shunday to'ldiring.", 'Посмотри на образец внизу и заполни поля так же.', 'Look at the sample below and fill in the fields the same way.')
    ],
    checks: {
      load: L3("Sekin internetda yozuv", 'На медленном интернете — надпись', 'Slow internet shows the text'),
      err: L3("Xatoda tushunarli matn", 'При ошибке — понятный текст', 'An error shows a clear text'),
      retry: L3("Tugma qayta so'raydi", 'Кнопка повторяет запрос', 'The button asks again'),
      clean: L3("Muvaffaqiyatdan keyin xato yo'q", 'После успеха ошибки нет', 'No error after success')
    },
    no: {
      blank: L3("Sekin internetda ekran oppoq turdi.", 'На медленном интернете экран был пустым.', 'On slow internet the screen stayed blank.'),
      forever: L3("Hechqisi yo'q! Internet yo'q bo'lganda yuklanish abadiy qoldi.", 'Ничего страшного! Без интернета загрузка осталась навсегда.', 'No problem! With no internet the loading stayed forever.'),
      retry: L3("Unday emas: qayta urinishdan keyin ham eski xato matni turibdi.", 'Не так: после повтора всё ещё стоит старый текст ошибки.', 'Not quite: after the retry the old error text is still there.'),
      then: L3("Qarang: ro'yxat keldi, ekranda esa xato matni. then faqat javob kelganda ishlaydi. Muvaffaqiyatsizlik uchun boshqa nom kerak.", 'Смотри: список пришёл, а на экране текст ошибки. then срабатывает только когда пришёл ответ. Для неудачи нужно другое имя.', 'Look: the list came, but the screen shows the error text. then runs only when the response comes. Failure needs a different name.'),
      stuck: L3("Hechqisi yo'q! Yangiliklar kelsa ham yuklanish tugamadi. Oxirida doim ishlaydigan nomni yozing.", 'Ничего страшного! Новости пришли, а загрузка не закончилась. Напиши имя того, что всегда срабатывает в конце.', 'No problem! The news came, but the loading did not end. Write the name of what always runs at the end.'),
      other: L3("Jadvalga qarang: qaysi sinovda ekran noto'g'ri chiqdi?", 'Посмотри на таблицу: в какой проверке экран вышел не таким?', 'Look at the table: in which test did the screen come out wrong?'),
      white: NO_WHITE, empty: NO_EMPTY, cyr: NO_CYR, syntax: NO_SYNTAX
    },
    ok: L3("Ajoyib! Saytingiz har qanday internetda o'zini to'g'ri tutadi.", 'Отлично! Твой сайт ведёт себя правильно на любом интернете.', 'Great! Your site behaves well on any internet.')
  },
  // Экран «Uyda tekshiramiz» (19.12.2026, заказчик: «Все пять») — сверх решения: настоящий DevTools, Slow 4G и Offline.
  nt: {
    eyebrow: L3("Uyda tekshiramiz", 'Проверяем дома', 'Testing at home'),
    say: [
      L3("Darsda Internet tugmalari bor edi. Uyda saytingizni qanday tekshirasiz? Bu Chrome'ning o'zida bor: F12, Network bo'limi va No throttling ro'yxati.",
        'В уроке у нас были кнопки Интернет. А как проверить сайт дома? Это есть в самом Chrome: F12, вкладка Network и список No throttling.',
        'In the lesson we had Internet buttons. How do you test your site at home? Chrome has it built in: F12, the Network tab and the No throttling list.'),
      L3("Slow 4G, ya'ni sekin internet degani. Sahifani yangiladik: oldin Yuklanmoqda yozuvi, keyin ro'yxat chiqadi.",
        'Slow 4G, то есть медленный интернет. Обновили страницу: сначала надпись загрузки, потом список.',
        'Slow 4G means slow internet. We reloaded the page: first the loading text, then the list.'),
      L3("Offline, ya'ni internet yo'q degani. Yangiladik: catch ishladi, sahifada xato yozuvi va Qayta urinish tugmasi.",
        'Offline, то есть интернета нет. Обновили: сработал catch, на странице текст ошибки и кнопка повтора.',
        'Offline means no internet. We reloaded: catch worked, and the page shows the error text and the retry button.'),
      L3("Tekshirib bo'lgach, No throttling'ni qaytaring, aks holda bu varaq sekin ishlayveradi.",
        'Проверил, верни No throttling, иначе эта вкладка так и останется медленной.',
        'When you are done, switch back to No throttling, or this tab will stay slow.')
    ],
    help: [
      L3("Network bo'limidagi No throttling ro'yxatiga va sahifaga qarang.", 'Посмотри на список No throttling во вкладке Network и на страницу.', 'Look at the No throttling list in the Network tab and at the page.'),
      L3("Slow 4G sekin internetni, Offline esa internet yo'qligini o'ynab beradi. Shunday qilib loading va catch'ni uyda tekshirasiz.", 'Slow 4G изображает медленный интернет, а Offline его отсутствие. Так дома проверяешь loading и catch.', 'Slow 4G pretends the internet is slow, and Offline pretends there is none. That is how you test loading and catch at home.'),
      L3("Yangi mashinani ham yomg'irda va qorda sinab ko'rishadi-ku.", 'Новую машину тоже испытывают под дождём и на снегу.', 'New cars get tested in rain and snow too.')
    ],
    ask: L3("Kuzating: Kodi Chrome'da sekin va o'chiq internetni yoqadi", 'Смотри: Коди включает в Chrome медленный и выключенный интернет', 'Watch: Kodi turns on slow and offline internet in Chrome'),
    askDone: L3("Uyda ham shunday tekshirasiz: Slow 4G va Offline", 'Дома проверяешь так же: Slow 4G и Offline', 'Test it the same way at home: Slow 4G and Offline')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, server javob bermasa, React o'zi aytadi degandim? Adashibman! React jim turadi. Xatoni catch bilan ushlab, foydalanuvchiga o'zimiz aytamiz.", 'Помнишь, я говорил, что если сервер не ответил, React скажет сам? Я ошибся! React молчит. Ошибку мы ловим через catch и сами говорим пользователю.', 'Remember I said that if the server does not answer, React tells by itself? I was wrong! React stays silent. We catch the error with catch and tell the user ourselves.'),
      L3("Uch holat: yuklanmoqda, xato va ma'lumot. then muvaffaqiyatda, catch muvaffaqiyatsizlikda, finally esa har doim ishlaydi.", 'Три состояния: загрузка, ошибка и данные. then срабатывает при успехе, catch — при неудаче, а finally — всегда.', 'Three states: loading, error and data. then runs on success, catch on failure, and finally always.'),
      L3("Saytimiz deyarli tayyor, lekin u faqat sizning kompyuteringizda. Do'stlaringiz uni qanday ochadi? Keyingi darsda saytni internetga chiqaramiz!", 'Наш сайт почти готов, но он только на твоём компьютере. Как друзья его откроют? На следующем уроке выложим сайт в интернет!', 'Our site is almost ready, but it is only on your computer. How will your friends open it? Next lesson we put the site on the internet!')
    ],
    ask: L3("Yuklanish va xatolar", 'Загрузка и ошибки', 'Loading and errors'),
    roles: {
      loading: L3("loading", 'loading', 'loading'),
      catch: L3(".catch", '.catch', '.catch'),
      finally: L3(".finally", '.finally', '.finally'),
      three: L3("uch holat", 'три состояния', 'three states'),
      retry: L3("qayta urinish", 'повтор', 'retry')
    }
  }
};
