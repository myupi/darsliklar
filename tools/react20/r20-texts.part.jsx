// ТЕКСТЫ УРОКА 20 «Формы в React». Узбекский — дословно из решения (docs/resheniya-react/urok-20.md, раздел 3, с правками
// Р1, Р2 редактора), русский и английский — тем же смыслом. Сверх решения (печатное и подсказки): eyebrow, ask показов,
// askDone, s4.ph / hints / no (other, other2, syntax, empty, cyr), s5.ph / hints / no (top, other, syntax, empty, cyr),
// s6.askTwin / askDone / opts, s8.askFix / askDone / hints / last / no.fix, s9.askDone / ph / hints / checks / no (fill, cyr,
// syntax, click, white, lost, order, chk, hidden), e1.ask / roles. Полоса под окном Chrome — UI.wallets, UI.flow*, коробки S3 — UI.box*.
Object.assign(UI, {
  wallets: L3("Holatlar", 'Состояния', 'States'),
  items: L3("{n} ta", '{n} шт.', '{n} items'),
  flowSubmit: L3("Forma yuborildi", 'Форма отправлена', 'Form submitted'),
  flowClick: L3("Formaga bosildi", 'Нажатие на форму', 'A click on the form'),
  flowReload: L3("Sahifa qayta ochildi: hammasi boshidan", 'Страница открылась заново: всё сначала', 'The page reopened: everything from the start'),
  flowSame: L3("o'sha massiv: React chizmadi", 'тот же массив: React не перерисовал', 'the same array: React did not re-render'),
  flowNone: L3("holat o'zgarmadi", 'состояние не изменилось', 'state did not change'),
  flowSet: L3("{k}: {a} → {b}", '{k}: {a} → {b}', '{k}: {a} → {b}'),
  flowRedraw: L3("qayta chizildi", 'перерисовано', 're-rendered'),
  boxOld: L3("heroes: eski quti", 'heroes: старая коробка', 'heroes: the old box'),
  boxNew: L3("yangi quti", 'новая коробка', 'the new box'),
  eyeSame: L3("React: quti o'sha-o'sha, chizmayman", 'React: коробка та же, не рисую', "React: the same box, I won't draw"),
  eyeNew: L3("React: yangi quti, chizaman!", 'React: новая коробка, рисую!', 'React: a new box, drawing!')
});
const NO_SYNTAX = L3("Hechqisi yo'q! Qizil oyna chiqdi: Vite faylni o'qiy olmadi. Qavslar va belgilarni tekshiring.", 'Ничего страшного! Вышло красное окно: Vite не смог прочитать файл. Проверь скобки и знаки.', "No problem! A red window came up: Vite couldn't read the file. Check the brackets and signs.");
const NO_EMPTY = L3("Oldin maydonga yozing.", 'Сначала напиши в поле.', 'First write in the field.');
const NO_CYR = L3("Hechqisi yo'q! Kodda faqat lotin harflari bo'ladi.", 'Ничего страшного! В коде только латинские буквы.', 'No problem! Code uses only Latin letters.');
const HINT_SAMPLE = L3("Pastdagi namunaga qarang va xuddi shunday yozing.", 'Посмотри на образец внизу и напиши так же.', 'Look at the sample below and write the same.');
const C = {
  s1: {
    eyebrow: L3("Yangi qahramon", 'Новый герой', 'A new hero'),
    say: [
      L3("Yangi qahramon qo'shish formasini yasadim: ism, kuch va «Qo'shish» tugmasi. Qani, biror qahramon qo'shib ko'ring.", 'Я сделал форму добавления нового героя: имя, сила и кнопка «Добавить». Ну-ка, добавь какого-нибудь героя.', "I made a form for adding a new hero: name, power and the «Add» button. Go on, add some hero."),
      L3("Sahifa milt etdi va hammasi yo'qoldi! JavaScript'da forma yuborilsa, sahifa qayta ochilardi, esingizdami? preventDefault qo'shdim, yana qo'shib ko'ring.", 'Страница мигнула, и всё пропало! Помнишь, в JavaScript при отправке формы страница открывалась заново? Я добавил preventDefault, добавь героя ещё раз.', 'The page blinked and everything was gone! Remember, in JavaScript sending a form reopened the page? I added preventDefault, try adding again.'),
      L3("Endi milt etmadi. Konsolda qahramonlar beshta, sahifada esa to'rtta! Men push bilan qo'shdim, demak, ro'yxat o'sishi kerak edi. Nimaga o'smadi? Bugun bilamiz.", 'Теперь не мигнуло. В консоли героев пять, а на странице четыре! Я добавил через push, значит, список должен был вырасти. Почему нет? Сегодня узнаем.', "No blink this time. The console shows five heroes, but the page shows four! I added with push, so the list should have grown. Why not? We'll find out today.")
    ],
    ask: L3("Ism va kuchni yozing, «Qo'shish»ni bosing", 'Напиши имя и силу, нажми «Добавить»', "Write a name and power, press «Add»"),
    askDone: L3("Topishmoq: push qo'shsa, sahifadagi ro'yxat o'zi o'sadimi?", 'Загадка: если push добавил, список на странице вырастет сам?', 'Riddle: if push adds a hero, will the list on the page grow by itself?')
  },
  s2: {
    eyebrow: L3("onSubmit", 'onSubmit', 'onSubmit'),
    say: [
      L3("Formaga onSubmit hodisasi beriladi, ya'ni yuborilganda degani. Funksiyaning birinchi qatori preventDefault, sahifa qayta ochilmasin.", 'Форме даётся событие onSubmit, то есть «при отправке». Первая строка функции — preventDefault, чтобы страница не открывалась заново.', "The form gets the onSubmit event, that is, «when sent». The first line of the function is preventDefault, so the page doesn't reopen."),
      L3("Ma'lumotni maydonlardan emas, holatlardan olamiz: ism va kuch har biri o'z holatida. Ulardan yangi qahramon obyektini yig'amiz.", 'Данные берём не из полей, а из состояний: имя и сила — каждое в своём состоянии. Из них собираем объект нового героя.', 'We take the data not from the fields but from the states: name and power each live in their own state. From them we build the new hero object.')
    ],
    help: [
      L3("form tegidagi onSubmit'ga va funksiyaning birinchi qatoriga qarang.", 'Посмотри на onSubmit у тега form и на первую строку функции.', "Look at onSubmit on the form tag and at the function's first line."),
      L3("Forma yuborilganda funksiya ishlaydi, ma'lumot esa holatdan olinadi.", 'Когда форму отправляют, срабатывает функция, а данные берутся из состояния.', 'When the form is sent, the function runs, and the data comes from the state.'),
      L3("Pochtaga xat topshirgandek: konvertni yopasiz va jo'natasiz.", 'Как сдать письмо на почту: заклеиваешь конверт и отправляешь.', 'Like handing a letter in at the post office: you seal the envelope and send it.')
    ],
    ask: L3("Kuzating: forma yuborilganda nima bo'ladi?", 'Смотри: что происходит, когда форму отправляют?', 'Watch: what happens when the form is sent?'),
    askDone: L3("Forma yuborildi, sahifa joyida, ma'lumot holatdan", 'Форма отправлена, страница на месте, данные из состояния', 'The form is sent, the page stays, the data comes from the state')
  },
  s3: {
    eyebrow: L3("Yangi massiv", 'Новый массив', 'A new array'),
    say: [
      L3("Endi topishmoq. push qahramonni o'sha massiv qutisiga qo'shadi. React qutiga qaraydi: quti o'sha-o'sha, demak, o'zgarish yo'q va sahifani chizmaydi.", 'Теперь загадка. push кладёт героя в ту же коробку-массив. React смотрит на коробку: та же самая, значит, изменений нет, и страницу не рисует.', "Now the riddle. push puts the hero into the same array box. React looks at the box: same box, so no change, and it doesn't draw the page."),
      L3("Shuning uchun yangi massiv beramiz: kvadrat qavs, uchta nuqta va heroes, keyin vergul va yangi qahramon. Uchta nuqta eski hamma qahramonni yangi qutiga to'kadi.", 'Поэтому даём новый массив: квадратная скобка, три точки и heroes, потом запятая и новый герой. Три точки высыпают всех старых героев в новую коробку.', 'So we give a new array: a square bracket, three dots and heroes, then a comma and the new hero. The three dots pour all the old heroes into the new box.'),
      L3("setHeroes'ga yangi qutini beramiz va beshinchi kartochka paydo bo'ldi! Holatdagi massivni o'zgartirmaymiz, yangisini beramiz.", 'Отдаём setHeroes новую коробку, и появилась пятая карточка! Массив в состоянии не меняем, а даём новый.', "We give setHeroes the new box, and the fifth card appeared! We don't change the array in the state, we give a new one.")
    ],
    help: [
      L3("Ikkita qutiga qarang: push eski qutiga qo'shdi, uch nuqta esa yangi quti yasadi.", 'Посмотри на две коробки: push добавил в старую, а три точки сделали новую.', 'Look at the two boxes: push added to the old one, and the three dots made a new one.'),
      L3("React yangi massivni ko'rsagina qayta chizadi. Shuning uchun eski qutiga solmaymiz, yangi quti yasaymiz.", 'React перерисовывает, только когда видит новый массив. Поэтому не кладём в старую коробку, а делаем новую.', "React re-renders only when it sees a new array. So we don't put things into the old box, we make a new one."),
      L3("Eski daftarga yozib qo'ysangiz, o'qituvchi sezmaydi. Yangi daftar bersangiz, darrov ko'radi.", 'Допишешь в старую тетрадь — учитель не заметит. Дашь новую тетрадь — сразу увидит.', "Write in the old notebook, and the teacher won't notice. Hand in a new notebook, and they'll see it right away.")
    ],
    ask: L3("Kuzating: push va uchta nuqtaning farqi nimada?", 'Смотри: чем отличаются push и три точки?', 'Watch: what is the difference between push and the three dots?'),
    askDone: L3("Holatga yangi massiv beramiz", 'Состоянию даём новый массив', 'We give the state a new array')
  },
  s4: {
    eyebrow: L3("Yuborish hodisasi", 'Событие отправки', 'The submit event'),
    ask: [
      L3("Formaga yuborish hodisasini bering", 'Дай форме событие отправки', 'Give the form the submit event'),
      L3("Sahifa qayta ochilmasin: event nuqtadan keyin kerakli nomni yozing", 'Чтобы страница не открывалась заново: после event и точки напиши нужное имя', "So the page doesn't reopen: after event and the dot, write the right name")
    ],
    askDone: L3("Forma to'g'ri yuborilyapti", 'Форма отправляется правильно', 'The form is sent correctly'),
    ph: [L3("on…", 'on…', 'on…'), L3("…()", '…()', '…()')],
    hints: [
      [
        L3("Forma yuborilganda qaysi hodisa ishlaydi? Nomi on bilan boshlanadi.", 'Какое событие срабатывает, когда форму отправляют? Имя начинается с on.', 'Which event fires when the form is sent? Its name starts with on.'),
        L3("Submit so'zi yuborish degani: on, keyin katta S bilan Submit.", 'Submit значит «отправить»: on, потом Submit с большой S.', 'Submit means «send»: on, then Submit with a capital S.'),
        HINT_SAMPLE
      ],
      [
        L3("Qaysi nom sahifa qayta ochilishini to'xtatadi? JavaScript darslari esingizdami?", 'Какое имя не даёт странице открыться заново? Вспомни уроки JavaScript.', 'Which name stops the page from reopening? Remember the JavaScript lessons.'),
        L3("preventDefault, oxirida qavslar bilan: shunda u chaqiriladi.", 'preventDefault со скобками в конце: тогда он вызывается.', 'preventDefault with parentheses at the end: then it gets called.'),
        HINT_SAMPLE
      ]
    ],
    no: {
      click: L3("Bu bosish hodisasi. Forma yuborilganda boshqa hodisa ishlaydi.", 'Это событие нажатия. Когда форму отправляют, срабатывает другое событие.', 'This is the click event. When the form is sent, a different event fires.'),
      lower: L3("Hechqisi yo'q! React'da Submit so'zi katta harf bilan.", 'Ничего страшного! В React слово Submit пишется с большой буквы.', 'No problem! In React the word Submit starts with a capital letter.'),
      other: L3("Unday emas: bu boshqa hodisa. Forma yuborilganda ishlaydigan hodisa kerak.", 'Не то: это другое событие. Нужно событие, которое срабатывает при отправке формы.', 'Not that: this is a different event. You need the event that fires when the form is sent.'),
      noParens: L3("Qavssiz u chaqirilmadi, sahifa yana qayta ochildi.", 'Без скобок он не вызвался, страница снова открылась заново.', "Without parentheses it wasn't called, the page reopened again."),
      case: L3("Hechqisi yo'q! Nomdagi harflarga qarang: prevent kichik, Default esa katta D bilan.", 'Ничего страшного! Посмотри на буквы в имени: prevent маленькими, а Default с большой D.', 'No problem! Look at the letters in the name: prevent in small letters, and Default with a capital D.'),
      stop: L3("Unday emas: bu boshqa ish qiladi. Sahifa qayta ochilishini preventDefault to'xtatadi.", 'Не то: это делает другое. Страницу от открытия заново останавливает preventDefault.', 'Not that: this does something else. preventDefault is what stops the page from reopening.'),
      other2: L3("Unday emas: bunday nom yo'q va sahifa qayta ochildi. event nuqtadan keyin kerakli nomni yozing.", 'Не то: такого имени нет, и страница открылась заново. После event и точки напиши нужное имя.', "Not that: there is no such name, and the page reopened. After event and the dot, write the right name."),
      syntax: NO_SYNTAX,
      empty: NO_EMPTY,
      cyr: NO_CYR
    },
    ok: L3("Barakalla! Forma yuborildi, sahifa joyida.", 'Молодец! Форма отправлена, страница на месте.', 'Well done! The form was sent, the page stayed in place.')
  },
  s5: {
    eyebrow: L3("Uchta nuqta", 'Три точки', 'Three dots'),
    ask: L3("setHeroes'ga yangi massiv bering: eski qahramonlar va yangisi", 'Дай setHeroes новый массив: старые герои и новый', 'Give setHeroes a new array: the old heroes and the new one'),
    askDone: L3("Ro'yxat har safar o'syapti", 'Список растёт каждый раз', 'The list grows every time'),
    ph: L3("[…]", '[…]', '[…]'),
    hints: [
      L3("Yangi massiv kerak: kvadrat qavs ichida oldin eski qahramonlar, keyin yangisi.", 'Нужен новый массив: в квадратных скобках сначала старые герои, потом новый.', 'You need a new array: inside square brackets, first the old heroes, then the new one.'),
      L3("heroes oldiga uchta nuqta qo'ying, keyin vergul va newHero.", 'Поставь три точки перед heroes, потом запятую и newHero.', 'Put three dots before heroes, then a comma and newHero.'),
      HINT_SAMPLE
    ],
    no: {
      push: L3("push massivni emas, uning uzunligini qaytaradi. Holatga son tushdi va ro'yxat buzildi.", 'push возвращает не массив, а его длину. В состояние попало число, и список сломался.', 'push returns not the array but its length. A number got into the state, and the list broke.'),
      nested: L3("Hechqisi yo'q! Eski massiv yangisining ichiga butunligicha tushib qoldi. Oldiga uchta nuqta qo'ying.", 'Ничего страшного! Старый массив целиком попал внутрь нового. Поставь перед ним три точки.', 'No problem! The old array fell into the new one as a whole. Put three dots before it.'),
      onlyNew: L3("Unday emas: faqat yangi qahramon qoldi, qolganlari yo'qoldi.", 'Не то: остался только новый герой, остальные пропали.', 'Not that: only the new hero is left, the others disappeared.'),
      obj: L3("Holatga massiv emas, bitta obyekt tushdi. Kvadrat qavslar kerak.", 'В состояние попал не массив, а один объект. Нужны квадратные скобки.', 'Not an array but a single object got into the state. You need square brackets.'),
      top: L3("Hechqisi yo'q! Yangi qahramon tepaga tushdi. Uni eski qahramonlardan keyin qo'ying.", 'Ничего страшного! Новый герой встал наверх. Поставь его после старых героев.', 'No problem! The new hero went to the top. Put it after the old heroes.'),
      other: L3("Ro'yxat kerakli tarzda o'smadi. Eski qahramonlar va bitta yangisi bo'lsin.", 'Список вырос не так, как нужно. Пусть будут старые герои и один новый.', "The list didn't grow the way it should. Let there be the old heroes and one new one."),
      syntax: NO_SYNTAX,
      empty: NO_EMPTY,
      cyr: NO_CYR
    },
    ok: L3("Barakalla! Ro'yxat har yangi qahramon bilan o'syapti.", 'Молодец! Список растёт с каждым новым героем.', 'Well done! The list grows with every new hero.')
  },
  s6: {
    eyebrow: L3("Nima bo'ladi?", 'Что будет?', 'What will happen?'),
    ask: L3("Nima bo'ladi? Variantni tanlang", 'Что будет? Выбери вариант', 'What will happen? Choose an option'),
    askTwin: L3("Yana bittasi: nima bo'ladi?", 'Ещё один: что будет?', 'One more: what will happen?'),
    askDone: L3("Forma va massiv qoidalarini bilasiz", 'Ты знаешь правила формы и массива', 'You know the rules of the form and the array'),
    right: L3("To'ppa-to'g'ri! Forma va massiv qoidalarini bilasiz.", 'Точно! Ты знаешь правила формы и массива.', 'Exactly! You know the rules of the form and the array.'),
    no: L3("preventDefault bormi? Yangi qahramon massivning qaysi tomonida?", 'Есть ли preventDefault? С какой стороны массива новый герой?', 'Is there preventDefault? On which side of the array is the new hero?'),
    opts: {
      reload: L3("Sahifa qayta ochiladi, ro'yxat o'zgarmaydi", 'Страница откроется заново, список не изменится', "The page reopens, the list doesn't change"),
      end: L3("Yangi qahramon oxirida", 'Новый герой в конце', 'The new hero at the end'),
      top: L3("Yangi qahramon tepada", 'Новый герой наверху', 'The new hero at the top'),
      blank: L3("Bo'sh kartochka qo'shiladi", 'Добавится пустая карточка', 'An empty card is added'),
      none: L3("Hech narsa qo'shilmaydi", 'Ничего не добавится', 'Nothing is added'),
      lost: L3("Faqat yangi qahramon qoladi", 'Останется только новый герой', 'Only the new hero remains')
    }
  },
  s7: {
    eyebrow: L3("Tozalash va tekshirish", 'Очистка и проверка', 'Clearing and checking'),
    say: [
      // 21.12.2026 (docs/resheniya-react/ujatie-rechi.md): прежняя первая реплика разделена по точке — вторая половина
      // звучит, пока курсор добавляет героя и поля очищаются (раньше очистка шла молча ~9 с после реплики).
      L3("Qo'shgandan keyin maydonlar to'la qolyapti.", 'После добавления поля остаются заполненными.', 'After adding, the fields stay filled.'),
      L3("setName va setPower'ga bo'sh matn beramiz, maydonlar tozalandi.", 'Даём setName и setPower пустой текст — поля очистились.', 'We give setName and setPower empty text, and the fields are cleared.'),
      L3("Bo'sh ism bilan qahramon qo'shilmasin: funksiya boshida tekshiramiz. Ism bo'sh bo'lsa, return bilan chiqib ketamiz. JavaScript darslarida ham shunday qilgandik.", 'Пусть герой с пустым именем не добавляется: проверяем в начале функции. Если имя пустое, выходим через return. На уроках JavaScript мы делали так же.', "Let's not add a hero with an empty name: we check at the start of the function. If the name is empty, we leave with return. We did the same in the JavaScript lessons.")
    ],
    help: [
      L3("Tozalash qatorlariga va boshidagi tekshiruvga qarang.", 'Посмотри на строки очистки и на проверку в начале.', 'Look at the clearing lines and the check at the start.'),
      L3("Bo'sh ma'lumot qo'shilmaydi, qo'shilgandan keyin esa maydonlar tozalanadi.", 'Пустые данные не добавляются, а после добавления поля очищаются.', 'Empty data is not added, and after adding, the fields are cleared.'),
      L3("Anketa topshirilgach, keyingi odamga toza varaq beriladi.", 'Когда анкету сдали, следующему дают чистый лист.', 'Once a form is handed in, the next person gets a clean sheet.')
    ],
    ask: L3("Kuzating: maydonlar va bo'sh ism", 'Смотри: поля и пустое имя', 'Watch: the fields and an empty name'),
    askDone: L3("Bo'shi qo'shilmaydi, maydonlar tozalanadi", 'Пустое не добавляется, поля очищаются', 'Empty is not added, the fields are cleared')
  },
  s8: {
    eyebrow: L3("Buzilgan forma", 'Сломанная форма', 'A broken form'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и исправь', 'Press the broken line and fix it'),
    askFix: L3("To'g'ri tuzatishni tanlang", 'Выбери правильное исправление', 'Choose the right fix'),
    askDone: L3("Uchala forma ham ishlayapti", 'Все три формы работают', 'All three forms work'),
    hints: [
      L3("Sahifaga qarang: forma yuborilganda nima buzildi?", 'Посмотри на страницу: что сломалось при отправке формы?', 'Look at the page: what broke when the form was sent?'),
      L3("handleSubmit ichidagi qatorlarni bittalab ko'ring.", 'Посмотри строки внутри handleSubmit по одной.', 'Look at the lines inside handleSubmit one by one.')
    ],
    last: [
      L3("Funksiya boshida preventDefault chaqirilmagan.", 'В начале функции не вызван preventDefault.', "preventDefault isn't called at the start of the function."),
      L3("push eski massivga qo'shdi, setHeroes esa o'sha massivni oldi.", 'push добавил в старый массив, а setHeroes получил тот же массив.', 'push added to the old array, and setHeroes got the same array.'),
      L3("Qo'shgandan keyin maydonlarga bo'sh matn berilmagan.", 'После добавления полям не дали пустой текст.', "After adding, the fields weren't given empty text.")
    ],
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      fix: L3("Bu tuzatish ishlamadi. Sahifa va konsolga qarang, boshqasini tanlang.", 'Это исправление не сработало. Посмотри на страницу и консоль, выбери другое.', "This fix didn't work. Look at the page and the console, choose another one.")
    },
    ok: L3("Barakalla! Forma yana to'g'ri ishlayapti.", 'Молодец! Форма снова работает правильно.', 'Well done! The form works correctly again.')
  },
  s9: {
    eyebrow: L3("O'z formam", 'Моя форма', 'My own form'),
    say: [
      L3("Endi o'z formangiz! Do'konga yangi narsa qo'shilsin: nomi va narxi. Sahifa qayta ochilmasin, bo'sh nom qo'shilmasin, maydonlar tozalansin.", 'Теперь твоя форма! Пусть в лавку добавляется новый товар: название и цена. Страница не должна открываться заново, пустое название не добавляется, поля очищаются.', 'Now your own form! Let a new item be added to the shop: its name and price. The page must not reopen, an empty name is not added, the fields get cleared.')
    ],
    ask: L3("onSubmit'ni va handleSubmit ichini yozing", 'Напиши onSubmit и то, что внутри handleSubmit', 'Write onSubmit and the inside of handleSubmit'),
    askDone: L3("Do'koningiz to'g'ri ishlayapti", 'Твоя лавка работает правильно', 'Your shop works correctly'),
    ph: { pd: L3("…()", '…()', '…()'), chk: L3("title …", 'title …', 'title …'), set: L3("[…]", '[…]', '[…]'), clr: L3("setTitle(…); …", 'setTitle(…); …', 'setTitle(…); …'), at: L3("on…", 'on…', 'on…') },
    hints: [
      L3("Beshta joy: preventDefault, bo'sh nom tekshiruvi, yangi massiv, tozalash va forma hodisasi.", 'Пять мест: preventDefault, проверка пустого названия, новый массив, очистка и событие формы.', 'Five places: preventDefault, the empty name check, a new array, clearing and the form event.'),
      L3("Tartibi: qavsli chaqiruv, uchta teng belgili shart, uch nuqta va yangi narsa bilan massiv, ikkita bo'sh matn, oxirida onSubmit.", 'По порядку: вызов со скобками, условие с тремя знаками равно, массив из трёх точек и новой вещи, две пустые строки, в конце onSubmit.', 'In order: a call with parentheses, a condition with three equals signs, an array with three dots and the new item, two empty strings, and onSubmit at the end.'),
      HINT_SAMPLE
    ],
    checks: [
      L3("Sahifa qayta ochilmadi", 'Страница не открылась заново', "The page didn't reopen"),
      L3("Yangi narsa oxirida", 'Новый товар в конце', 'The new item is at the end'),
      L3("Bo'sh nom qo'shilmadi", 'Пустое название не добавилось', "An empty name wasn't added"),
      L3("Maydonlar toza", 'Поля чистые', 'The fields are clean')
    ],
    no: {
      reload: L3("Sahifa qayta ochildi va hammasi yo'qoldi.", 'Страница открылась заново, и всё пропало.', 'The page reopened, and everything was gone.'),
      noUpdate: L3("Hechqisi yo'q! Narsa qo'shildi, lekin sahifada yo'q. Holatga yangi massiv bering.", 'Ничего страшного! Товар добавился, но на странице его нет. Дай состоянию новый массив.', "No problem! The item was added, but it's not on the page. Give the state a new array."),
      emptyAdd: L3("Unday emas: bo'sh nom ham qo'shilib qoldi.", 'Не то: пустое название тоже добавилось.', 'Not that: an empty name got added too.'),
      dirty: L3("Maydonlar tozalanmadi.", 'Поля не очистились.', "The fields weren't cleared."),
      fill: L3("Beshala joyni ham to'ldiring.", 'Заполни все пять мест.', 'Fill in all five places.'),
      click: L3("Bu bosish hodisasi. Forma yuborilganda boshqa hodisa ishlaydi.", 'Это событие нажатия. Когда форму отправляют, срабатывает другое событие.', 'This is the click event. When the form is sent, a different event fires.'),
      white: L3("Hechqisi yo'q! Holatga massiv emas, son yoki obyekt tushdi va sahifa oqarib ketdi. Kvadrat qavs va uchta nuqta bilan yangi massiv bering.", 'Ничего страшного! В состояние попал не массив, а число или объект, и страница побелела. Дай новый массив с квадратными скобками и тремя точками.', 'No problem! Not an array but a number or an object got into the state, and the page went white. Give a new array with square brackets and three dots.'),
      lost: L3("Unday emas: eski narsalar yo'qoldi. Yangi massivda eski narsalar ham bo'lsin.", 'Не то: старые товары пропали. Пусть в новом массиве будут и старые товары.', 'Not that: the old items disappeared. Let the new array have the old items too.'),
      order: L3("Yangi narsa ro'yxat oxirida emas. Oldin eski narsalar, keyin yangisi.", 'Новый товар не в конце списка. Сначала старые товары, потом новый.', "The new item isn't at the end of the list. First the old items, then the new one."),
      chk: L3("Hechqisi yo'q! Tekshiruv teskari ishlayapti: nomli narsa ham qo'shilmadi. Nom bo'sh bo'lsagina chiqib keting.", 'Ничего страшного! Проверка работает наоборот: товар с названием тоже не добавился. Выходи, только если название пустое.', "No problem! The check works backwards: an item with a name wasn't added either. Leave only if the name is empty."),
      crash: L3("Hechqisi yo'q! Konsolda qizil yozuv chiqdi. Uni o'qing: u kodning qaysi joyiga qarashni aytadi.", 'Ничего страшного! В консоли красная строка. Прочитай её: она подскажет, на какое место кода смотреть.', 'No problem! A red line appeared in the console. Read it: it tells you which part of the code to look at.'),
      hidden: L3("Boshqa narsalar bilan tekshirganda forma kutilgandek ishlamadi. Hamma joyni qarab chiqing.", 'С другими товарами форма сработала не так, как ожидалось. Проверь все места.', "With other items the form didn't work as expected. Go over all the places."),
      syntax: NO_SYNTAX,
      cyr: NO_CYR
    },
    ok: L3("Ajoyib! Do'koningiz yangi narsalar bilan to'lyapti.", 'Отлично! Твоя лавка наполняется новыми товарами.', 'Great! Your shop is filling up with new items.')
  },
  e1: {
    eyebrow: L3("Forma va yangi massiv", 'Форма и новый массив', 'The form and a new array'),
    say: [
      L3("Esingizdami, push bilan ro'yxat o'zi o'sadi degandim? Adashibman! push eski qutiga qo'shadi, React sezmaydi. Holatga uch nuqta bilan yangi massiv beramiz.", 'Помнишь, я говорил, что с push список вырастет сам? Я ошибся! push кладёт в старую коробку, React не замечает. Состоянию даём новый массив с тремя точками.', "Remember I said the list would grow by itself with push? I was wrong! push adds to the old box, React doesn't notice. We give the state a new array with three dots."),
      L3("Formaga onSubmit, boshida preventDefault. Ma'lumot holatlardan olinadi, bo'shi qo'shilmaydi, qo'shilgandan keyin maydonlar tozalanadi.", 'Форме — onSubmit, в начале — preventDefault. Данные берутся из состояний, пустое не добавляется, после добавления поля очищаются.', 'The form gets onSubmit, preventDefault goes first. The data comes from the states, empty is not added, after adding the fields are cleared.'),
      L3("Qahramonlar ko'payib ketdi. Kerakli qahramonni tez qanday topamiz? Keyingi darsda qidiruv va ajratish!", 'Героев стало много. Как быстро найти нужного? На следующем уроке — поиск и фильтрация!', "There are lots of heroes now. How do we find the right one fast? In the next lesson: search and filtering!")
    ],
    ask: L3("Forma, uchta nuqta va tozalash", 'Форма, три точки и очистка', 'The form, three dots and clearing'),
    roles: {
      sub: L3("onSubmit", 'onSubmit', 'onSubmit'),
      pd: L3("preventDefault()", 'preventDefault()', 'preventDefault()'),
      spread: L3("[...eski, yangi]", '[...старые, новый]', '[...old, new]'),
      clean: L3("tozalash", 'очистка', 'clearing')
    }
  }
};
