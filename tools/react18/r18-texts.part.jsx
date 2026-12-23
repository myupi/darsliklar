// ТЕКСТЫ УРОКА 18 «Input и useState». Узбекский — дословно из решения (docs/resheniya-react/urok-18.md, раздел 3),
// русский и английский — тем же смыслом. Сверх решения (печатное и подсказки): eyebrow, ask показов, askDone, s3.ph / hints /
// no (quoted, frozen, syntax, other, eName, byHand, wholeEv, empty, cyr), s5.askTwin / askDone / opts, s7.askDone / hints /
// no.order, s8.askFix / askDone / hints / last / no.fix, s9.askDone / cards / ph / hints / checks / no (warn, syntax, crash,
// other, empty, cyr), e1.ask / roles. Счёт под окном Chrome — UI.fired, UI.redrawn.
const C = {
  s1: {
    eyebrow: L3("Muzlagan maydon", 'Замёрзшее поле', 'A frozen field'),
    say: [
      L3("Qahramon yaratish sahifasini qilyapman. Ism uchun name holati bor, maydonga value atributi bilan berdim. Pastda salomlashadigan yozuv.", 'Делаю страницу создания героя. Для имени есть состояние name, я отдал его полю через атрибут value. Внизу надпись-приветствие.', "I'm making a hero creation page. There's a name state for the name, I gave it to the field with the value attribute. Below is a greeting."),
      L3("Menga shunday tuyuladi: maydonga holatni berdim, demak, yozsa bo'ladi. Qani, maydonga ismingizni yozib ko'ring-chi.", 'Мне кажется так: раз я отдал полю состояние, значит, в нём можно писать. Ну-ка, попробуй написать в поле своё имя.', "I think it's like this: I gave the field the state, so you can type in it. Go on, try typing your name in the field."),
      L3("Harflar chiqmayapti! Maydon muzlab qolgandek. Konsol ham nimadir deyapti. Nimaga shunday? Dars davomida bilib olamiz.", 'Буквы не появляются! Поле будто замёрзло. И консоль что-то говорит. Почему так? Узнаем по ходу урока.', "The letters don't show up! The field seems frozen. And the console is saying something. Why? We'll find out during the lesson.")
    ],
    ask: L3("«Ism» maydoniga biror narsa yozing", 'Напиши что-нибудь в поле «Имя»', 'Type something into the «Name» field'),
    askDone: L3("Topishmoq: maydonga value berildi, demak, yozsa bo'ladimi?", 'Загадка: полю дали value — значит, в нём можно писать?', 'Riddle: the field got a value, so can you type in it?')
  },
  s2: {
    eyebrow: L3("onChange", 'onChange', 'onChange'),
    say: [
      L3("value maydonga nima ko'rinishini aytadi. U name holatini ko'rsatadi, holat esa bo'sh va o'zgarmayapti. Shuning uchun maydon ham o'zgarmaydi.", 'value говорит, что видно в поле. Оно показывает состояние name, а состояние пустое и не меняется. Поэтому и поле не меняется.', "value says what the field shows. It shows the name state, and the state is empty and doesn't change. That's why the field doesn't change either."),
      L3("Holatni o'zgartiramiz. Har bir harfda onChange hodisasi ishlaydi. setName'ga event nuqta target nuqta value beriladi, ya'ni maydondagi yangi matn degani.", 'Меняем состояние. На каждую букву срабатывает событие onChange. event точка target точка value, то есть новый текст поля, отдаётся в setName.', "We change the state. Each letter fires the onChange event. event dot target dot value, that is, the field's new text, goes to setName."),
      L3("Kuzatib turing: R, Ro, Rob, Robo. Har harfda holat o'zgardi, React qayta chizdi va salomlashuv ham o'sdi.", 'Смотри: R, Ro, Rob, Robo. С каждой буквой состояние менялось, React перерисовывал, и приветствие тоже росло.', 'Watch: R, Ro, Rob, Robo. With every letter the state changed, React re-rendered, and the greeting grew too.')
    ],
    help: [
      L3("onChange'ga, setName chaqiruviga va Components'dagi holatga qarang.", 'Посмотри на onChange, на вызов setName и на состояние в Components.', 'Look at onChange, at the setName call and at the state in Components.'),
      L3("Harf yozildi, onChange holatni o'zgartirdi, value esa yangi matnni ko'rsatdi.", 'Букву написали, onChange поменял состояние, а value показал новый текст.', 'A letter was typed, onChange changed the state, and value showed the new text.'),
      L3("Aks-sado kabi: siz gapirasiz, maydon darrov takrorlaydi.", 'Как эхо: ты говоришь, поле сразу повторяет.', 'Like an echo: you speak, the field repeats right away.')
    ],
    ask: L3("Kuzating: harf yozilganda nima bo'ladi?", 'Смотри: что происходит, когда пишут букву?', 'Watch: what happens when a letter is typed?'),
    askDone: L3("value ko'rsatadi, onChange o'zgartiradi", 'value показывает, onChange меняет', 'value shows, onChange changes')
  },
  s3: {
    eyebrow: L3("Maydonni jonlantiramiz", 'Оживляем поле', 'Bringing the field to life'),
    ask: [
      L3("Maydonga o'zgarish hodisasini bering: onChange va jingalak qavs ichida funksiya nomini yozing", 'Дай полю событие изменения: напиши onChange и в фигурных скобках имя функции', 'Give the field the change event: write onChange and the function name in curly braces'),
      L3("Funksiya ichida setName'ga maydondagi yangi matnni bering", 'Внутри функции отдай в setName новый текст поля', 'Inside the function, give setName the new text of the field')
    ],
    askDone: L3("Maydon har harfga javob beryapti", 'Поле отвечает на каждую букву', 'The field responds to every letter'),
    ph: [L3("on…={…}", 'on…={…}', 'on…={…}'), L3("event.?", 'event.?', 'event.?')],
    hints: [
      [
        L3("Maydonda harf yozilganda qaysi hodisa ishlaydi? Uning nomi on bilan boshlanadi.", 'Какое событие срабатывает, когда в поле пишут букву? Его имя начинается с on.', 'Which event fires when a letter is typed in the field? Its name starts with on.'),
        L3("onChange yozing, jingalak qavs ichida esa yuqoridagi funksiya nomi bo'lsin.", 'Напиши onChange, а в фигурных скобках пусть будет имя функции сверху.', 'Write onChange, and inside curly braces put the name of the function above.'),
        L3("Pastdagi namunaga qarang va xuddi shunday yozing.", 'Посмотри на образец внизу и напиши так же.', 'Look at the sample below and write the same.')
      ],
      [
        L3("Funksiya event hodisasini oladi. Maydondagi matn qayerda turibdi?", 'Функция получает событие event. Где лежит текст поля?', 'The function receives the event. Where is the text of the field?'),
        L3("Oldin hodisadan maydonning o'zini oling, keyin uning matnini: target, keyin value.", 'Сначала возьми из события само поле, потом его текст: target, потом value.', 'First take the field itself from the event, then its text: target, then value.'),
        L3("Pastdagi namunaga qarang va xuddi shunday yozing.", 'Посмотри на образец внизу и напиши так же.', 'Look at the sample below and write the same.')
      ]
    ],
    no: {
      called: L3("Qavs bilan funksiya sahifa ochilishi bilan ishlab ketdi. Jingalak qavs ichida faqat nomini qoldiring.", 'Со скобками функция сработала сразу при открытии страницы. В фигурных скобках оставь только имя.', 'With parentheses the function ran as soon as the page opened. Leave only its name inside the curly braces.'),
      lower: L3("Hechqisi yo'q! React'da Change so'zi katta harf bilan boshlanadi.", 'Ничего страшного! В React слово Change начинается с большой буквы.', 'No problem! In React the word Change starts with a capital letter.'),
      quoted: L3("Hechqisi yo'q! Qo'shtirnoq ichida bu funksiya emas, oddiy matn. Jingalak qavs kerak.", 'Ничего страшного! В кавычках это не функция, а обычный текст. Нужны фигурные скобки.', "No problem! In quotes it isn't a function, just plain text. You need curly braces."),
      frozen: L3("Unday emas: maydon hali ham muzlab turibdi. Harf yozilganda ishlaydigan hodisani bering.", 'Не так: поле всё ещё замёрзшее. Дай событие, которое срабатывает, когда пишут букву.', 'Not like that: the field is still frozen. Give it the event that fires when a letter is typed.'),
      noTarget: L3("Harflar maydonda bor, lekin salomlashuv bo'sh: hodisaning o'zida value yo'q. Oldin maydonning o'zini oling: target.", 'Буквы в поле есть, но приветствие пустое: у самого события нет value. Сначала возьми само поле: target.', "The letters are in the field, but the greeting is empty: the event itself has no value. First take the field itself: target."),
      noValue: L3("Hechqisi yo'q! Maydonning o'zi berildi, matni emas. Oxiriga value qo'shing.", 'Ничего страшного! Отдано само поле, а не его текст. Добавь в конце value.', 'No problem! The field itself was given, not its text. Add value at the end.'),
      same: L3("Unday emas: holat o'ziga o'zi berildi va hech narsa o'zgarmadi. Maydondagi yangi matnni bering.", 'Не так: состояние отдали самому себе, и ничего не изменилось. Отдай новый текст поля.', "Not like that: the state was given to itself and nothing changed. Give the new text of the field."),
      eName: L3("Bu funksiyada hodisa event deb nomlangan, e emas.", 'В этой функции событие называется event, а не e.', 'In this function the event is called event, not e.'),
      byHand: L3("Unday emas: matn qo'lda yozilgan, boshqa ism yozsak ham Ali chiqyapti. Maydondagi yangi matnni bering.", 'Не так: текст написан вручную, даже другое имя превращается в Ali. Отдай новый текст поля.', 'Not like that: the text is written by hand, even another name turns into Ali. Give the new text of the field.'),
      wholeEv: L3("Hechqisi yo'q! Butun hodisa berildi, sahifa oq bo'lib qoldi. Undan maydonni, keyin matnni oling.", 'Ничего страшного! Отдано всё событие, страница стала белой. Возьми из него поле, а потом текст.', 'No problem! The whole event was given and the page went white. Take the field from it, then the text.'),
      syntax: L3("Hechqisi yo'q! Qizil oyna chiqdi: tenglik belgisi va jingalak qavslarni tekshiring.", 'Ничего страшного! Вышло красное окно: проверь знак равенства и фигурные скобки.', 'No problem! A red window came up: check the equals sign and the curly braces.'),
      other: L3("Unday emas. Ali deb yozib ko'rdik: maydonda va salomlashuvda xuddi shu matn chiqishi kerak.", 'Не так. Мы написали Ali: в поле и в приветствии должен появиться ровно этот текст.', 'Not like that. We typed Ali: exactly this text should appear in the field and in the greeting.'),
      empty: L3("Oldin maydonga yozing.", 'Сначала напиши в поле.', 'Write in the field first.'),
      cyr: L3("Kodda faqat lotin harflari bo'ladi. Klaviaturani almashtiring.", 'В коде только латинские буквы. Переключи клавиатуру.', 'Code uses only Latin letters. Switch your keyboard.')
    },
    okInput: L3("Ishladi! Lekin React'da odatda onChange yoziladi.", 'Сработало! Но в React обычно пишут onChange.', 'It works! But in React people usually write onChange.'),
    ok: L3("Barakalla! Ali deb yozildi va darrov salomlashdi.", 'Молодец! Написали Ali, и приветствие появилось сразу.', 'Well done! Ali was typed and the greeting appeared right away.')
  },
  s4: {
    eyebrow: L3("Strelka bilan", 'Стрелкой', 'With an arrow'),
    say: [
      L3("Xuddi shu narsani strelka bilan qisqa yozsa bo'ladi. e bu event'ning qisqa nomi. Ikkala yozuv ham to'g'ri, endi biz strelka bilan yozamiz.", 'То же самое можно написать короче стрелкой. e — короткое имя для event. Обе записи правильные, дальше мы пишем стрелкой.', "You can write the same thing shorter with an arrow. e is a short name for event. Both versions are correct, from now on we write it with an arrow.")
    ],
    help: [
      L3("onChange ichidagi strelkali funksiyaga qarang.", 'Посмотри на стрелочную функцию внутри onChange.', 'Look at the arrow function inside onChange.'),
      L3("Strelkali funksiya hodisani oladi va yangi matnni holatga beradi.", 'Стрелочная функция получает событие и отдаёт новый текст в состояние.', 'The arrow function receives the event and gives the new text to the state.'),
      L3("Aylanma yo'l va to'g'ri yo'l kabi: borar joy bitta, biri qisqaroq.", 'Как обходной путь и прямой: цель одна, а один путь короче.', 'Like a detour and a straight road: same destination, one is shorter.')
    ],
    ask: L3("Kuzating: funksiya onChange'ning ichiga ko'chadi", 'Смотри: функция переезжает внутрь onChange', 'Watch: the function moves inside onChange'),
    askDone: L3("Strelka bilan qisqaroq, ishi bir xil", 'Стрелкой короче, а работает так же', 'Shorter with an arrow, works the same')
  },
  s5: {
    eyebrow: L3("Nima bo'ladi?", 'Что будет?', 'What will happen?'),
    ask: L3("Nima bo'ladi? Variantni tanlang", 'Что будет? Выбери вариант', 'What will happen? Choose an option'),
    askTwin: L3("Yana bittasi: nima bo'ladi?", 'Ещё один: что будет?', 'One more: what will happen?'),
    askDone: L3("Maydon va holat qanday bog'langanini bilasiz", 'Ты знаешь, как связаны поле и состояние', 'You know how the field and the state are linked'),
    right: L3("To'ppa-to'g'ri! Maydon va holat qanday bog'langanini bilasiz.", 'В точку! Теперь понятно, как связаны поле и состояние.', 'Spot on! Now you know how the field and the state are linked.'),
    no: L3("Holat nimadan boshlanadi? onChange bormi?", 'С чего начинается состояние? Есть ли onChange?', 'What does the state start with? Is there an onChange?'),
    opts: [
      {
        kodi: L3("Maydonda «Kodi»", 'В поле «Kodi»', '«Kodi» in the field'),
        robo: L3("Maydonda «Robo»", 'В поле «Robo»', '«Robo» in the field'),
        empty: L3("Maydon bo'sh", 'Поле пустое', 'The field is empty'),
        name: L3("Maydonda «name» so'zi", 'В поле слово «name»', 'The word «name» in the field'),
        white: L3("Oq sahifa va xato", 'Белая страница и ошибка', 'White page and an error')
      },
      {
        n3: L3("Sahifada 3", 'На странице 3', '3 on the page'),
        n4: L3("Sahifada 4", 'На странице 4', '4 on the page'),
        n0: L3("Sahifada 0", 'На странице 0', '0 on the page'),
        ali: L3("Sahifada «Ali»", 'На странице «Ali»', '«Ali» on the page'),
        robo: L3("Sahifada «Robo»", 'На странице «Robo»', '«Robo» on the page'),
        white: L3("Oq sahifa va xato", 'Белая страница и ошибка', 'White page and an error')
      },
      {
        works: L3("Yoziladi, salom chiqadi", 'Пишется, приветствие появляется', 'It types, the greeting shows'),
        frozen: L3("Yozib bo'lmaydi", 'Писать нельзя', "You can't type"),
        half: L3("Harflar bor, salom bo'sh", 'Буквы есть, приветствие пустое', 'Letters show, the greeting is empty'),
        white: L3("Oq sahifa va xato", 'Белая страница и ошибка', 'White page and an error')
      }
    ]
  },
  s6: {
    eyebrow: L3("Jonli maslahatlar", 'Живые подсказки', 'Live hints'),
    say: [
      L3("Holat bilan yozish paytida ham ko'p narsa qilish mumkin. Pastda hisoblagich: nechta harf yozilgani va eng ko'pi o'n ikkita.", 'С состоянием многое можно делать прямо во время набора. Внизу счётчик: сколько букв написано, а самое большее — двенадцать.', 'With state you can do a lot right while typing. Below is a counter: how many letters are typed, and the most is twelve.'),
      L3("O'n ikkidan oshsa, juda uzun degan yozuv chiqadi. Harfni o'chirsak, yo'qoladi. Hammasi yozish paytida, hech qanday tugmasiz.", 'Если больше двенадцати, появляется надпись «слишком длинно». Сотрём букву — исчезнет. Всё во время набора, без всяких кнопок.', 'If it goes over twelve, a «too long» message appears. Delete a letter and it disappears. All while typing, without any buttons.')
    ],
    help: [
      L3("Harflar soniga va paydo bo'ladigan ogohlantirishga qarang.", 'Посмотри на число букв и на появляющееся предупреждение.', 'Look at the number of letters and at the warning that appears.'),
      L3("Holat har harfda yangilanadi, shuning uchun sahifa ham har harfda o'zgaradi.", 'Состояние обновляется с каждой буквой, поэтому и страница меняется с каждой буквой.', 'The state updates with every letter, so the page changes with every letter too.'),
      L3("Telefonda xabar yozganda belgilar soni o'zgarib turadi-ku.", 'Когда пишешь сообщение в телефоне, число знаков тоже меняется на ходу.', 'When you write a message on a phone, the character count changes as you type too.')
    ],
    ask: L3("Kuzating: uzun ism yozilsa nima bo'ladi?", 'Смотри: что будет, если написать длинное имя?', 'Watch: what happens if a long name is typed?'),
    askDone: L3("Sahifa yozish paytida o'zgaradi", 'Страница меняется во время набора', 'The page changes while you type')
  },
  s7: {
    eyebrow: L3("Laqab maydoni", 'Поле прозвища', 'Nickname field'),
    ask: L3("Laqab maydonini bo'laklardan yig'ing: yozilgan laqab pastda darrov chiqsin", 'Собери поле прозвища из кусочков: пусть написанное прозвище сразу появляется внизу', 'Build the nickname field from pieces: let the typed nickname show up below right away'),
    askDone: L3("Laqab maydoni tayyor", 'Поле прозвища готово', 'The nickname field is ready'),
    hints: [
      L3("Tepadan pastga yig'amiz: oldin holat, keyin maydon, oxirida chiqish.", 'Собираем сверху вниз: сначала состояние, потом поле, в конце вывод.', 'We build from top to bottom: first the state, then the field, the output at the end.'),
      L3("Maydonga ikkita narsa kerak: holatni ko'rsatadigan value va holatni o'zgartiradigan onChange.", 'Полю нужны две вещи: value, который показывает состояние, и onChange, который его меняет.', 'The field needs two things: value, which shows the state, and onChange, which changes it.'),
      L3("Yonib turgan bo'lakka qarang: u keyingi bo'sh joyga tushadi.", 'Посмотри на горящий кусочек: он встаёт на следующее пустое место.', 'Look at the glowing piece: it goes into the next empty place.')
    ],
    no: {
      quoted: L3("Qo'shtirnoq ichida value doim bir xil so'z bo'lib qoladi.", 'В кавычках value всегда остаётся одним и тем же словом.', 'In quotes, value always stays the same word.'),
      called: L3("Hechqisi yo'q! Strelkasiz setNick darrov ishlaydi. Strelkali bo'lakni oling.", 'Ничего страшного! Без стрелки setNick срабатывает сразу. Возьми кусочек со стрелкой.', 'No problem! Without the arrow, setNick runs right away. Take the piece with the arrow.'),
      badStart: L3("Unday emas: holat bo'sh matndan boshlanadi.", 'Не так: состояние начинается с пустого текста.', 'Not like that: the state starts with an empty text.'),
      order: L3("Unday emas: tepadan pastga yig'amiz. Hozir qaysi joy bo'sh?", 'Не так: собираем сверху вниз. Какое место сейчас пустое?', 'Not like that: we build from top to bottom. Which place is empty now?')
    },
    ok: L3("Juda zo'r! Laqab yozildi va pastda paydo bo'ldi.", 'Очень круто! Прозвище написано и появилось внизу.', 'Awesome! The nickname was typed and showed up below.')
  },
  s8: {
    eyebrow: L3("Buzilgan maydonlar", 'Сломанные поля', 'Broken fields'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и исправь', 'Tap the broken line and fix it'),
    askFix: L3("Endi to'g'ri tuzatishni tanlang", 'Теперь выбери верное исправление', 'Now choose the right fix'),
    askDone: L3("Uchala maydon tuzatildi", 'Все три поля исправлены', 'All three fields are fixed'),
    hints: [
      L3("Maydonga yozib ko'ring: harflar chiqyaptimi, salomlashuv o'syaptimi?", 'Попробуй написать в поле: появляются ли буквы, растёт ли приветствие?', 'Try typing in the field: do the letters show up, does the greeting grow?'),
      L3("Maydonning qatoriga yoki matn chiqadigan qatorga qarang. O'sha qatorni bosing.", 'Посмотри на строку поля или на строку, где выводится текст. Нажми эту строку.', 'Look at the field line or the line where the text is shown. Tap that line.')
    ],
    last: [
      L3("Maydonda value bor, lekin onChange yo'q. Maydon qatorini bosing.", 'У поля есть value, но нет onChange. Нажми строку поля.', 'The field has value but no onChange. Tap the field line.'),
      L3("Strelka hodisaning o'zidan value oladi, target'siz. Maydon qatorini bosing.", 'Стрелка берёт value прямо у события, без target. Нажми строку поля.', 'The arrow takes value straight from the event, without target. Tap the field line.'),
      L3("Maydon name holatini o'zgartiryapti, pastda esa nick chiqyapti. Chiqish qatorini bosing.", 'Поле меняет состояние name, а внизу выводится nick. Нажми строку вывода.', 'The field changes the name state, but nick is shown below. Tap the output line.')
    ],
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      fix: L3("Bu tuzatish ishlamadi. Sahifa va konsolga qarang, boshqasini tanlang.", 'Это исправление не сработало. Посмотри на страницу и консоль и выбери другое.', 'That fix did not work. Look at the page and the console and choose another.')
    },
    ok: L3("Barakalla! Maydon yana jonlandi.", 'Молодец! Поле снова ожило.', 'Well done! The field came back to life.')
  },
  s9: {
    eyebrow: L3("Mening maydonim", 'Моё поле', 'My field'),
    say: [
      L3("Endi o'z maydoningizni yasang! Topshiriqni tanlang, holat, value va onChange yozing, natija sahifada darrov ko'rinsin.", 'Теперь сделай своё поле! Выбери задание, напиши состояние, value и onChange, пусть результат сразу виден на странице.', 'Now make your own field! Choose a task, write the state, value and onChange, and let the result show on the page right away.')
    ],
    ask: L3("Holatni, maydonni va chiqishni yozing", 'Напиши состояние, поле и вывод', 'Write the state, the field and the output'),
    askDone: L3("Maydoningiz tayyor", 'Твоё поле готово', 'Your field is ready'),
    cards: {
      game: { t: L3("Sevimli o'yin", 'Любимая игра', 'Favourite game'), d: L3("Yozilgan o'yin pastda chiqsin", 'Написанная игра появляется внизу', 'The typed game shows below') },
      shior: { t: L3("Shior", 'Девиз', 'Motto'), d: L3("Shior katta sarlavha bo'lsin", 'Девиз — большим заголовком', 'The motto as a big heading') },
      parol: { t: L3("Parol", 'Пароль', 'Password'), d: L3("Oltitadan kam bo'lsa, ogohlantirish", 'Меньше шести знаков — предупреждение', 'Fewer than six characters, a warning') }
    },
    ph: [L3("const [ … ] = useState(\"\");", 'const [ … ] = useState("");', 'const [ … ] = useState("");'), L3("value={…}", 'value={…}', 'value={…}'), L3("onChange={…}", 'onChange={…}', 'onChange={…}'), L3("<p>…</p>", '<p>…</p>', '<p>…</p>')],
    hints: [
      L3("Holatni bo'sh matndan boshlang, maydonga value va onChange bering, pastda holatni chiqaring.", 'Начни состояние с пустого текста, дай полю value и onChange, внизу выведи состояние.', 'Start the state with an empty text, give the field value and onChange, show the state below.'),
      L3("onChange'da strelka bo'lsin: hodisadan target, keyin value olinib, set funksiyasiga berilsin.", 'В onChange пусть будет стрелка: из события берётся target, потом value, и отдаётся в функцию set.', 'Let onChange have an arrow: take target from the event, then value, and give it to the set function.'),
      L3("Pastdagi namunaga qarang va o'zingiznikini yozing.", 'Посмотри на образец внизу и напиши своё.', 'Look at the sample below and write your own.')
    ],
    checks: [
      L3("Yoziladi", 'Пишется', 'Types'),
      L3("Darrov ko'rinadi", 'Видно сразу', 'Shows right away'),
      L3("Konsol toza", 'Консоль чистая', 'Console clean')
    ],
    checkP: L3("Ogohlantirish o'z vaqtida", 'Предупреждение вовремя', 'The warning on time'),
    no: {
      frozen: L3("Maydonga yozib bo'lmayapti. onChange joyidami?", 'В поле нельзя писать. onChange на месте?', "You can't type in the field. Is onChange in place?"),
      notShown: L3("Hechqisi yo'q! Matn holatga tushyapti, lekin sahifada ko'rinmayapti.", 'Ничего страшного! Текст попадает в состояние, но на странице не виден.', "No problem! The text gets into the state, but it isn't visible on the page."),
      hint: L3("Unday emas: ogohlantirish kerakli paytda chiqmayapti. Uzunlik shartiga qarang.", 'Не так: предупреждение появляется не тогда, когда нужно. Посмотри на условие длины.', "Not like that: the warning doesn't show at the right time. Look at the length condition."),
      warn: L3("Konsolda ogohlantirish bor. Holat bo'sh matndan boshlansin.", 'В консоли предупреждение. Пусть состояние начинается с пустого текста.', 'There is a warning in the console. Let the state start with an empty text.'),
      syntax: L3("Hechqisi yo'q! Qizil oyna chiqdi: qavslar, tenglik va qo'shtirnoqlarni tekshiring.", 'Ничего страшного! Вышло красное окно: проверь скобки, знак равенства и кавычки.', 'No problem! A red window came up: check the brackets, the equals sign and the quotes.'),
      crash: L3("Sahifa oq bo'lib qoldi. Konsoldagi qizil yozuvga qarang.", 'Страница стала белой. Посмотри на красную надпись в консоли.', 'The page went white. Look at the red line in the console.'),
      other: L3("Unday emas. Topshiriqni yana bir o'qing va sahifaga qarang.", 'Не так. Прочитай задание ещё раз и посмотри на страницу.', 'Not like that. Read the task again and look at the page.'),
      empty: L3("Hamma maydonga yozing.", 'Напиши во все поля.', 'Write in all the fields.'),
      cyr: L3("Kodda faqat lotin harflari bo'ladi. Klaviaturani almashtiring.", 'В коде только латинские буквы. Переключи клавиатуру.', 'Code uses only Latin letters. Switch your keyboard.')
    },
    ok: L3("Ajoyib! Maydoningiz har harfga javob beryapti.", 'Отлично! Твоё поле отвечает на каждую букву.', 'Great! Your field responds to every letter.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, value berilsa, yozsa bo'ladi degandim? Adashibman! value faqat ko'rsatadi. Yozish uchun onChange holatni o'zgartirishi kerak.", 'Помнишь, я говорил, что раз есть value, то можно писать? Я ошибся! value только показывает. Чтобы писать, onChange должен менять состояние.', "Remember how I said that with value you can type? I was wrong! value only shows. To type, onChange has to change the state."),
      L3("Maydon va holat juft ishlaydi: value holatni ko'rsatadi, onChange esa maydondagi yangi matnni holatga beradi. Shuning uchun sahifa har harfda yangilanadi.", 'Поле и состояние работают в паре: value показывает состояние, а onChange отдаёт новый текст поля в состояние. Поэтому страница обновляется с каждой буквой.', "The field and the state work as a pair: value shows the state, and onChange gives the field's new text to the state. That's why the page updates with every letter."),
      L3("Qidiruv maydonini alohida komponent qilsak-chi? Unda yozilgan matn qahramonlar ro'yxatiga qanday yetadi? Keyingi darsda bilib olamiz!", 'А если сделать поле поиска отдельным компонентом? Как тогда написанный текст дойдёт до списка героев? Узнаем на следующем уроке!', "What if we make the search field a separate component? How will the typed text reach the hero list then? We'll find out next lesson!")
    ],
    ask: L3("Maydonni holat bilan bog'lashni o'rgandingiz", 'Теперь ты умеешь связывать поле с состоянием', 'Now you can link a field to state'),
    roles: {
      pair: L3("value + onChange", 'value + onChange', 'value + onChange'),
      target: L3("e.target.value", 'e.target.value', 'e.target.value'),
      redraw: L3("har harfda qayta chizish", 'перерисовка с каждой буквой', 'a re-render on every letter'),
      live: L3("jonli ko'rinish", 'живой вид', 'live view')
    }
  }
};
