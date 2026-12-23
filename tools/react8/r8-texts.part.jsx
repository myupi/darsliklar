// Тексты Урока 8 курса React «Props и повторное использование». Узбекский — дословно из docs/resheniya-react/urok-08.md (раздел 3),
// русский и английский — тем же смыслом. Сверх решения (печатное и подсказки): eyebrow, askWait, askDone, askTwin, askFix, ask S2,
// S5, S6, подписи вариантов S4, s3.no.empty / cyr / comma / whole / noName / braces / wrongKey / byHand / other / other2,
// s7.no.empty / cyr / braces / noPanel / noNews / same / other / other2, s8.no.fix, s9.no.empty / cyr / noBox / noTitle /
// byHand / other, подсказки S3, S7, S8, S9, поля и чек-лист S9, подписи итога.
const C = {
  s1: {
    eyebrow: L3("Uzun props", 'Длинные props', 'Long props'),
    say: [
      L3("Kartochkada props nuqta degan so'z besh marta takrorlanyapti. Biroz uzun-a? Buni keyin qisqartiramiz.",
        'В карточке слова props точка повторяются пять раз. Длинновато, да? Это мы потом сократим.',
        'In the card the words props dot repeat five times. A bit long, right? We will shorten it later.'),
      L3("Yangiliklar uchun Panel degan ramka yasadim. Ichiga yangilik yozdim. Qani, «Saqlash»ni bosib ko'ring.",
        'Для новостей я сделал рамку Panel. Внутрь написал новость. Ну-ка, нажми «Сохранить».',
        'I made a frame called Panel for news. I wrote a news item inside it. Go on, press «Save».'),
      L3("Ramka chiqdi, ichi esa bo'm-bo'sh! Menimcha, o'z komponentimiz teglari o'rtasiga yozilgan narsa yo'qoladi. Siz nima deysiz? Tekshiramiz.",
        'Рамка появилась, а внутри пусто! По-моему, всё, что написано между тегами своего компонента, пропадает. А ты как думаешь? Проверим.',
        "The frame appeared, but it's empty inside! I think anything written between the tags of our own component disappears. What do you think? Let's check.")
    ],
    askWait: L3("Kuzating: Kodi kod yozyapti", 'Смотри: Коди пишет код', 'Watch: Kodi is writing code'),
    ask: L3("«Saqlash»ni bosing", 'Нажми «Сохранить»', 'Press «Save»'),
    askDone: L3("Topishmoq: komponent teglari o'rtasiga yozilgan narsa yo'qoladimi?", 'Загадка: пропадает ли то, что написано между тегами компонента?', 'Riddle: does what you write between the component tags disappear?')
  },
  s2: {
    eyebrow: L3("Qisqa yo'l", 'Короткая запись', 'The short way'),
    say: [
      L3("Oldin qisqa yo'l. Funksiya qavsi ichiga jingalak qavs qo'yamiz va kerakli nomlarni yozamiz: name, power. Bu props ichidan shu nomlar olinadi degani.",
        'Сначала короткая запись. В скобки функции ставим фигурные скобки и пишем нужные имена: name, power. Это значит, что эти имена достаются из props.',
        'First, the short way. Inside the function brackets we put curly braces and write the names we need: name, power. It means these names are taken out of props.'),
      L3("Endi JSX'da shunchaki name va power deb yozamiz. Kartochkalar xuddi oldingidek, kod esa ancha qisqa.",
        'Теперь в JSX пишем просто name и power. Карточки такие же, как раньше, а код намного короче.',
        'Now in JSX we simply write name and power. The cards are the same as before, and the code is much shorter.')
    ],
    ask: L3("Kuzating: nomlar props ichidan olinadi", 'Смотри: имена достаются из props', 'Watch: the names are taken out of props'),
    askDone: L3("Jingalak qavs props ichidan nomlarni oladi", 'Фигурные скобки достают имена из props', 'Curly braces take the names out of props'),
    help: [
      L3("Funksiya qavsidagi jingalak qavslarga va JSX'dagi qisqa nomlarga qarang.", 'Посмотри на фигурные скобки в скобках функции и на короткие имена в JSX.', 'Look at the curly braces in the function brackets and at the short names in JSX.'),
      L3("Jingalak qavs props obyektidan kerakli qiymatlarni nomi bilan oladi.", 'Фигурные скобки достают из объекта props нужные значения по имени.', 'Curly braces take the values you need out of the props object by name.'),
      L3("Ryukzakdan kerakli narsalarni oldindan olib, stolga qo'ygandek.", 'Как будто заранее достаёшь нужные вещи из рюкзака и кладёшь на стол.', 'Like taking the things you need out of your backpack in advance and putting them on the desk.')
    ]
  },
  s3: {
    eyebrow: L3("Jingalak qavs bilan", 'Фигурными скобками', 'With curly braces'),
    ask: [
      L3("Funksiya qavsiga props ichidan ism va kuchni oling", 'В скобках функции достань из props имя и силу', 'In the function brackets, take the name and the power out of props'),
      L3("Endi kuchni sahifaga chiqaring", 'Теперь выведи силу на страницу', 'Now show the power on the page')
    ],
    askDone: L3("Kod qisqa, kartochkalar joyida", 'Код короткий, карточки на месте', 'The code is short, the cards are in place'),
    no: {
      empty: L3("Oldin maydonga yozing, keyin «Tekshirish»ni bosing.", 'Сначала напиши в поле, потом нажми «Проверить».', 'First type in the field, then press «Check».'),
      cyr: L3("Kodda faqat lotin harflari ishlatiladi. Klaviaturani inglizchaga almashtiring.", 'В коде только латинские буквы. Переключи клавиатуру на английский.', 'Code uses only Latin letters. Switch the keyboard to English.'),
      noBraces: L3("Jingalak qavs yo'q, shuning uchun name ichiga butun props tushib qoldi. Nomlarni jingalak qavs ichiga oling.", 'Фигурных скобок нет, поэтому в name попал весь props. Возьми имена в фигурные скобки.', 'There are no curly braces, so the whole props went into name. Put the names inside curly braces.'),
      oneOnly: L3("Hechqisi yo'q! Kuch hali olinmadi. Vergul bilan ikkinchi nomni ham yozing.", 'Ничего страшного! Силу ещё не достали. Через запятую напиши и второе имя.', 'No problem! The power has not been taken yet. Write the second name too, after a comma.'),
      noName: L3("Hechqisi yo'q! Ism hali olinmadi. Vergul bilan name nomini ham yozing.", 'Ничего страшного! Имя ещё не достали. Через запятую напиши и name.', 'No problem! The name has not been taken yet. Write name too, after a comma.'),
      comma: L3("Hechqisi yo'q! Nomlar o'rtasida vergul bo'lishi kerak: name, keyin vergul, keyin power.", 'Ничего страшного! Между именами нужна запятая: name, потом запятая, потом power.', 'No problem! There must be a comma between the names: name, then a comma, then power.'),
      whole: L3("Butun props olindi, ichidagi nomlar esa olinmadi. Jingalak qavs ichida name va power deb yozing.", 'Взят весь props, а имена из него не достали. Напиши в фигурных скобках name и power.', 'The whole props was taken, but the names inside were not. Write name and power inside curly braces.'),
      propsDot: L3("Unday emas: endi props degan quti yo'q. Nomning o'zini yozing.", 'Не так: теперь коробки props нет. Напиши само имя.', 'Not like that: there is no box called props now. Write the name itself.'),
      otherName: L3("Tegda name va power deb berilgan. Aynan shu nomlar bilan oling.", 'В теге даны name и power. Достань именно эти имена.', 'The tag gives name and power. Take exactly these names.'),
      braces: L3("Unday emas: jingalak qavs allaqachon turibdi. Ichiga faqat nomni yozing.", 'Не так: фигурные скобки уже стоят. Внутри напиши только имя.', 'Not like that: the curly braces are already there. Write only the name inside.'),
      wrongKey: L3("Bu ism, kuch emas. Kuchning nomini yozing.", 'Это имя, а не сила. Напиши имя силы.', 'This is the name, not the power. Write the name of the power.'),
      byHand: L3("Kuch qo'lda yozildi, endi hamma kartochkada bir xil. Nomni yozing, qiymat props'dan keladi.", 'Сила написана вручную, теперь на всех карточках одинаково. Напиши имя, значение придёт из props.', 'The power is typed by hand, now it is the same on every card. Write the name, the value will come from props.'),
      other: L3("Unday emas: jingalak qavs ichida tegdagi nomlarni vergul bilan yozing.", 'Не так: в фигурных скобках напиши имена из тега через запятую.', 'Not like that: inside the curly braces write the names from the tag with a comma.'),
      other2: L3("Unday emas: qavs ichida kuchning nomi bo'lishi kerak.", 'Не так: в скобках должно быть имя силы.', 'Not like that: the name of the power must be inside the braces.')
    },
    ok: L3("Barakalla! Kod qisqardi, kartochkalar joyida.", 'Молодец! Код стал короче, карточки на месте.', 'Well done! The code got shorter, the cards are in place.'),
    hints: [
      [
        L3("Tegda qaysi nomlar berilgan? App'dagi atributlarga qarang.", 'Какие имена даны в теге? Посмотри на атрибуты в App.', 'Which names does the tag give? Look at the attributes in App.'),
        L3("Jingalak qavs ichida ikkita nom kerak, o'rtasida vergul.", 'В фигурных скобках нужны два имени, между ними запятая.', 'Inside the curly braces you need two names with a comma between them.'),
        L3("Jingalak qavs, name, vergul, power, jingalak qavs yopiladi. Pastdagi namunaga qarang.", 'Фигурная скобка, name, запятая, power, фигурная скобка закрывается. Посмотри на образец ниже.', 'Curly brace, name, comma, power, closing curly brace. Look at the example below.')
      ],
      [
        L3("Funksiya qavsida qaysi nomlar olingan? Birinchi qatorga qarang.", 'Какие имена достали в скобках функции? Посмотри на первую строку.', 'Which names were taken in the function brackets? Look at the first line.'),
        L3("Endi props nuqta kerak emas, nomning o'zi yetadi.", 'Теперь props точка не нужно, хватит самого имени.', 'Now you do not need props dot, the name itself is enough.'),
        L3("power. Pastdagi namunaga qarang.", 'power. Посмотри на образец ниже.', 'power. Look at the example below.')
      ]
    ]
  },
  s4: {
    eyebrow: L3("Oldindan ayting", 'Угадай заранее', 'Predict it'),
    ask: L3("Nima chiqadi? Variantni tanlang", 'Что получится? Выбери вариант', 'What will appear? Choose an option'),
    askTwin: L3("Yana bitta xuddi shunday: nima chiqadi?", 'Ещё один такой же: что получится?', 'One more like that: what will appear?'),
    askDone: L3("Qaysi nom olinsa, faqat o'sha ishlaydi", 'Работает только то имя, которое достали', 'Only the name you take works'),
    right: L3("To'ppa-to'g'ri! Qaysi nom olinsa, faqat o'sha ishlaydi.", 'В точку! Работает только то имя, которое достали.', 'Spot on! Only the name you take works.'),
    no: L3("Jingalak qavs ichida qaysi nomlar turibdi, shunga qarang.", 'Посмотри, какие имена стоят в фигурных скобках.', 'Look at which names are inside the curly braces.'),
    white: L3("Sahifa oppoq, konsolda xato", 'Страница белая, в консоли ошибка', 'White page, error in the console'),
    empty: L3("bo'sh", 'пусто', 'empty')
  },
  s5: {
    eyebrow: L3("Bitta tugma, ko'p ish", 'Одна кнопка, много дел', 'One button, many jobs'),
    say: [
      L3("Props komponentni moslashuvchan qiladi. Do'kon uchun bitta ShopButton tugmasini yasadim. Matni va narxi props'dan keladi.",
        'Props делают компонент гибким. Для лавки я сделал одну кнопку ShopButton. Текст и цена приходят из props.',
        'Props make a component flexible. For the shop I made one ShopButton button. Its text and price come from props.'),
      L3("Yana bitta props qo'shaman: kind. Uni className atributiga beraman. Sotib olish yashil, sotish esa qizil. Bitta komponent, uch xil tugma!",
        'Добавлю ещё один prop: kind. Отдам его атрибуту className. Купить — зелёная, продать — красная. Один компонент, три разные кнопки!',
        'I will add one more prop: kind. I will give it to the className attribute. Buying is green, selling is red. One component, three different buttons!')
    ],
    ask: L3("Kuzating: bitta komponent, har xil props", 'Смотри: один компонент, разные props', 'Watch: one component, different props'),
    askDone: L3("Komponent bitta, farqni props beradi", 'Компонент один, разницу дают props', 'One component, props make the difference'),
    help: [
      L3("Uchta tugmaga va har biridagi props'ga qarang.", 'Посмотри на три кнопки и на props у каждой.', 'Look at the three buttons and at the props of each one.'),
      L3("Komponent bir marta yoziladi, farqni props beradi.", 'Компонент пишется один раз, разницу дают props.', 'The component is written once, props make the difference.'),
      L3("Bitta qolipdan har xil rangli pechenye pishirgandek.", 'Как будто печёшь печенье разных цветов в одной форме.', 'Like baking cookies of different colours in one mould.')
    ]
  },
  s6: {
    eyebrow: L3("children", 'children', 'children'),
    say: [
      L3("Endi topishmoq! Komponent teglari o'rtasiga yozilgan narsa ham props bo'lib keladi. Uning maxsus nomi bor: children.",
        'Теперь загадка! То, что написано между тегами компонента, тоже приходит как prop. У него особое имя: children.',
        'Now the riddle! What you write between the component tags also comes as a prop. It has a special name: children.'),
      L3("Panel funksiyasida children'ni olib, uni ramka ichiga qo'yamiz. Mana, yangilik chiqdi! Demak, hech narsa yo'qolmagan, komponent uni ko'rsatmagan, xolos.",
        'В функции Panel достаём children и ставим его внутрь рамки. Вот, новость появилась! Значит, ничего не пропадало, компонент её просто не показывал.',
        'In the Panel function we take children and put it inside the frame. Look, the news appeared! So nothing disappeared, the component just did not show it.')
    ],
    ask: L3("Kuzating: teglar o'rtasidagi narsa qayerga boradi", 'Смотри: куда попадает то, что между тегами', 'Watch: where what is between the tags goes'),
    askDone: L3("children bu teglar o'rtasidagi hamma narsa", 'children — это всё, что между тегами', 'children is everything between the tags'),
    help: [
      L3("Panel teglari o'rtasidagi matnga va ramka ichidagi children so'ziga qarang.", 'Посмотри на текст между тегами Panel и на слово children внутри рамки.', 'Look at the text between the Panel tags and at the word children inside the frame.'),
      L3("children bu komponent teglari o'rtasidagi hamma narsa degani.", 'children — это всё, что между тегами компонента.', 'children means everything between the component tags.'),
      L3("Sovg'a qutisiga o'xshaydi: qutini siz yasaysiz, ichiga har safar boshqa sovg'a solinadi.", 'Как подарочная коробка: коробку делаешь ты, а внутрь каждый раз кладут другой подарок.', 'Like a gift box: you make the box, and a different gift goes inside every time.')
    ]
  },
  s7: {
    eyebrow: L3("Ramka ichi", 'Внутри рамки', 'Inside the frame'),
    ask: [
      L3("Panel ramkasi ichiga teglar o'rtasidagi narsani chiqaring", 'Выведи внутри рамки Panel то, что между тегами', 'Show what is between the tags inside the Panel frame'),
      L3("Endi App ichida Panel teglari o'rtasiga o'z yangiligingizni yozing", 'Теперь в App напиши свою новость между тегами Panel', 'Now in App write your own news between the Panel tags')
    ],
    askDone: L3("Ramka bitta, ichi har safar boshqa", 'Рамка одна, внутри каждый раз другое', 'One frame, something different inside every time'),
    ph: L3("<Panel>…</Panel>", '<Panel>…</Panel>', '<Panel>…</Panel>'),
    no: {
      empty: L3("Oldin maydonga yozing, keyin «Tekshirish»ni bosing.", 'Сначала напиши в поле, потом нажми «Проверить».', 'First type in the field, then press «Check».'),
      cyr: L3("Kodda faqat lotin harflari ishlatiladi. Klaviaturani inglizchaga almashtiring.", 'В коде только латинские буквы. Переключи клавиатуру на английский.', 'Code uses only Latin letters. Switch the keyboard to English.'),
      props: L3("props degan quti bu yerda yo'q. Funksiya qavsida olingan nomni yozing.", 'Коробки props здесь нет. Напиши имя, которое достали в скобках функции.', 'There is no box called props here. Write the name that was taken in the function brackets.'),
      caseKey: L3("Hechqisi yo'q! Bu maxsus nom aynan children, hammasi kichik harflar bilan.", 'Ничего страшного! Это особое имя — именно children, всё маленькими буквами.', 'No problem! This special name is exactly children, all in small letters.'),
      byHand: L3("Unday emas: yangilik ramkaning o'zida yozildi. Endi hamma Panel bir xil bo'lib qoladi.", 'Не так: новость написана в самой рамке. Теперь все Panel будут одинаковыми.', 'Not like that: the news is written in the frame itself. Now every Panel will be the same.'),
      braces: L3("Unday emas: jingalak qavs allaqachon turibdi. Ichiga faqat nomni yozing.", 'Не так: фигурные скобки уже стоят. Внутри напиши только имя.', 'Not like that: the curly braces are already there. Write only the name inside.'),
      attr: L3("Matn atributga yozildi. U teglar o'rtasida turishi kerak.", 'Текст записан в атрибут. Он должен стоять между тегами.', 'The text went into an attribute. It must stand between the tags.'),
      selfClose: L3("Hechqisi yo'q! Teg o'zi yopilib qolgan, ichiga joy yo'q. Ochuvchi va yopuvchi tegni yozing.", 'Ничего страшного! Тег закрылся сам, внутри нет места. Напиши открывающий и закрывающий теги.', 'No problem! The tag closes itself, there is no room inside. Write an opening and a closing tag.'),
      noPanel: L3("Yangilik Panel teglari o'rtasida bo'lishi kerak. Qatorni ochuvchi Panel tegidan boshlang.", 'Новость должна быть между тегами Panel. Начни строку с открывающего тега Panel.', 'The news must be between the Panel tags. Start the line with an opening Panel tag.'),
      noNews: L3("Hechqisi yo'q! Teglar o'rtasi bo'sh qoldi. U yerga o'z yangiligingizni yozing.", 'Ничего страшного! Между тегами пусто. Напиши туда свою новость.', 'No problem! The space between the tags is empty. Write your own news there.'),
      same: L3("Bu Kodi yozgan yangilik. O'zingiznikini yozing.", 'Это новость, которую написал Коди. Напиши свою.', 'This is the news Kodi wrote. Write your own.'),
      other: L3("Unday emas: Vite xato ko'rsatdi. Ochuvchi va yopuvchi Panel teglarini tekshiring.", 'Не так: Vite показал ошибку. Проверь открывающий и закрывающий теги Panel.', 'Not like that: Vite showed an error. Check the opening and closing Panel tags.'),
      other2: L3("Unday emas: qavs ichida funksiya qavsida olingan nom bo'lishi kerak.", 'Не так: в скобках должно быть имя, которое достали в скобках функции.', 'Not like that: inside the braces there must be the name taken in the function brackets.')
    },
    ok: L3("Barakalla! Ramka bir xil, ichi har safar boshqa.", 'Молодец! Рамка одна и та же, а внутри каждый раз другое.', 'Well done! The frame is the same, and the inside is different every time.'),
    hints: [
      [
        L3("Funksiya qavsida qaysi nom olingan? Birinchi qatorga qarang.", 'Какое имя достали в скобках функции? Посмотри на первую строку.', 'Which name was taken in the function brackets? Look at the first line.'),
        L3("Teglar o'rtasidagi narsaning maxsus nomi bor.", 'У того, что между тегами, есть особое имя.', 'What is between the tags has a special name.'),
        L3("children. Pastdagi namunaga qarang.", 'children. Посмотри на образец ниже.', 'children. Look at the example below.')
      ],
      [
        L3("Yuqoridagi Panel'ga qarang: yangilik qayerda turibdi?", 'Посмотри на Panel выше: где стоит новость?', 'Look at the Panel above: where does the news stand?'),
        L3("Ochuvchi Panel tegi, yangilik matni, keyin yopuvchi Panel tegi.", 'Открывающий тег Panel, текст новости, потом закрывающий тег Panel.', 'An opening Panel tag, the news text, then a closing Panel tag.'),
        L3("Pastdagi namunaga qarang va o'z matningizni yozing.", 'Посмотри на образец ниже и напиши свой текст.', 'Look at the example below and write your own text.')
      ]
    ]
  },
  s8: {
    eyebrow: L3("Topib tuzating", 'Найди и почини', 'Find and fix'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и почини её', 'Press the broken line and fix it'),
    askFix: L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Choose the right fix'),
    askDone: L3("Uchta buzuqlik tuzatildi", 'Все три поломки исправлены', 'All three bugs are fixed'),
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      fix: L3("Bu variant ham ishlamadi. Sahifaga qarang, boshqasini tanlang.", 'Этот вариант тоже не сработал. Посмотри на страницу и выбери другой.', 'This option did not work either. Look at the page and choose another one.')
    },
    ok: L3("Barakalla! Bu ham ishladi.", 'Молодец! И это заработало.', 'Well done! This works too.'),
    hints: [
      L3("Sahifaga va konsolga qarang: nima chiqmadi?", 'Посмотри на страницу и консоль: что не появилось?', 'Look at the page and the console: what did not appear?'),
      L3("Funksiya qavsini, teglarni va props nuqtani tekshiring.", 'Проверь скобки функции, теги и props точка.', 'Check the function brackets, the tags and props dot.')
    ],
    last: [
      L3("Funksiya qavsida jingalak qavs yo'q. Birinchi qatorni bosing.", 'В скобках функции нет фигурных скобок. Нажми первую строку.', 'There are no curly braces in the function brackets. Press the first line.'),
      L3("Yangilik Panel teglaridan tashqarida turibdi. App'dagi shu qatorni bosing.", 'Новость стоит за пределами тегов Panel. Нажми эту строку в App.', 'The news stands outside the Panel tags. Press that line in App.'),
      L3("Tugmada props nuqta qolib ketgan. button qatorini bosing.", 'В кнопке осталось props точка. Нажми строку button.', 'props dot was left in the button. Press the button line.')
    ]
  },
  s9: {
    eyebrow: L3("O'z ramkangiz", 'Своя рамка', 'Your own frame'),
    say: [
      L3("Endi o'z ramkangizni yasang! Box komponentiga sarlavha va ichidagi narsani chiqaring, keyin uni ikki marta, har xil ichi bilan qo'ying.",
        'Теперь сделай свою рамку! Выведи в компоненте Box заголовок и то, что внутри, потом поставь его два раза с разным содержимым.',
        'Now make your own frame! Show the heading and what is inside in the Box component, then use it twice with different content.')
    ],
    ask: L3("Box ichiga title va children'ni chiqaring, App ichiga ikkita Box qo'ying", 'Выведи в Box title и children, поставь в App два Box', 'Show title and children in Box, put two Box tags in App'),
    askDone: L3("Bitta Box, ikki xil ichki dunyo", 'Один Box, два разных внутренних мира', 'One Box, two different inner worlds'),
    phRead: L3("nom", 'имя', 'name'),
    phBox: L3('<Box title="…">…</Box>', '<Box title="…">…</Box>', '<Box title="…">…</Box>'),
    checks: [
      L3("Ikki sarlavha har xil", 'Два заголовка разные', 'Two different headings'),
      L3("Ichi har xil", 'Внутри разное', 'Different content inside'),
      L3("children o'qiladi", 'children читается', 'children is read'),
      L3("props nuqtasiz", 'Без props точка', 'Without props dot')
    ],
    no: {
      empty: L3("Hamma maydonlarni to'ldiring, keyin «Saqlash»ni bosing.", 'Заполни все поля, потом нажми «Сохранить».', 'Fill in all the fields, then press «Save».'),
      cyr: L3("Kodda faqat lotin harflari ishlatiladi. Klaviaturani inglizchaga almashtiring.", 'В коде только латинские буквы. Переключи клавиатуру на английский.', 'Code uses only Latin letters. Switch the keyboard to English.'),
      same: L3("Ikkala Box'da sarlavha yoki ichi takrorlandi. Har biriga o'z sarlavhasi va o'z matnini yozing.", 'У двух Box повторяется заголовок или то, что внутри. Дай каждому свой заголовок и свой текст.', 'The two Box tags repeat the title or the inside. Give each its own title and its own text.'),
      noChildren: L3("Hechqisi yo'q! Ramka ichi bo'sh. children'ni chiqarishni unutmang.", 'Ничего страшного! Внутри рамки пусто. Не забудь вывести children.', 'No problem! The frame is empty inside. Do not forget to show children.'),
      noBox: L3("App'dagi qator Box tegi bilan boshlansin.", 'Пусть строка в App начинается с тега Box.', 'The line in App should start with a Box tag.'),
      noTitle: L3("Hechqisi yo'q! Sarlavha bo'sh qoldi. Sarlavhaga title'ni chiqaring.", 'Ничего страшного! Заголовок пустой. Выведи в заголовок title.', 'No problem! The heading is empty. Show title in the heading.'),
      byHand: L3("Box ichida matn qo'lda yozildi. Sarlavha va ichini props'dan oling.", 'Текст написан в Box вручную. Возьми заголовок и содержимое из props.', 'The text is typed by hand in Box. Take the heading and the content from props.'),
      other: L3("Unday emas: Vite xato ko'rsatdi. Teglar va qavslarni tekshiring.", 'Не так: Vite показал ошибку. Проверь теги и скобки.', 'Not like that: Vite showed an error. Check the tags and the brackets.')
    },
    ok: L3("Ajoyib! Bitta Box, ikki xil ichki dunyo.", 'Отлично! Один Box, два разных внутренних мира.', 'Great! One Box, two different inner worlds.'),
    hints: [
      L3("Box funksiyasi qavsida qaysi nomlar olingan? Ularni sarlavhaga va ramka ichiga chiqaring.", 'Какие имена достали в скобках функции Box? Выведи их в заголовок и внутрь рамки.', 'Which names were taken in the Box function brackets? Show them in the heading and inside the frame.'),
      L3("App'da ochuvchi Box tegi title bilan, o'rtada matn, keyin yopuvchi Box tegi.", 'В App открывающий тег Box с title, в середине текст, потом закрывающий тег Box.', 'In App: an opening Box tag with title, text in the middle, then a closing Box tag.'),
      L3("Pastdagi namunaga qarang va o'z matnlaringizni yozing.", 'Посмотри на образец ниже и напиши свои тексты.', 'Look at the example below and write your own texts.')
    ]
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, komponent ichiga yozilgan narsa yo'qoladi degandim? Adashibman! U children bo'lib keladi, faqat uni ko'rsatish kerak.",
        'Помнишь, я говорил, что написанное внутри компонента пропадает? Я ошибся! Оно приходит как children, его нужно только показать.',
        'Remember I said that what you write inside a component disappears? I was wrong! It comes as children, you only need to show it.'),
      L3("Props'ni jingalak qavs bilan qisqa olamiz. Bitta komponentga har xil props berib, ko'p joyda ishlatamiz.",
        'Props достаём коротко, фигурными скобками. Даём одному компоненту разные props и используем его во многих местах.',
        'We take props the short way, with curly braces. We give one component different props and use it in many places.'),
      L3("Kartochkalarga chiroyli ikonkalar qo'shsak-chi? Ularni boshqa dasturchilar allaqachon chizib qo'yishgan. Keyingi darsda npm orqali olib kelamiz!",
        'А что если добавить на карточки красивые иконки? Их уже нарисовали другие программисты. На следующем уроке принесём их через npm!',
        'What if we add pretty icons to the cards? Other programmers have already drawn them. In the next lesson we will bring them in with npm!')
    ],
    roles: {
      short: L3("{ name }", '{ name }', '{ name }'),
      many: L3("bir komponent, ko'p ish", 'один компонент, много дел', 'one component, many jobs'),
      kids: L3("children", 'children', 'children')
    },
    ask: L3("Props qisqa olinadi, children ko'rsatiladi", 'Props достаются коротко, children показывается', 'Props are taken the short way, children is shown')
  }
};
