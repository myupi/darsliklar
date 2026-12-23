// ТЕКСТЫ УРОКА 17 «Компоненты, props и map». Узбекский — дословно из решения (docs/resheniya-react/urok-17.md, раздел 3),
// русский и английский — тем же смыслом. Отступления: «Sariq yozuv» (s1.say[2]) — «Ogohlantirish»: предупреждение React о key —
// console.error, в Chrome строка красная (как в Уроках 3 и 16); s6.say[2] разделён на две реплики (вторая — когда в Elements
// виден атрибут color); s7.okWarn не взят — в S7 R2 без $ рамки нет (шаблон ждёт $color), это причина noDollar.
// Сверх решения (печатное и подсказки): eyebrow, ask показов, askDone, s3.ph / hints / no (keyBare, keyMiss, hiddenDup, syntax,
// other, empty, cyr), s4.askTwin / askDone / opts, s7.ph / hints / no (style, syntax, other…), s8.askFix / askDone / hints /
// last / no.fix, s9.askDone / ph / hints / checks / no (dupKey, noPrice, noColor, badColor, hidden, noQuotes, syntax, crash…),
// e1.ask / roles.
const C = {
  s1: {
    eyebrow: L3("Bo'm-bo'sh kartochkalar", 'Пустые карточки', 'Empty cards'),
    say: [
      L3("Qaytganingizdan xursandman! Qahramonlar endi obyektlar massivida: id, ism, kuch, rasm va rang. map bilan HeroCard chizdim, lekin kartochkalar bo'm-bo'sh!", 'Хорошо, что ты снова здесь! Герои теперь в массиве объектов: id, имя, сила, картинка и цвет. Я нарисовал HeroCard через map, но карточки пустые!', "Glad you're back! The heroes are now in an array of objects: id, name, power, picture and colour. I drew HeroCard with map, but the cards are empty!"),
      L3("Konsolda yana key haqida yozuv. Men key'ni HeroCard ichidagi div tegiga qo'ydim. O'ylashimcha, key qayerda tursa ham farqi yo'q. Qani, «Saqlash»ni bosing.", 'В консоли снова надпись про key. Я поставил key на тег div внутри HeroCard. По-моему, неважно, где стоит key. Ну-ка, нажми «Сохранить».', "The console mentions key again. I put the key on the div tag inside HeroCard. I think it doesn't matter where the key is. Go on, press «Save»."),
      L3("Ogohlantirish joyida! Demak, key'ning joyi muhim ekan. Kartochkalar nimaga bo'sh? Ikkalasini ham hal qilamiz.", 'Предупреждение на месте! Значит, место key всё-таки важно. А почему карточки пустые? Решим и то, и другое.', 'The warning is still there! So the place of the key matters after all. And why are the cards empty? We will solve both.')
    ],
    ask: L3("«Saqlash»ni bosing", 'Нажми «Сохранить»', 'Press «Save»'),
    askDone: L3("Topishmoq: key qayerda tursa ham farqi yo'qmi?", 'Загадка: неважно, где стоит key?', "Riddle: doesn't it matter where the key is?")
  },
  s2: {
    eyebrow: L3("Props obyektdan", 'Props из объекта', 'Props from the object'),
    say: [
      L3("Kartochka bo'sh, chunki unga props berilmagan. Obyektdan nuqta bilan olib beramiz: ism hero nuqta name, kuch hero nuqta power. Mana, to'rtta har xil qahramon!", 'Карточка пустая, потому что ей не дали props. Возьмём их из объекта через точку: имя hero точка name, сила hero точка power. Вот, четыре разных героя!', 'The card is empty because it got no props. We take them from the object with a dot: the name is hero dot name, the power is hero dot power. Here are four different heroes!'),
      L3("Endi key. map har bir aylanishda HeroCard qaytaryapti, React aynan shularni solishtiradi. Shuning uchun key HeroCard tegining o'ziga yoziladi. Konsol toza!", 'Теперь key. map на каждом круге возвращает HeroCard, и React сравнивает именно их. Поэтому key пишется на самом теге HeroCard. Консоль чистая!', 'Now the key. On every round map returns a HeroCard, and React compares exactly those. So the key goes on the HeroCard tag itself. The console is clean!')
    ],
    help: [
      L3("HeroCard tegidagi props'ga va key atributiga qarang.", 'Посмотри на props тега HeroCard и на атрибут key.', 'Look at the props of the HeroCard tag and at the key attribute.'),
      L3("Props obyektdan olinadi, key esa map qaytargan tegga qo'yiladi.", 'Props берутся из объекта, а key ставится на тег, который вернул map.', 'Props come from the object, and the key goes on the tag that map returned.'),
      L3("Har bir kartochka konvertiga ism yozilgandek: konvert ichiga emas, ustiga.", 'Как имя на конверте каждой карточки: не внутри конверта, а на нём.', "Like a name on each card's envelope: not inside the envelope, but on it.")
    ],
    ask: L3("Kuzating: kartochkalar to'ladi, key joyini topdi", 'Смотри: карточки заполнились, key нашёл своё место', 'Watch: the cards fill up, the key finds its place'),
    askDone: L3("key map qaytargan tegda", 'key — на теге, который вернул map', 'key is on the tag map returned')
  },
  s3: {
    eyebrow: L3("Props'ni beramiz", 'Даём props', 'Giving props'),
    ask: [
      L3("Kartochkaga ism bering: obyektdan oling", 'Дай карточке имя: возьми его из объекта', 'Give the card a name: take it from the object'),
      L3("Endi har bir kartochkaga key bering", 'Теперь дай каждой карточке key', 'Now give every card a key')
    ],
    askDone: L3("Har bir qahramon o'z ma'lumoti bilan", 'Каждый герой со своими данными', 'Every hero with its own data'),
    ph: [L3("hero.?", 'hero.?', 'hero.?'), L3("hero.?", 'hero.?', 'hero.?')],
    hints: [
      [
        L3("Ism har bir qahramonning obyektida turibdi. Strelkadagi nomga qarang.", 'Имя лежит в объекте каждого героя. Посмотри на имя в стрелке.', "The name is in every hero's object. Look at the name in the arrow."),
        L3("hero obyektidan name'ni nuqta bilan oling.", 'Возьми name из объекта hero через точку.', 'Take name from the hero object with a dot.'),
        L3("Pastdagi namunaga qarang va xuddi shunday yozing.", 'Посмотри на образец внизу и напиши так же.', 'Look at the sample below and write the same.')
      ],
      [
        L3("key har bir kartochkada har xil bo'lishi kerak. Obyektda qaysi qiymat hech qachon takrorlanmaydi?", 'key должен быть у каждой карточки разным. Какое значение в объекте никогда не повторяется?', 'The key must be different on every card. Which value in the object never repeats?'),
        L3("Har bir obyektning o'z id qiymati bor. Uni hero'dan nuqta bilan oling.", 'У каждого объекта свой id. Возьми его из hero через точку.', 'Every object has its own id. Take it from hero with a dot.'),
        L3("Pastdagi namunaga qarang va xuddi shunday yozing.", 'Посмотри на образец внизу и напиши так же.', 'Look at the sample below and write the same.')
      ]
    ],
    no: {
      bare: L3("name degan quti yo'q, ism hero obyektida turibdi.", 'Коробки name нет, имя лежит в объекте hero.', "There's no box called name, the name is in the hero object."),
      quoted: L3("Hechqisi yo'q! Qo'shtirnoq ichida bu oddiy matn bo'lib qoldi.", 'Ничего страшного! В кавычках это стало обычным текстом.', 'No problem! In quotes it turned into plain text.'),
      arr: L3("Unday emas: heroes bu butun massiv. Strelkadagi bitta qahramonni oling.", 'Не так: heroes — это весь массив. Возьми одного героя из стрелки.', 'Not like that: heroes is the whole array. Take the one hero from the arrow.'),
      obj: L3("Butun obyekt berildi, kartochka uni sahifaga chiza olmadi. Nuqtadan keyin kerakli nomni yozing.", 'Отдан весь объект, карточка не смогла нарисовать его на странице. Напиши нужное имя после точки.', "The whole object was passed, the card couldn't draw it on the page. Write the right name after a dot."),
      wholeObj: L3("Hechqisi yo'q! Obyekt key bo'la olmaydi, hammasi bir xil bo'lib qoldi. Uning id qiymatini bering.", 'Ничего страшного! Объект не может быть key, все стали одинаковыми. Дай его id.', "No problem! An object can't be a key, they all became the same. Give its id."),
      fixed: L3("Hamma kartochkaga bir xil key berildi. Har birining o'z id qiymati bor.", 'Всем карточкам дан один и тот же key. У каждой есть свой id.', 'Every card got the same key. Each one has its own id.'),
      keyBare: L3("Bunday quti yo'q, qiymat hero obyektida turibdi.", 'Такой коробки нет, значение лежит в объекте hero.', "There's no such box, the value is in the hero object."),
      keyMiss: L3("Unday emas: obyektda bunday nom yo'q, konsolda yana key haqida ogohlantirish. Nomni obyektdagidek yozing.", 'Не так: в объекте нет такого имени, в консоли снова предупреждение про key. Напиши имя как в объекте.', "Not like that: the object has no such name, the console warns about key again. Write the name as in the object."),
      hiddenDup: L3("Boshqa qahramonlarda bu qiymat takrorlandi. id esa hech qachon takrorlanmaydi.", 'У других героев это значение повторилось. А id не повторяется никогда.', 'For other heroes this value repeated. But an id never repeats.'),
      syntax: L3("Hechqisi yo'q! Qizil oyna chiqdi: jingalak qavs maydon atrofida allaqachon bor, uni qayta yozmang.", 'Ничего страшного! Вышло красное окно: фигурные скобки вокруг поля уже есть, не пиши их снова.', "No problem! A red window came up: the curly braces around the field are already there, don't write them again."),
      other: L3("Unday emas. Sahifaga qarang: har bir kartochkada o'z qahramoni chiqishi kerak.", 'Не так. Посмотри на страницу: в каждой карточке должен быть свой герой.', 'Not like that. Look at the page: each card should show its own hero.'),
      empty: L3("Oldin maydonga yozing.", 'Сначала напиши в поле.', 'Write in the field first.'),
      cyr: L3("Kodda faqat lotin harflari bo'ladi. Klaviaturani almashtiring.", 'В коде только латинские буквы. Переключи клавиатуру.', 'Code uses only Latin letters. Switch your keyboard.')
    },
    ok: L3("Barakalla! Har bir qahramon o'z ma'lumoti bilan.", 'Молодец! Каждый герой со своими данными.', 'Well done! Every hero with its own data.')
  },
  s4: {
    eyebrow: L3("Nima chiqadi?", 'Что выйдет?', 'What will show?'),
    ask: L3("Nima bo'ladi? Variantni tanlang", 'Что будет? Выбери вариант', 'What will happen? Choose an option'),
    askTwin: L3("Yana bittasi: nima bo'ladi?", 'Ещё один: что будет?', 'One more: what will happen?'),
    askDone: L3("Ma'lumot kartochkaga qanday yetishini bilasiz", 'Ты знаешь, как данные доходят до карточки', 'You know how data reaches the card'),
    right: L3("To'ppa-to'g'ri! Ma'lumot kartochkaga qanday yetishini tushundingiz.", 'В точку! Теперь ясно, как данные доходят до карточки.', 'Spot on! You understand how data reaches the card.'),
    no: L3("Nom aynan obyektdagidek yozilganmi? key qayerda turibdi?", 'Имя написано точно как в объекте? Где стоит key?', 'Is the name written exactly as in the object? Where is the key?'),
    opts: {
      power: L3("Kuch ham chiqadi", 'Сила тоже выйдет', 'The power shows too'),
      noPower: L3("Kuch bo'sh qoladi", 'Сила будет пустой', 'The power stays empty'),
      white: L3("Oq sahifa va xato", 'Белая страница и ошибка', 'White page and an error'),
      warn: L3("Konsolda key ogohlantirishi", 'В консоли предупреждение про key', 'A key warning in the console'),
      clean: L3("Konsol toza", 'Консоль чистая', 'The console is clean'),
      none: L3("Kartochkalar chiqmaydi", 'Карточек не будет', 'No cards show'),
      c3: L3("3 ta kartochka", '3 карточки', '3 cards'),
      c4: L3("4 ta kartochka", '4 карточки', '4 cards'),
      c5: L3("5 ta kartochka", '5 карточек', '5 cards')
    }
  },
  s5: {
    eyebrow: L3("Ma'lumot alohida", 'Данные отдельно', 'Data apart'),
    say: [
      L3("Massivga yangi qahramon qo'shaman: Shamol. Kartochka o'zi paydo bo'ldi! Robo'ning kuchini o'zgartiraman va uning chizig'i ham o'zgardi.", 'Добавлю в массив нового героя: Shamol. Карточка появилась сама! Изменю силу Robo, и его полоска тоже изменилась.', "I'll add a new hero to the array: Shamol. The card appeared by itself! I'll change Robo's power, and his bar changed too."),
      L3("Ko'rinish komponentda, ma'lumot esa massivda. Kursning oxirida ma'lumot serverdan keladi, kartochkalar esa xuddi shunday chiziladi.", 'Вид — в компоненте, а данные — в массиве. В конце курса данные придут с сервера, а карточки будут рисоваться точно так же.', 'The look is in the component, and the data is in the array. At the end of the course the data will come from a server, and the cards will be drawn just the same.')
    ],
    help: [
      L3("Massivdagi yangi obyektga va sahifadagi yangi kartochkaga qarang.", 'Посмотри на новый объект в массиве и на новую карточку на странице.', 'Look at the new object in the array and the new card on the page.'),
      L3("Ma'lumot o'zgarsa, kartochkalar o'zi o'zgaradi. Komponentni qayta yozish kerak emas.", 'Меняются данные — карточки меняются сами. Переписывать компонент не нужно.', "When the data changes, the cards change by themselves. You don't need to rewrite the component."),
      L3("Qolip bitta, xamir har safar boshqa.", 'Форма одна, а тесто каждый раз другое.', 'One mould, different dough every time.')
    ],
    ask: L3("Kuzating: massiv o'zgarsa, nima bo'ladi?", 'Смотри: что будет, если изменить массив?', 'Watch: what happens when the array changes?'),
    askDone: L3("Ko'rinish komponentda, ma'lumot massivda", 'Вид — в компоненте, данные — в массиве', 'The look is in the component, the data in the array')
  },
  s6: {
    eyebrow: L3("Stil props'dan", 'Стиль от props', 'Style from props'),
    say: [
      L3("Har bir kartochka ramkasi o'z rangida bo'lsin. Styled ichida stilni props'dan olsa bo'ladi: dollar va jingalak qavs ichida strelkali funksiya.", 'Пусть рамка каждой карточки будет своего цвета. В styled стиль можно брать из props: стрелочная функция внутри доллара и фигурных скобок.', "Let each card's frame be its own colour. In styled you can take a style from props: an arrow function inside a dollar and curly braces."),
      L3("Funksiya props'ni oladi va rangni qaytaradi. Props nomi oldida dollar belgisi bor: bu faqat stil uchun degani, HTML tegiga o'tmaydi.", 'Функция получает props и возвращает цвет. Перед именем props стоит знак доллара: это значит «только для стиля», в HTML-тег он не попадает.', "The function takes props and returns the colour. There's a dollar sign before the prop name: it means it's only for style, it doesn't go into the HTML tag."),
      L3("Mana, ramkalar oltin, ko'k va yashil!", 'Вот, рамки золотые, синие и зелёные!', 'Here, the frames are gold, blue and green!'),
      L3("Dollarsiz yozsam, rang HTML tegiga ham o'tib ketadi: Elements oynasida ko'rinadi.", 'Если написать без доллара, цвет уйдёт и в HTML-тег: это видно в окне Elements.', 'If I write it without the dollar, the colour also goes into the HTML tag: you can see it in the Elements window.')
    ],
    help: [
      L3("Styled ichidagi strelkali funksiyaga va Card tegidagi dollarli props'ga qarang.", 'Посмотри на стрелочную функцию внутри styled и на props с долларом у тега Card.', 'Look at the arrow function inside styled and at the dollar prop on the Card tag.'),
      L3("Strelkali funksiya props'dan qiymat olib, stilga qo'yadi.", 'Стрелочная функция берёт значение из props и ставит его в стиль.', 'The arrow function takes a value from props and puts it into the style.'),
      L3("Har bir o'yinchi o'z rangidagi formani kiygandek.", 'Как будто каждый игрок в форме своего цвета.', 'As if every player wore a kit in their own colour.')
    ],
    ask: L3("Kuzating: ramka rangi qayerdan keladi?", 'Смотри: откуда берётся цвет рамки?', 'Watch: where does the frame colour come from?'),
    askDone: L3("Stil props'ga qarab o'zgaradi", 'Стиль меняется по props', 'The style changes with props')
  },
  s7: {
    eyebrow: L3("Ramka rangi", 'Цвет рамки', 'Frame colour'),
    ask: [
      L3("Strelkali funksiya ramka rangini props'dan olsin", 'Пусть стрелочная функция берёт цвет рамки из props', 'Let the arrow function take the frame colour from props'),
      L3("Endi Card tegiga rangni bering: props nomini yozing", 'Теперь дай цвет тегу Card: напиши имя props', 'Now give the colour to the Card tag: write the prop name')
    ],
    askDone: L3("Har bir ramka o'z rangida", 'Каждая рамка своего цвета', 'Every frame in its own colour'),
    ph: [L3("(props) => …", '(props) => …', '(props) => …'), L3("nom", 'имя', 'name')],
    hints: [
      [
        L3("Bu yerga funksiya kerak: u props'ni olib, rangni qaytaradi.", 'Здесь нужна функция: она берёт props и возвращает цвет.', 'You need a function here: it takes props and returns the colour.'),
        L3("Strelkali funksiya yozing, u props ichidan dollar color qiymatini qaytarsin.", 'Напиши стрелочную функцию, пусть она возвращает значение доллар color из props.', 'Write an arrow function that returns the dollar color value from props.'),
        L3("Pastdagi namunaga qarang va xuddi shunday yozing.", 'Посмотри на образец внизу и напиши так же.', 'Look at the sample below and write the same.')
      ],
      [
        L3("Funksiya props ichida dollar color degan nomni qidiradi. Card tegiga ham shu nomni bering.", 'Функция ищет в props имя доллар color. Дай тегу Card это же имя.', 'The function looks for the name dollar color in props. Give the Card tag the same name.'),
        L3("Nom dollar belgisi bilan boshlanadi.", 'Имя начинается со знака доллара.', 'The name starts with a dollar sign.'),
        L3("Pastdagi namunaga qarang va xuddi shunday yozing.", 'Посмотри на образец внизу и напиши так же.', 'Look at the sample below and write the same.')
      ]
    ],
    no: {
      noDollar: L3("Props nomi dollar belgisi bilan boshlanadi.", 'Имя props начинается со знака доллара.', 'The prop name starts with a dollar sign.'),
      bare: L3("Hechqisi yo'q! Rang props obyektining ichida turibdi.", 'Ничего страшного! Цвет лежит внутри объекта props.', 'No problem! The colour is inside the props object.'),
      noArrow: L3("Unday emas: props faqat strelkali funksiya ichida bor.", 'Не так: props есть только внутри стрелочной функции.', 'Not like that: props exists only inside the arrow function.'),
      style: L3("Hechqisi yo'q! style'ga matn berib bo'lmaydi, sahifa oq bo'lib qoldi. Funksiya kutgan props nomini yozing.", 'Ничего страшного! style нельзя давать текстом, страница стала белой. Напиши имя props, которое ждёт функция.', "No problem! You can't give style as text, the page went white. Write the prop name the function expects."),
      syntax: L3("Hechqisi yo'q! Qizil oyna chiqdi: qavslar va belgilarni tekshiring.", 'Ничего страшного! Вышло красное окно: проверь скобки и знаки.', 'No problem! A red window came up: check the brackets and signs.'),
      other: L3("Unday emas. Ramkalarga qarang: har biri o'z rangida bo'lishi kerak.", 'Не так. Посмотри на рамки: каждая должна быть своего цвета.', 'Not like that. Look at the frames: each should be its own colour.'),
      empty: L3("Oldin maydonga yozing.", 'Сначала напиши в поле.', 'Write in the field first.'),
      cyr: L3("Kodda faqat lotin harflari bo'ladi. Klaviaturani almashtiring.", 'В коде только латинские буквы. Переключи клавиатуру.', 'Code uses only Latin letters. Switch your keyboard.')
    },
    ok: L3("Barakalla! Har bir ramka o'z rangida.", 'Молодец! Каждая рамка своего цвета.', 'Well done! Every frame in its own colour.')
  },
  s8: {
    eyebrow: L3("Buzilgan kartochkalar", 'Сломанные карточки', 'Broken cards'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и исправь', 'Tap the broken line and fix it'),
    askFix: L3("Endi to'g'ri tuzatishni tanlang", 'Теперь выбери верное исправление', 'Now choose the right fix'),
    askDone: L3("Uchala xato tuzatildi", 'Все три ошибки исправлены', 'All three bugs are fixed'),
    hints: [
      L3("Sahifaga va konsolga qarang: nima chiqmayapti yoki nima haqida yozuv bor?", 'Посмотри на страницу и консоль: чего нет или о чём надпись?', "Look at the page and the console: what's missing, or what is the message about?"),
      L3("Konsoldagi yozuv qaysi teg yoki qaysi qatorni aytyapti? O'sha qatorni bosing.", 'О каком теге или строке говорит надпись в консоли? Нажми эту строку.', 'Which tag or line does the console message mention? Tap that line.')
    ],
    last: [
      L3("HeroCard tegida key yo'q. key map qaytargan tegning o'ziga yoziladi.", 'У тега HeroCard нет key. key пишется на самом теге, который вернул map.', "The HeroCard tag has no key. The key goes on the tag map returned."),
      L3("name'ga butun obyekt berilgan. Undan faqat ismni nuqta bilan oling.", 'В name отдан весь объект. Возьми из него только имя через точку.', 'The whole object was passed to name. Take only the name from it with a dot.'),
      L3("props bu yerda funksiyasiz turibdi. Uni strelkali funksiya ichiga oling.", 'props стоит здесь без функции. Возьми его внутрь стрелочной функции.', 'props is sitting here without a function. Put it inside an arrow function.')
    ],
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      fix: L3("Bu tuzatish ishlamadi. Sahifa va konsolga qarang, boshqasini tanlang.", 'Это исправление не сработало. Посмотри на страницу и консоль и выбери другое.', 'That fix did not work. Look at the page and the console and choose another.')
    },
    ok: L3("Barakalla! Kartochkalar to'g'ri.", 'Молодец! Карточки в порядке.', 'Well done! The cards are right.')
  },
  s9: {
    eyebrow: L3("Mening do'konim", 'Моя лавка', 'My shop'),
    say: [
      L3("Endi o'z do'koningizni yasang! Massivga uchta narsa yozing: id, nom, narx va rang. map bilan ItemCard chiqaring, ramka rangi ma'lumotdan kelsin.", 'Теперь сделай свою лавку! Напиши в массив три вещи: id, имя, цену и цвет. Выведи их через map как ItemCard, цвет рамки — из данных.', 'Now build your own shop! Write three things into the array: id, name, price and colour. Show them with map as ItemCard, with the frame colour from the data.')
    ],
    ask: L3("Massivni, map qatorini va ramka rangini yozing", 'Напиши массив, строку map и цвет рамки', 'Write the array, the map line and the frame colour'),
    askDone: L3("Do'koningiz tayyor", 'Твоя лавка готова', 'Your shop is ready'),
    ph: [L3("id: 1, name: \"…\", price: …, color: \"…\"", 'id: 1, name: "…", price: …, color: "…"', 'id: 1, name: "…", price: …, color: "…"'), L3("item.?", 'item.?', 'item.?')],
    hints: [
      L3("Har bir qatorga bitta narsa: id, name, price va color, vergul bilan. Matnni qo'shtirnoqqa oling.", 'В каждую строку одну вещь: id, name, price и color через запятую. Текст бери в кавычки.', 'One thing per line: id, name, price and color, separated by commas. Put text in quotes.'),
      L3("id har bir narsada har xil bo'lsin, rangni ingliz tilida yozing: red, gold, green. Oxirgi maydonga key uchun item'ning id qiymatini yozing.", 'Пусть id у каждой вещи будет разным, цвет пиши по-английски: red, gold, green. В последнее поле напиши для key id из item.', 'Make the id different for each thing, write the colour in English: red, gold, green. In the last field write the id from item for the key.'),
      L3("Pastdagi namunaga qarang va o'z narsalaringizni yozing.", 'Посмотри на образец внизу и напиши свои вещи.', 'Look at the sample below and write your own things.')
    ],
    checks: [
      L3("3 ta kartochka", '3 карточки', '3 cards'),
      L3("Narx va rang bor", 'Есть цена и цвет', 'Price and colour'),
      L3("key joyida", 'key на месте', 'key in place'),
      L3("Konsol toza", 'Консоль чистая', 'Console clean')
    ],
    no: {
      noKey: L3("Konsolda key haqida yozuv bor.", 'В консоли надпись про key.', "There's a message about key in the console."),
      sameData: L3("Hechqisi yo'q! Hamma kartochka bir xil. Props'ni har bir obyektdan oling.", 'Ничего страшного! Все карточки одинаковые. Бери props из каждого объекта.', 'No problem! All the cards are the same. Take the props from each object.'),
      dupKey: L3("key takrorlandi. Har bir narsaning id qiymati har xil bo'lsin.", 'key повторился. Пусть id у каждой вещи будет разным.', 'The key repeated. Let every thing have a different id.'),
      noPrice: L3("Bir kartochkada narx yo'q. Har bir narsaga price yozing.", 'На одной карточке нет цены. Напиши price каждой вещи.', 'One card has no price. Write a price for every thing.'),
      noColor: L3("Bir ramkada rang yo'q. Har bir narsaga color yozing.", 'У одной рамки нет цвета. Напиши color каждой вещи.', 'One frame has no colour. Write a color for every thing.'),
      badColor: L3("Hechqisi yo'q! Brauzer bu rangni tanimadi. Rangni ingliz tilida yozing: red, gold, green.", 'Ничего страшного! Браузер не узнал этот цвет. Напиши цвет по-английски: red, gold, green.', "No problem! The browser didn't recognise this colour. Write the colour in English: red, gold, green."),
      hidden: L3("To'rtinchi narsa qo'shilganda key takrorlandi. key uchun id qiymatini oling.", 'Когда добавилась четвёртая вещь, key повторился. Возьми для key значение id.', 'When a fourth thing was added, the key repeated. Use the id value for the key.'),
      keyBare: L3("Bunday quti yo'q: id item obyektining ichida turibdi.", 'Такой коробки нет: id лежит внутри объекта item.', "There's no such box: id is inside the item object."),
      noQuotes: L3("Hechqisi yo'q! So'zlarni qo'shtirnoq ichiga oling, aks holda JavaScript ularni quti deb o'ylaydi.", 'Ничего страшного! Возьми слова в кавычки, иначе JavaScript решит, что это коробки.', 'No problem! Put the words in quotes, otherwise JavaScript thinks they are boxes.'),
      syntax: L3("Hechqisi yo'q! Qizil oyna chiqdi: vergul, ikki nuqta va qo'shtirnoqlarni tekshiring.", 'Ничего страшного! Вышло красное окно: проверь запятые, двоеточия и кавычки.', 'No problem! A red window came up: check the commas, colons and quotes.'),
      crash: L3("Sahifa oq bo'lib qoldi. Konsoldagi qizil yozuvga qarang.", 'Страница стала белой. Посмотри на красную надпись в консоли.', 'The page went white. Look at the red line in the console.'),
      other: L3("Unday emas. Topshiriqni yana bir o'qing va sahifaga qarang.", 'Не так. Прочитай задание ещё раз и посмотри на страницу.', 'Not like that. Read the task again and look at the page.'),
      empty: L3("Hamma maydonga yozing.", 'Напиши во все поля.', 'Write in all the fields.'),
      cyr: L3("Kodda faqat lotin harflari bo'ladi. Klaviaturani almashtiring.", 'В коде только латинские буквы. Переключи клавиатуру.', 'Code uses only Latin letters. Switch your keyboard.')
    },
    ok: L3("Ajoyib! Massivga to'rtinchi narsa qo'shilsa ham, do'kon o'zi o'sadi.", 'Отлично! Даже если в массив добавить четвёртую вещь, лавка вырастет сама.', 'Great! Even if a fourth thing is added to the array, the shop grows by itself.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, key qayerda tursa ham farqi yo'q degandim? Adashibman! key map qaytargan tegga yoziladi: HeroCard tegining o'ziga.", 'Помнишь, я говорил, что неважно, где стоит key? Я ошибся! key пишется на тег, который вернул map: на сам тег HeroCard.', "Remember how I said it doesn't matter where the key is? I was wrong! The key goes on the tag map returned: on the HeroCard tag itself."),
      L3("Kartochkalar obyektlar massividan yasaladi: props nuqta bilan olinadi. Styled stili ham props'ga qarab o'zgara oladi.", 'Карточки строятся из массива объектов: props берутся через точку. И стиль styled тоже может меняться по props.', 'Cards are built from an array of objects: props are taken with a dot. And a styled style can change with props too.'),
      L3("Qahramon qidirish uchun maydon kerak. Unga yozilgan matnni React qanday biladi? Keyingi darsda input va useState!", 'Для поиска героя нужно поле. Как React узнает, что в нём написано? На следующем уроке — input и useState!', 'To search for a hero you need a field. How does React know what is typed in it? Next lesson: input and useState!')
    ],
    ask: L3("Kartochkalarni ma'lumotdan yasashni o'rgandingiz", 'Теперь ты умеешь строить карточки из данных', 'You learned to build cards from data'),
    roles: {
      obj: L3("obyektlar massivi", 'массив объектов', 'array of objects'),
      props: L3("hero.name → props", 'hero.name → props', 'hero.name → props'),
      key: L3("key map'da", 'key в map', 'key in map'),
      sc: L3("${(props) => …}", '${(props) => …}', '${(props) => …}')
    }
  }
};
