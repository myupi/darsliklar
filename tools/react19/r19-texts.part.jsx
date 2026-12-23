// ТЕКСТЫ УРОКА 19 «Данные от ребёнка к родителю». Узбекский — дословно из решения (docs/resheniya-react/urok-19.md,
// раздел 3, с правкой Р1 редактора), русский и английский — тем же смыслом. Сверх решения (печатное и подсказки): eyebrow,
// ask показов, askDone, s3.ph / hints / no (quoted, noCall, syntax, other, empty, cyr), s4.askTwin / askDone / opts,
// s7.ph / hints / no (target, same, whole, syntax, other, empty, cyr), s8.askFix / askDone / hints / last / no.fix,
// s9.askDone / ph / hints / checks / no (called, parentName, noFn, dead, byHand, syntax, other, empty, cyr), e1.ask / roles.
// Полоса под окном Chrome — UI.wallets, UI.flow*; окно зависшей вкладки — по-английски, как в Chrome.
Object.assign(UI, {
  wallets: L3("Holatlar", 'Состояния', 'States'),
  flowClick: L3("{c}: bosildi", '{c}: нажатие', '{c}: click'),
  flowSet: L3("{o}: {a} → {b}", '{o}: {a} → {b}', '{o}: {a} → {b}'),
  flowRedraw: L3("qayta chizildi: {l}", 'перерисованы: {l}', 're-rendered: {l}'),
  flowNone: L3("holat o'zgarmadi", 'состояние не изменилось', 'state did not change'),
  hangT: L3("Page Unresponsive", 'Page Unresponsive', 'Page Unresponsive'),
  hangD: L3("You can wait for it to become responsive or exit the page.", 'You can wait for it to become responsive or exit the page.', 'You can wait for it to become responsive or exit the page.'),
  hangA: L3("Exit page", 'Exit page', 'Exit page'),
  hangB: L3("Wait", 'Wait', 'Wait')
});
const C = {
  s1: {
    eyebrow: L3("Har kimning o'z hamyoni", 'У каждого свой кошелёк', 'Everyone has their own wallet'),
    say: [
      L3("Yana ko'rishdik! Do'kon tepasida umumiy tangalar turibdi. Har bir sotib olish tugmasini alohida komponent qildim va har biriga o'z tanga holatini berdim.", 'Снова встретились! Вверху лавки — общие монеты. Каждую кнопку покупки я сделал отдельным компонентом и дал каждой своё состояние монет.', 'We meet again! At the top of the shop are the shared coins. I made each buy button a separate component and gave each one its own coin state.'),
      L3("Taxminim bunday: tugma tangani kamaytirsa, App ham buni biladi va tepadagi son o'zgaradi. Qani, qilich va qalqonni sotib olib ko'ring.", 'Моя догадка такая: если кнопка уменьшит монеты, App тоже об этом узнает, и число вверху изменится. Ну-ка, купи меч и щит.', "My guess is this: if a button lowers the coins, App will know it too, and the number at the top will change. Go on, buy the sword and the shield."),
      L3("Tepada hali ham yuzta! Har bir tugma o'z tangasini sanayapti. Components oynasida to'rtta alohida holat. Bular qanday birlashadi? Bugun ko'ramiz.", 'Вверху всё ещё сто! Каждая кнопка считает свои монеты. В окне Components — четыре отдельных состояния. Как их объединить? Сегодня увидим.', "Still a hundred at the top! Each button counts its own coins. In the Components window there are four separate states. How do they come together? We'll see today.")
    ],
    ask: L3("«Qilich» va «Qalqon» tugmalarini bosing", 'Нажми кнопки «Меч» и «Щит»', 'Press the «Sword» and «Shield» buttons'),
    askDone: L3("Topishmoq: bola komponent o'z holatini o'zgartirsa, ota komponent biladimi?", 'Загадка: если дочерний компонент меняет своё состояние, родитель об этом знает?', 'Riddle: if a child component changes its own state, does the parent know?')
  },
  s2: {
    eyebrow: L3("Funksiya props'da", 'Функция в props', 'A function in props'),
    say: [
      L3("Props faqat pastga oqadi: otadan bolaga. Bola esa otaning holatini o'zi o'zgartira olmaydi. Har bir tugmadagi holat esa alohida nusxa, umumiy hamyon emas.", 'Props текут только вниз: от родителя к ребёнку. А ребёнок сам поменять состояние родителя не может. Состояние в каждой кнопке — отдельная копия, а не общий кошелёк.', "Props flow only down: from parent to child. And the child can't change the parent's state by itself. The state in each button is a separate copy, not a shared wallet."),
      L3("Yechim: holat App ichida qoladi. App buy funksiyasini yozadi va uni props bilan tugmaga beradi: onBuy. Tugma bosilganda shu funksiyani chaqiradi.", 'Решение: состояние остаётся внутри App. App пишет функцию buy и отдаёт её кнопке через props: onBuy. Когда кнопку нажимают, она вызывает эту функцию.', 'The solution: the state stays inside App. App writes the buy function and gives it to the button through props: onBuy. When the button is pressed, it calls that function.'),
      L3("Kuzatib turing: bola tugmani bosdi, otaning funksiyasi ishladi, otaning holati o'zgardi va yangi son pastga tushdi. Tepada ellik, keyin nol!", 'Смотри: ребёнок нажал кнопку, сработала функция родителя, состояние родителя изменилось, и новое число спустилось вниз. Вверху пятьдесят, потом ноль!', "Watch: the child pressed the button, the parent's function ran, the parent's state changed, and the new number went down. Fifty at the top, then zero!")
    ],
    help: [
      L3("Components daraxtidagi strelkaga qarang: bosish yuqoriga, son pastga.", 'Посмотри на стрелку в дереве Components: нажатие вверх, число вниз.', 'Look at the arrow in the Components tree: the click goes up, the number goes down.'),
      L3("Ota funksiyani props bilan beradi, bola esa uni chaqiradi.", 'Родитель отдаёт функцию через props, а ребёнок её вызывает.', 'The parent gives the function through props, and the child calls it.'),
      L3("Uyda pulni ota-ona saqlaydi. Siz faqat «sotib olsam bo'ladimi?» deb so'raysiz.", 'Дома деньги хранят родители. Ты только спрашиваешь: «Можно купить?»', 'At home, your parents keep the money. You only ask: «Can I buy it?»')
    ],
    ask: L3("Kuzating: tugma bosilganda tangalar qayerda o'zgaradi?", 'Смотри: где меняются монеты, когда нажимают кнопку?', 'Watch: where do the coins change when the button is pressed?'),
    askDone: L3("Bola funksiyani chaqiradi, holat otada o'zgaradi", 'Ребёнок вызывает функцию, состояние меняется у родителя', "The child calls the function, the state changes in the parent")
  },
  s3: {
    eyebrow: L3("onBuy", 'onBuy', 'onBuy'),
    ask: [
      L3("App ichida tugmaga sotib olish funksiyasini bering: props nomini va jingalak qavs ichida funksiyani yozing", 'Внутри App отдай кнопке функцию покупки: напиши имя props и в фигурных скобках функцию', 'Inside App, give the button the buy function: write the props name and the function in curly braces'),
      L3("Endi tugma ichida shu props'ni bosilganda ishlating", 'Теперь внутри кнопки используй этот props при нажатии', 'Now inside the button, use this props when it is pressed')
    ],
    askDone: L3("Tugma otaning funksiyasini chaqiryapti", 'Кнопка вызывает функцию родителя', "The button calls the parent's function"),
    ph: [L3("on…={…}", 'on…={…}', 'on…={…}'), L3("…", '…', '…')],
    hints: [
      [
        L3("Tugma qaysi nomli props'ni kutyapti? BuyButton qavsiga qarang.", 'Какой props ждёт кнопка? Посмотри в скобки BuyButton.', 'Which props does the button expect? Look inside the BuyButton parentheses.'),
        L3("onBuy nomini yozing, jingalak qavs ichida esa App'dagi funksiya nomi bo'lsin.", 'Напиши имя onBuy, а в фигурных скобках пусть будет имя функции из App.', 'Write the name onBuy, and inside curly braces put the name of the function from App.'),
        L3("Pastdagi namunaga qarang va xuddi shunday yozing.", 'Посмотри на образец внизу и напиши так же.', 'Look at the sample below and write the same.')
      ],
      [
        L3("Tugma otadan nima oldi? BuyButton qavsiga qarang.", 'Что кнопка получила от родителя? Посмотри в скобки BuyButton.', 'What did the button get from the parent? Look inside the BuyButton parentheses.'),
        L3("onClick ichiga props bilan kelgan funksiya nomini yozing, qavssiz.", 'Внутрь onClick напиши имя функции, пришедшей через props, без скобок.', 'Inside onClick write the name of the function that came through props, without parentheses.'),
        L3("Pastdagi namunaga qarang va xuddi shunday yozing.", 'Посмотри на образец внизу и напиши так же.', 'Look at the sample below and write the same.')
      ]
    ],
    no: {
      called: L3("Qavslar bilan funksiya chizish paytida ishladi, holat o'zgardi, yana chizildi va shu tarzda to'xtamay ketdi. Faqat nomini bering.", 'Со скобками функция сработала во время отрисовки, состояние изменилось, снова отрисовка, и так без остановки. Отдай только имя.', 'With parentheses the function ran during rendering, the state changed, it rendered again, and so on without stopping. Give only the name.'),
      nameMismatch: L3("Hechqisi yo'q! Tugma komponenti onBuy nomli props'ni kutyapti. Nom aynan shunday bo'lsin.", 'Ничего страшного! Компонент кнопки ждёт props с именем onBuy. Имя должно быть именно таким.', 'No problem! The button component expects a props named onBuy. The name must be exactly that.'),
      parentName: L3("Unday emas: buy funksiyasi App ichida yashaydi, tugma uni ko'rmaydi. Unga props bilan kelgan nomni yozing.", 'Не так: функция buy живёт внутри App, кнопка её не видит. Напиши имя, которое пришло к ней через props.', "Not like that: the buy function lives inside App, the button can't see it. Write the name that came to it through props."),
      propsDot: L3("props degan quti yo'q, onBuy allaqachon jingalak qavs bilan olingan.", 'Коробки props нет, onBuy уже взят фигурными скобками.', 'There is no props box, onBuy is already taken with curly braces.'),
      quoted: L3("Hechqisi yo'q! Qo'shtirnoq ichida bu oddiy matn, funksiya emas. Jingalak qavs ichida funksiya nomini bering.", 'Ничего страшного! В кавычках это обычный текст, а не функция. Отдай имя функции в фигурных скобках.', 'No problem! In quotes it is plain text, not a function. Give the function name in curly braces.'),
      noCall: L3("Unday emas: funksiya nomi bor, lekin u chaqirilmagan.", 'Не так: имя функции есть, но она не вызвана.', "Not like that: the function name is there, but it isn't called."),
      syntax: L3("Hechqisi yo'q! Qizil oyna chiqdi: Vite faylni o'qiy olmadi. Qavslar va belgilarni tekshiring.", 'Ничего страшного! Вышло красное окно: Vite не смог прочитать файл. Проверь скобки и знаки.', "No problem! A red window came up: Vite couldn't read the file. Check the brackets and signs."),
      other: L3("Tugmalar bosildi, lekin tepadagi tangalar kerakli darajada kamaymadi. Yana bir bor qarang.", 'Кнопки нажали, но монеты вверху уменьшились не так, как нужно. Посмотри ещё раз.', "The buttons were pressed, but the coins at the top didn't go down the right way. Have another look."),
      empty: L3("Oldin maydonga yozing.", 'Сначала напиши в поле.', 'First write in the field.'),
      cyr: L3("Hechqisi yo'q! Kodda faqat lotin harflari bo'ladi.", 'Ничего страшного! В коде только латинские буквы.', 'No problem! Code uses only Latin letters.')
    },
    ok: L3("Barakalla! Tugma bosildi va tepadagi tangalar kamaydi.", 'Молодец! Кнопку нажали, и монеты вверху уменьшились.', 'Well done! The button was pressed and the coins at the top went down.')
  },
  s4: {
    eyebrow: L3("Nima bo'ladi?", 'Что будет?', 'What will happen?'),
    ask: L3("Nima bo'ladi? Variantni tanlang", 'Что будет? Выбери вариант', 'What will happen? Choose an option'),
    askTwin: L3("Yana bittasi: nima bo'ladi?", 'Ещё один: что будет?', 'One more: what will happen?'),
    askDone: L3("Ma'lumot qayerga oqishini bilasiz", 'Ты знаешь, куда текут данные', 'You know where the data flows'),
    opts: {
      t100: L3("Tepada: 100", 'Вверху: 100', 'At the top: 100'),
      t50: L3("Tepada: 50", 'Вверху: 50', 'At the top: 50'),
      t0: L3("Tepada: 0", 'Вверху: 0', 'At the top: 0'),
      hang: L3("Sahifa qotdi, qizil yozuv", 'Страница зависла, красная строка', 'The page froze, a red line'),
      white: L3("Oq sahifa va xato", 'Белая страница и ошибка', 'A white page and an error')
    },
    right: L3("To'ppa-to'g'ri! Ma'lumot qaysi tomonga oqishini tushundingiz.", 'В точку! Теперь ясно, в какую сторону текут данные.', 'Spot on! You understood which way the data flows.'),
    no: L3("Holat qayerda turibdi? Funksiya qavs bilan berilmaganmi?", 'Где лежит состояние? Не отдана ли функция со скобками?', 'Where is the state? Was the function given with parentheses?')
  },
  s5: {
    eyebrow: L3("Narx yuqoriga", 'Цена вверх', 'The price goes up'),
    say: [
      L3("Narsalar har xil turadi: qilich ellik, kalit yigirma. Narx tugmaga props bilan pastga tushadi.", 'Вещи стоят по-разному: меч пятьдесят, ключ двадцать. Цена спускается к кнопке вниз через props.', 'Things cost different amounts: the sword is fifty, the key is twenty. The price goes down to the button through props.'),
      L3("Tugma bosilganda onBuy'ni narx bilan chaqiradi: strelka, onBuy va qavs ichida narx. Ota esa narxni parametr sifatida oladi va shuncha tanga ayiradi.", 'Когда кнопку нажимают, она вызывает onBuy с ценой: стрелка, onBuy и цена в скобках. А родитель получает цену как параметр и вычитает столько монет.', 'When the button is pressed, it calls onBuy with the price: an arrow, onBuy and the price in parentheses. The parent receives the price as a parameter and takes away that many coins.')
    ],
    help: [
      L3("price props'iga va onBuy chaqiruvidagi narxga qarang.", 'Посмотри на props price и на цену в вызове onBuy.', 'Look at the price props and at the price in the onBuy call.'),
      L3("Bola funksiya chaqirib, qavs ichida qiymatni yuqoriga yuboradi.", 'Ребёнок вызывает функцию и отправляет значение в скобках наверх.', 'The child calls the function and sends the value in parentheses up.'),
      L3("Ota-onangizga «menga yigirma kerak» deb aniq aytgandek.", 'Как будто точно говоришь родителям: «Мне нужно двадцать».', 'Like telling your parents exactly: «I need twenty».')
    ],
    ask: L3("Kuzating: narx qayerdan qayerga boradi?", 'Смотри: откуда и куда идёт цена?', 'Watch: where does the price go from and to?'),
    askDone: L3("Narx pastga props bilan, yuqoriga onBuy(price) bilan", 'Цена вниз через props, вверх через onBuy(price)', 'The price goes down through props, up through onBuy(price)')
  },
  s6: {
    eyebrow: L3("Holat umumiy otada", 'Состояние у общего родителя', 'State in the common parent'),
    say: [
      L3("Endi qidiruv. SearchBox maydoni va HeroList ro'yxati aka-uka kabi yonma-yon turibdi. Maydon o'z holatini o'zida saqlasa, ro'yxat nima yozilganini bilmaydi.", 'Теперь поиск. Поле SearchBox и список HeroList стоят рядом, как братья. Если поле хранит своё состояние у себя, список не знает, что написано.', "Now the search. The SearchBox field and the HeroList list stand side by side like brothers. If the field keeps its state to itself, the list doesn't know what was typed."),
      L3("Holatni umumiy otaga, App ichiga ko'chiramiz. Maydonga qiymat va o'zgartiruvchi funksiya, ro'yxatga esa faqat qiymat beramiz.", 'Переносим состояние к общему родителю, в App. Полю отдаём значение и функцию, которая его меняет, а списку — только значение.', 'We move the state to the common parent, into App. We give the field the value and the function that changes it, and the list gets only the value.'),
      L3("Yozamiz: Ro. Ro'yxat ham ko'rdi! Qoida: holat ikki komponentga kerak bo'lsa, u umumiy ota komponentda yashaydi.", 'Пишем: Ro. Список тоже увидел! Правило: если состояние нужно двум компонентам, оно живёт в их общем родителе.', 'We type: Ro. The list saw it too! The rule: if two components need the state, it lives in their common parent.')
    ],
    help: [
      L3("App ichidagi holatga va ikki bolaga ketayotgan props'ga qarang.", 'Посмотри на состояние внутри App и на props, которые идут двум детям.', 'Look at the state inside App and at the props going to the two children.'),
      L3("Umumiy holat otada, bolalar uni props bilan oladi va funksiya bilan o'zgartiradi.", 'Общее состояние у родителя, дети получают его через props и меняют функцией.', 'The shared state is in the parent, the children get it through props and change it with a function.'),
      L3("Uydagi umumiy doskaga o'xshaydi: hamma ko'radi, yozish esa bitta flomaster bilan.", 'Похоже на общую доску дома: видят все, а пишут одним фломастером.', 'It is like a shared board at home: everyone sees it, but you write with one marker.')
    ],
    ask: L3("Kuzating: ro'yxat qachon yozilganni ko'radi?", 'Смотри: когда список видит написанное?', 'Watch: when does the list see what was typed?'),
    askDone: L3("Ikki bolaga kerak holat otada yashaydi", 'Состояние, нужное двум детям, живёт у родителя', 'The state two children need lives in the parent')
  },
  s7: {
    eyebrow: L3("Qidiruv otaga", 'Поиск к родителю', 'Search to the parent'),
    ask: [
      L3("SearchBox ichida maydondagi yangi matnni otaga yuboring", 'Внутри SearchBox отправь новый текст поля родителю', 'Inside SearchBox, send the new text of the field to the parent'),
      L3("App ichida ro'yxatga qidiruv matnini bering: props nomini yozing", 'Внутри App отдай списку текст поиска: напиши имя props', 'Inside App, give the list the search text: write the props name')
    ],
    askDone: L3("Maydon va ro'yxat bitta holatni bo'lishyapti", 'Поле и список делят одно состояние', 'The field and the list share one state'),
    ph: [L3("onChange(…)", 'onChange(…)', 'onChange(…)'), L3("…", '…', '…')],
    hints: [
      [
        L3("Otadan qaysi funksiya keldi? SearchBox qavsiga qarang.", 'Какая функция пришла от родителя? Посмотри в скобки SearchBox.', 'Which function came from the parent? Look inside the SearchBox parentheses.'),
        L3("onChange'ni chaqiring, qavs ichida esa maydondagi matn bo'lsin: e, target, value.", 'Вызови onChange, а в скобках пусть будет текст поля: e, target, value.', 'Call onChange, and inside the parentheses put the text of the field: e, target, value.'),
        L3("Pastdagi namunaga qarang va xuddi shunday yozing.", 'Посмотри на образец внизу и напиши так же.', 'Look at the sample below and write the same.')
      ],
      [
        L3("HeroList qanday nomli props'ni o'qiydi? Uning qavsiga qarang.", 'Какой props читает HeroList? Посмотри в его скобки.', 'Which props does HeroList read? Look inside its parentheses.'),
        L3("O'sha nomni yozing: jingalak qavsdagi query bilan bir xil.", 'Напиши это имя: такое же, как query в фигурных скобках.', 'Write that name: the same as query in the curly braces.'),
        L3("Pastdagi namunaga qarang va xuddi shunday yozing.", 'Посмотри на образец внизу и напиши так же.', 'Look at the sample below and write the same.')
      ]
    ],
    no: {
      setQuery: L3("setQuery App ichida yashaydi. Bu yerga u onChange nomli props bo'lib keldi.", 'setQuery живёт внутри App. Сюда она пришла как props с именем onChange.', 'setQuery lives inside App. It came here as a props named onChange.'),
      noValue: L3("Hechqisi yo'q! Butun hodisa yuborildi, matn emas. Maydondagi value'ni yuboring.", 'Ничего страшного! Отправлено всё событие, а не текст. Отправь value поля.', 'No problem! The whole event was sent, not the text. Send the value of the field.'),
      target: L3("Hechqisi yo'q! Maydonning o'zi yuborildi, matni emas. Oxiriga value qo'shing.", 'Ничего страшного! Отправлено само поле, а не его текст. Добавь в конце value.', 'No problem! The field itself was sent, not its text. Add value at the end.'),
      noCall: L3("Unday emas: funksiya nomi bor, lekin u chaqirilmagan.", 'Не так: имя функции есть, но она не вызвана.', "Not like that: the function name is there, but it isn't called."),
      same: L3("Unday emas: eski qiymat qaytib yuborildi va maydon o'zgarmadi. Maydondagi yangi matnni yuboring.", 'Не так: отправлено старое значение, и поле не изменилось. Отправь новый текст поля.', "Not like that: the old value was sent back and the field didn't change. Send the new text of the field."),
      otherName: L3("Ro'yxat query nomli props'ni o'qiydi.", 'Список читает props с именем query.', 'The list reads a props named query.'),
      whole: L3("Faqat props nomini yozing: jingalak qavs allaqachon bor.", 'Напиши только имя props: фигурные скобки уже есть.', 'Write only the props name: the curly braces are already there.'),
      syntax: L3("Hechqisi yo'q! Qizil oyna chiqdi: Vite faylni o'qiy olmadi. Qavslar va belgilarni tekshiring.", 'Ничего страшного! Вышло красное окно: Vite не смог прочитать файл. Проверь скобки и знаки.', "No problem! A red window came up: Vite couldn't read the file. Check the brackets and signs."),
      other: L3("Ro'yxatda yozilgan matn chiqmadi. Yana bir bor qarang.", 'В списке не появился написанный текст. Посмотри ещё раз.', "The typed text didn't show up in the list. Have another look."),
      empty: L3("Oldin maydonga yozing.", 'Сначала напиши в поле.', 'First write in the field.'),
      cyr: L3("Hechqisi yo'q! Kodda faqat lotin harflari bo'ladi.", 'Ничего страшного! В коде только латинские буквы.', 'No problem! Code uses only Latin letters.')
    },
    ok: L3("Barakalla! Maydonga yozilgani ro'yxatga ham yetib bordi.", 'Молодец! Написанное в поле дошло и до списка.', 'Well done! What was typed in the field reached the list too.')
  },
  s8: {
    eyebrow: L3("Buzilgan oqim", 'Сломанный поток', 'A broken flow'),
    ask: L3("Buzilgan joyni bosing va tuzating", 'Нажми на сломанное место и исправь', 'Press the broken spot and fix it'),
    askFix: L3("Endi to'g'ri tuzatishni tanlang", 'Теперь выбери верное исправление', 'Now choose the right fix'),
    askDone: L3("Uchala do'kon ham ishlayapti", 'Все три лавки работают', 'All three shops work'),
    hints: [
      L3("Tugmani bosganda tepada nima bo'ldi? Konsolga ham qarang.", 'Что случилось вверху, когда нажали кнопку? Посмотри и в консоль.', 'What happened at the top when the button was pressed? Look at the console too.'),
      L3("Holat qayerda turibdi va funksiya qanday berilgan? Shu qatorni toping.", 'Где лежит состояние и как отдана функция? Найди эту строку.', 'Where is the state and how was the function given? Find that line.')
    ],
    last: [
      L3("Tugmaning o'z holati bor. BuyButton ichidagi qatorlarni bosing.", 'У кнопки своё состояние. Нажми на строки внутри BuyButton.', 'The button has its own state. Press the lines inside BuyButton.'),
      L3("Funksiya qavs bilan berilgan. Qalqon qatorini bosing.", 'Функция отдана со скобками. Нажми строку «Щит».', 'The function was given with parentheses. Press the «Shield» line.'),
      L3("Strelka onBuy'ni chaqirmayapti. Tugma qatorini bosing.", 'Стрелка не вызывает onBuy. Нажми строку кнопки.', "The arrow doesn't call onBuy. Press the button line.")
    ],
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      fix: L3("Bu tuzatish ishlamadi. Sahifa va konsolga qarang, boshqasini tanlang.", 'Это исправление не сработало. Посмотри на страницу и консоль, выбери другое.', "This fix didn't work. Look at the page and the console, choose another one.")
    },
    ok: L3("Barakalla! Ma'lumot yana to'g'ri oqyapti.", 'Молодец! Данные снова текут правильно.', 'Well done! The data flows correctly again.')
  },
  s9: {
    eyebrow: L3("O'z do'konim", 'Моя лавка', 'My shop'),
    say: [
      L3("Endi o'z do'koningiz! Tangalar faqat App ichida. buy funksiyasi narxni olib ayirsin, har bir tugma esa o'z narxini yuqoriga yuborsin.", 'Теперь твоя лавка! Монеты только внутри App. Функция buy пусть берёт цену и вычитает, а каждая кнопка пусть отправляет наверх свою цену.', 'Now your own shop! The coins are only inside App. Let the buy function take the price and subtract it, and let each button send its own price up.')
    ],
    ask: L3("buy funksiyasini, onBuy props'ini va tugmadagi chaqiruvni yozing", 'Напиши функцию buy, props onBuy и вызов в кнопке', 'Write the buy function, the onBuy props and the call in the button'),
    askDone: L3("Do'koningiz to'g'ri sanayapti", 'Твоя лавка считает верно', 'Your shop counts correctly'),
    ph: [L3("function buy(price) { … }", 'function buy(price) { … }', 'function buy(price) { … }'), L3("on…={…}", 'on…={…}', 'on…={…}'), L3("() => …", '() => …', '() => …')],
    hints: [
      L3("Uch joy bor: App'dagi funksiya, tegdagi props va tugmadagi chaqiruv. Qaysi biri bo'sh?", 'Три места: функция в App, props на теге и вызов в кнопке. Какое пустое?', 'There are three places: the function in App, the props on the tag and the call in the button. Which one is empty?'),
      L3("buy narxni parametr bilan olsin va setCoins bilan ayirsin. Tugma esa strelka bilan onBuy'ga o'z narxini bersin.", 'Пусть buy получает цену параметром и вычитает её через setCoins. А кнопка стрелкой отдаёт в onBuy свою цену.', "Let buy take the price as a parameter and subtract it with setCoins. And let the button give onBuy its price with an arrow."),
      L3("Pastdagi namunaga qarang va xuddi shunday yozing.", 'Посмотри на образец внизу и напиши так же.', 'Look at the sample below and write the same.')
    ],
    checks: [
      L3("Tangalar faqat App'da", 'Монеты только в App', 'Coins only in App'),
      L3("Narxlar har xil", 'Цены разные', 'Prices differ'),
      L3("Uch xariddan keyin son to'g'ri", 'После трёх покупок число верное', 'The number is right after three purchases'),
      L3("Tugmada holat yo'q", 'У кнопки нет состояния', 'The button has no state')
    ],
    no: {
      childState: L3("Tugmada yana o'z holati paydo bo'ldi. Tangalar faqat App ichida bo'lsin.", 'У кнопки снова появилось своё состояние. Пусть монеты будут только внутри App.', 'The button got its own state again. Let the coins be only inside App.'),
      noPrice: L3("Hechqisi yo'q! Narx yuqoriga yetib bormadi, hamma narsa bir xil narxda sotildi.", 'Ничего страшного! Цена не дошла наверх, всё продалось по одной цене.', "No problem! The price didn't reach the top, everything sold for the same price."),
      called: L3("Qavslar bilan funksiya chizish paytida ishladi va to'xtamay ketdi. Faqat nomini bering yoki strelka yozing.", 'Со скобками функция сработала во время отрисовки и не остановилась. Отдай только имя или напиши стрелку.', "With parentheses the function ran during rendering and didn't stop. Give only the name or write an arrow."),
      parentName: L3("Unday emas: tugma App ichidagi nomlarni ko'rmaydi. Unga props bilan kelgan onBuy'ni chaqiring.", 'Не так: кнопка не видит имена внутри App. Вызови onBuy, который пришёл к ней через props.', "Not like that: the button can't see the names inside App. Call onBuy, which came to it through props."),
      noFn: L3("App ichida buy nomli funksiya yo'q. Funksiya nomi buy bo'lsin.", 'Внутри App нет функции с именем buy. Пусть функция называется buy.', "There's no function named buy inside App. Let the function be called buy."),
      dead: L3("Hechqisi yo'q! Tugma onBuy nomli props'ni kutyapti, u esa kelmadi. Tegda nom aynan onBuy bo'lsin.", 'Ничего страшного! Кнопка ждёт props с именем onBuy, а он не пришёл. На теге имя должно быть именно onBuy.', "No problem! The button expects a props named onBuy, and it didn't arrive. On the tag the name must be exactly onBuy."),
      byHand: L3("Bu narxlarda ishladi, boshqa narxlarda esa yo'q. Narxni qo'lda yozmang, u props'dan kelsin.", 'С этими ценами сработало, а с другими нет. Не пиши цену руками, пусть она приходит из props.', "It worked with these prices, but not with others. Don't write the price by hand, let it come from props."),
      syntax: L3("Hechqisi yo'q! Qizil oyna chiqdi: Vite faylni o'qiy olmadi. Qavslar va belgilarni tekshiring.", 'Ничего страшного! Вышло красное окно: Vite не смог прочитать файл. Проверь скобки и знаки.', "No problem! A red window came up: Vite couldn't read the file. Check the brackets and signs."),
      other: L3("Tangalar kerakli darajada kamaymadi. Konsolga qarang.", 'Монеты уменьшились не так, как нужно. Посмотри в консоль.', "The coins didn't go down the right way. Look at the console."),
      empty: L3("Uchala joyni ham to'ldiring.", 'Заполни все три места.', 'Fill in all three places.'),
      cyr: L3("Hechqisi yo'q! Kodda faqat lotin harflari bo'ladi.", 'Ничего страшного! В коде только латинские буквы.', 'No problem! Code uses only Latin letters.')
    },
    ok: L3("Ajoyib! Uch marta xarid qildik, tangalar aniq hisoblandi.", 'Отлично! Купили три раза, монеты посчитаны точно.', 'Great! We bought three times, the coins were counted exactly.')
  },
  e1: {
    eyebrow: L3("Pastga va yuqoriga", 'Вниз и вверх', 'Down and up'),
    say: [
      L3("Esingizdami, bola holatini o'zgartirsa, ota biladi degandim? Adashibman! Bolaning holati alohida. Ota faqat o'zi bergan funksiya chaqirilganda biladi.", 'Помнишь, я говорил, что родитель узнает, если ребёнок поменяет своё состояние? Я ошибся! У ребёнка своё состояние. Родитель узнаёт, только когда вызывают его функцию.', "Remember I said the parent would know if a child changed its state? I was wrong! A child's state is its own. The parent knows only when its function is called."),
      L3("Ma'lumot props bilan pastga tushadi, funksiya chaqiruvi bilan yuqoriga chiqadi. Ikki komponentga kerak holat umumiy otada turadi, ya'ni holat yuqoriga ko'tariladi degani.", 'Данные спускаются через props, а поднимаются вызовом функции. Состояние, нужное двум компонентам, живёт в общем родителе, то есть его поднимают вверх.', 'Data goes down through props and comes up with a function call. State that two components need lives in their common parent, that is, it is lifted up.'),
      L3("Endi bir nechta maydonli forma yasasak-chi? Masalan, yangi qahramon qo'shish formasi. Keyingi darsda!", 'А что если сделать форму с несколькими полями? Например, форму добавления нового героя. На следующем уроке!', 'What if we make a form with several fields? For example, a form for adding a new hero. In the next lesson!')
    ],
    ask: L3("Ma'lumot pastga va yuqoriga", 'Данные вниз и вверх', 'Data down and up'),
    roles: {
      down: L3("props pastga", 'props вниз', 'props down'),
      fn: L3("funksiya props'da", 'функция в props', 'a function in props'),
      up: L3("onBuy(price) yuqoriga", 'onBuy(price) вверх', 'onBuy(price) up'),
      lift: L3("holat umumiy otada", 'состояние у общего родителя', 'state in the common parent')
    }
  }
};
