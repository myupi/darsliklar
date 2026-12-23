// Тексты Урока 3 курса React «JSX». Узбекский — дословно из docs/resheniya-react/urok-03.md (раздел 3), русский и английский —
// тем же смыслом и той же длиной. Сверх решения (печатное и подсказки): eyebrow, askDone, подсказки S5, S7, S9, причины s7.no.above,
// s9.no.quote / empty, s7.ok3, подписи чек-листа и полей, плашки итога. «sariq yozuv» решения заменено: предупреждение React —
// console.error, в Chrome оно красное (сверено с React 19.3.1), поэтому «konsoldagi yozuv» / «ogohlantirish».
const C = {
  s1: {
    eyebrow: L3('Eski kartochka', 'Старая карточка', 'The old card'),
    clean: L3('Vite namunasi tozalandi', 'Шаблон Vite очищен', 'The Vite template was cleaned'),
    say: [
      L3("Yana ko'rishdik! Loyiha ishlayapti, endi qahramon kartochkasini qo'shaman. HTML kursidagi kartochkani App.jsx ichiga ko'chirdim.",
        'Снова встретились! Проект работает, теперь добавлю карточку героя. Карточку из курса HTML я перенёс в App.jsx.',
        "We meet again! The project works, now I'll add a hero card. I moved the card from the HTML course into App.jsx."),
      L3("Ishonchim komil: JSX bu o'sha HTML, demak, eski kodim o'zgarishsiz ishlaydi. Qani, «Saqlash»ni bosing-chi, men haqmanmi?",
        'Я уверен: JSX это тот же HTML, значит, мой старый код заработает без изменений. Ну-ка, нажми «Сохранить», прав ли я?',
        'I am sure: JSX is the same HTML, so my old code will work unchanged. Go on, press «Save». Am I right?'),
      L3("Voy, qizil oyna chiqdi! Demak, JSX bilan HTML o'rtasida farq bor ekan. Qanaqa farq? Dars davomida bittalab topamiz.",
        'Ой, вылезло красное окно! Значит, между JSX и HTML есть разница. Какая? Найдём по одной за урок.',
        'Oops, a red window popped up! So there is a difference between JSX and HTML. What is it? We will find it piece by piece during the lesson.')
    ],
    ask: L3("«Saqlash»ni bosing", 'Нажми «Сохранить»', 'Press «Save»'),
    askWait: L3('Kuzating: Kodi kartochka qo\'shyapti', 'Смотри: Коди добавляет карточку', 'Watch: Kodi is adding a card'),
    askDone: L3("Topishmoq: JSX va HTML bir xilmi?", 'Загадка: JSX и HTML одинаковые?', 'Riddle: are JSX and HTML the same?')
  },
  s2: {
    eyebrow: L3('JSX nima', 'Что такое JSX', 'What JSX is'),
    ask: L3("Kuzating: return so'zidan keyin nima turibdi", 'Смотри, что стоит после return', 'Watch what comes after return'),
    askDone: L3("return ichidagi teglar sahifaga aylandi", 'Теги из return стали страницей', 'The tags in return became the page'),
    steps: [
      L3("Komponent bu funksiya, u sahifaga nima chiqishini qaytaradi. return so'zidan keyingi teglarga qarang.",
        'Компонент это функция, она возвращает то, что появится на странице. Посмотри на теги после слова return.',
        'A component is a function, it returns what will appear on the page. Look at the tags after the word return.'),
      L3("Mana shu JSX, ya'ni JavaScript ichida yozilgan teglar degani. React ularni o'qib, sahifaga chizadi.",
        'Вот это и есть JSX, то есть теги, написанные внутри JavaScript. React читает их и рисует на странице.',
        'This is JSX, that is, tags written inside JavaScript. React reads them and draws them on the page.'),
      L3("return so'zidan keyin dumaloq qavs ochamiz, shunda JSX'ni bir necha qatorga yozsa bo'ladi.",
        'После слова return открываем круглую скобку, тогда JSX можно писать в несколько строк.',
        'After the word return we open a round bracket, then JSX can be written on several lines.')
    ],
    help: [
      L3("return ichidagi teglarga va brauzerga qarang: ular bir xil.", 'Посмотри на теги в return и на браузер: они одинаковые.', 'Look at the tags in return and at the browser: they are the same.'),
      L3("Funksiya qaytargan JSX sahifaga aylanadi.", 'JSX, который вернула функция, становится страницей.', 'The JSX the function returns becomes the page.'),
      L3("Xuddi chizmaga o'xshaydi: chizmani berasiz, React esa uyni quradi.", 'Похоже на чертёж: ты даёшь чертёж, а React строит дом.', 'It is like a blueprint: you give the blueprint, and React builds the house.')
    ]
  },
  s3: {
    eyebrow: L3('Oldindan ayting', 'Угадай заранее', 'Guess first'),
    ask: L3("Bu JSX sahifada nima chiqaradi? Variantni tanlang", 'Что этот JSX покажет на странице? Выбери вариант', 'What will this JSX show on the page? Pick an option'),
    askTwin: L3("Yana bittasi: bu JSX nima chiqaradi?", 'Ещё один: что покажет этот JSX?', 'One more: what will this JSX show?'),
    askDone: L3("Uchchalasi topildi", 'Все три угаданы', 'All three guessed'),
    right: L3("To'ppa-to'g'ri! JSX'dagi teglar sahifada xuddi shunday chiqadi.", 'В точку! Теги из JSX появляются на странице именно так.', 'Spot on! The tags in JSX appear on the page exactly like this.'),
    no: L3("Teglarni tepadan pastga o'qing: har biri sahifada o'z joyida chiqadi.", 'Читай теги сверху вниз: каждый появляется на странице на своём месте.', 'Read the tags from top to bottom: each one appears on the page in its own place.')
  },
  s4: {
    eyebrow: L3('Birinchi farq', 'Первое отличие', 'First difference'),
    ask: L3('Kuzating: class va konsol', 'Смотри: class и консоль', 'Watch: class and the console'),
    askDone: L3("JSX'da className yoziladi", 'В JSX пишут className', 'In JSX we write className'),
    steps: [
      L3("Birinchi farq: class. Sarlavhaga class yozdim. Rangi chiqdi, lekin konsolga qarang: React ogohlantiryapti.",
        'Первое отличие: class. Я написал заголовку class. Цвет появился, но посмотри в консоль: React предупреждает.',
        'First difference: class. I gave the heading a class. The colour appeared, but look at the console: React is warning us.'),
      L3("Gap shundaki, class so'zi JavaScript'ning o'ziga band. Shuning uchun JSX'da className deb yozamiz. Mana, ogohlantirish yo'qoldi.",
        'Дело в том, что слово class занято самим JavaScript. Поэтому в JSX пишем className. Вот, предупреждение исчезло.',
        'The thing is, the word class is taken by JavaScript itself. That is why in JSX we write className. There, the warning is gone.')
    ],
    help: [
      L3("Konsoldagi yozuvga qarang: u className'ni so'rayapti.", 'Посмотри на запись в консоли: она просит className.', 'Look at the line in the console: it asks for className.'),
      L3("JSX'da class nomi className atributiga yoziladi.", 'В JSX имя класса пишется в атрибут className.', 'In JSX the class name goes into the className attribute.'),
      L3("Telegram'da username band bo'lsa, boshqasini tanlaysiz-ku. Bu ham shunday.", 'Если в Telegram username занят, ты выбираешь другой. Здесь так же.', 'If a username is taken in Telegram, you pick another one. It is the same here.')
    ]
  },
  s5: {
    eyebrow: L3('className yozamiz', 'Пишем className', 'Writing className'),
    ask: [
      L3("Kartochkaga card degan class bering: atribut nomini yozing", 'Дай карточке class card: напиши имя атрибута', 'Give the card the class card: type the attribute name'),
      L3("Abzasga ham class bering", 'Дай class и абзацу', 'Give the paragraph a class too')
    ],
    askDone: L3("Kartochka va abzasda className bor", 'У карточки и абзаца есть className', 'The card and the paragraph have className'),
    no: {
      empty: L3("Maydon bo'sh. Atribut nomini yozing.", 'Поле пустое. Напиши имя атрибута.', 'The field is empty. Type the attribute name.'),
      cyr: L3("Klaviatura kirill harflarida yozyapti. Uni lotin harflariga o'tkazing.", 'Клавиатура печатает русскими буквами. Переключи её на английскую раскладку.', 'The keyboard is typing Cyrillic letters. Switch it to the English layout.'),
      quotes: L3("Unday emas: maydonga faqat atribut nomini yozing, qiymati allaqachon turibdi.", 'Не так: в поле пиши только имя атрибута, значение уже стоит.', 'Not like that: type only the attribute name in the field, the value is already there.'),
      class: L3("Bu HTML'dagi nom. JSX'da boshqacha yoziladi, konsol ham shuni aytyapti.", 'Это имя из HTML. В JSX оно пишется иначе, консоль об этом и говорит.', 'That is the HTML name. In JSX it is written differently, and the console says so too.'),
      caseWrong: L3("Hechqisi yo'q! Katta va kichik harfga qarang: N harfi katta bo'ladi.", 'Ничего страшного! Посмотри на большие и маленькие буквы: буква N большая.', 'No problem! Look at capital and small letters: the letter N is a capital.'),
      hyphen: L3("Chiziqcha kerak emas: ikki so'z qo'shib yoziladi, N harfi katta.", 'Чёрточка не нужна: два слова пишутся слитно, буква N большая.', 'No dash is needed: the two words are written together, with a capital N.'),
      other: L3("Unday emas: bu atribut kartochkaga class bermaydi. JSX'dagi class atributi nomini yozing.", 'Не так: этот атрибут не даёт карточке class. Напиши имя атрибута class в JSX.', 'Not like that: this attribute does not give the card a class. Type the name of the class attribute in JSX.')
    },
    ok: L3("Barakalla! Konsol jim, stil joyida.", 'Молодец! Консоль молчит, стиль на месте.', 'Well done! The console is quiet, the style is in place.'),
    hints: [
      L3("Oldingi ekranda React konsolda qaysi so'zni so'radi?", 'Какое слово React просил в консоли на прошлом экране?', 'Which word did React ask for in the console on the last screen?'),
      L3("class va Name so'zlari qo'shib yoziladi: className.", 'Слова class и Name пишутся слитно: className.', 'The words class and Name are written together: className.'),
      L3("Mana javob: className. Boshidagi c kichik, N katta. Namuna kod ostida turibdi.", 'Вот ответ: className. Первая c маленькая, N большая. Образец под кодом.', "Here is the answer: className. The first c is small, the N is big. The sample is under the code.")
    ]
  },
  s6: {
    eyebrow: L3('Ikkinchi farq', 'Второе отличие', 'Second difference'),
    ask: L3('Kuzating: img tegi', 'Смотри: тег img', 'Watch: the img tag'),
    askDone: L3("JSX'da har bir teg yopiladi", 'В JSX каждый тег закрыт', 'In JSX every tag is closed'),
    steps: [
      L3("Ikkinchi farq: yopilmagan teglar. HTML'da img tegini yopmasdan yozsa ham bo'lardi. JSX esa uning yopilishini kutdi va qizil oyna chiqdi.",
        'Второе отличие: незакрытые теги. В HTML тег img можно было не закрывать. А JSX ждал, что его закроют, и вылезло красное окно.',
        'Second difference: unclosed tags. In HTML you could leave the img tag unclosed. But JSX waited for it to be closed, and a red window popped up.'),
      L3("Yechimi oddiy: teg oxiriga qiya chiziq qo'yamiz. Mana, rasm chiqdi. input va br teglari ham xuddi shunday yopiladi.",
        'Решение простое: ставим в конце тега косую черту. Вот, картинка появилась. Теги input и br закрываются так же.',
        'The fix is simple: we put a slash at the end of the tag. There, the picture appeared. The input and br tags are closed the same way.')
    ],
    help: [
      L3("Qizil yozuvdagi img so'ziga qarang: JSX uning yopilishini kutyapti.", 'Посмотри на слово img в красной надписи: JSX ждёт, что его закроют.', 'Look at the word img in the red text: JSX is waiting for it to be closed.'),
      L3("JSX'da har bir teg yopiladi. HTML'da yopuvchi tegi bo'lmagan img, input va br qiya chiziq bilan tugaydi.", 'В JSX каждый тег закрыт. Теги img, input и br, у которых в HTML нет закрывающего тега, заканчиваются косой чертой.', 'In JSX every tag is closed. The img, input and br tags, which have no closing tag in HTML, end with a slash.'),
      L3("Eshikni ochdingizmi, yoping. JSX bunga qattiq qaraydi.", 'Открыл дверь — закрой. JSX за этим строго следит.', 'If you opened the door, close it. JSX is strict about that.')
    ]
  },
  s7: {
    eyebrow: L3('Topib tuzating', 'Найди и почини', 'Find and fix'),
    ask: L3("Qizil oyna yoki ogohlantirish beradigan qatorni bosing, keyin to'g'ri variantni tanlang", 'Нажми строку, из-за которой красное окно или предупреждение, потом выбери верный вариант', 'Tap the line that causes the red window or the warning, then pick the right option'),
    ask3: L3("Konsolda ogohlantirish bor. Qaysi qator?", 'В консоли есть предупреждение. Какая строка?', 'There is a warning in the console. Which line?'),
    askFix: L3("To'g'ri variantni tanlang", 'Выбери верный вариант', 'Pick the right option'),
    askDone: L3("Uchchala qator tuzatildi", 'Все три строки исправлены', 'All three lines are fixed'),
    no: {
      below: L3("Bu qator yaxshi. Undan tepadagi qatorlarga qarang.", 'Эта строка в порядке. Посмотри на строки выше.', 'This line is fine. Look at the lines above it.'),
      above: L3("Bu qator yaxshi. Pastroqdagi qatorlarga qarang.", 'Эта строка в порядке. Посмотри на строки ниже.', 'This line is fine. Look at the lines below it.'),
      fix: L3("Hechqisi yo'q! Bu variant ham JSX qoidasiga to'g'ri kelmaydi. Teg yopilganmi, atribut nomi qanaqa?", 'Ничего страшного! Этот вариант тоже не подходит под правило JSX. Тег закрыт? Какое имя атрибута?', 'No problem! This option does not follow the JSX rule either. Is the tag closed? What is the attribute name?')
    },
    ok: L3("Juda zo'r! Qizil oyna yo'qoldi.", 'Отлично! Красное окно исчезло.', 'Great! The red window is gone.'),
    ok3: L3("Juda zo'r! Konsol jim bo'ldi.", 'Отлично! Консоль замолчала.', 'Great! The console went quiet.'),
    hints: [
      L3("Qizil oynadagi Opened here so'zlari qaysi qatorni ko'rsatyapti?", 'На какую строку показывают слова Opened here в красном окне?', 'Which line do the words Opened here in the red window point to?'),
      L3("Yopilmagan teg yoki class so'zi turgan qatorni bosing.", 'Нажми строку с незакрытым тегом или со словом class.', 'Tap the line with an unclosed tag or the word class.')
    ],
    last: [
      L3("img turgan qatorni bosing. Keyin oxiri qiya chiziq va burchak qavs bilan tugagan variantni tanlang.", 'Нажми строку с img. Потом выбери вариант, который кончается косой чертой и угловой скобкой.', "Tap the line with img. Then pick the option that ends with a slash and an angle bracket."),
      L3("input turgan qatorni bosing. Keyin oxiri qiya chiziq va burchak qavs bilan tugagan variantni tanlang.", 'Нажми строку с input. Потом выбери вариант, который кончается косой чертой и угловой скобкой.', "Tap the line with input. Then pick the option that ends with a slash and an angle bracket."),
      L3("h1 turgan qatorni bosing. Keyin className so'zi katta N bilan yozilgan variantni tanlang.", 'Нажми строку с h1. Потом выбери вариант, где className написано с большой N.', "Tap the line with h1. Then pick the option where className has a big N.")
    ]
  },
  s8: {
    eyebrow: L3('Uchinchi farq', 'Третье отличие', 'Third difference'),
    ask: L3('Kuzating: yonma-yon teglar', 'Смотри: теги рядом', 'Watch: tags side by side'),
    askDone: L3("Hamma teglar bitta ota teg ichida", 'Все теги внутри одного родителя', 'All tags are inside one parent'),
    steps: [
      L3("Uchinchi farq: sarlavha va abzasni yonma-yon qaytardim. Yana qizil oyna! Funksiya bitta narsa qaytaradi-ku.",
        'Третье отличие: я вернул заголовок и абзац рядом. Опять красное окно! Функция ведь возвращает одну вещь.',
        'Third difference: I returned the heading and the paragraph side by side. A red window again! A function returns one thing, after all.'),
      L3("Ikkalasini bitta div ichiga o'raymiz va ishladi. Yana yaxshi yo'li bor: bo'sh teg. U sahifada ko'rinmaydi, faqat o'rab turadi.",
        'Заворачиваем оба в один div, и заработало. Есть способ ещё лучше: пустой тег. Его не видно на странице, он только обёртывает.',
        'We wrap both in one div, and it works. There is an even better way: the empty tag. It does not show on the page, it only wraps.'),
      L3("Topishmoq yechildi! JSX HTML'ga juda o'xshaydi, lekin uchta qoidasi bor: className, yopilgan teglar va bitta ota teg.",
        'Загадка разгадана! JSX очень похож на HTML, но у него три правила: className, закрытые теги и один родитель.',
        'The riddle is solved! JSX is very much like HTML, but it has three rules: className, closed tags and one parent.')
    ],
    help: [
      L3("Qizil yozuvga qarang: u qo'shni teglarni o'rashni so'rayapti.", 'Посмотри на красную надпись: она просит обернуть соседние теги.', 'Look at the red text: it asks to wrap the neighbouring tags.'),
      L3("return bitta narsa qaytaradi, shuning uchun hamma teglar bitta ota teg ichida turadi.", 'return возвращает одну вещь, поэтому все теги стоят внутри одного родителя.', 'return returns one thing, so all the tags stand inside one parent.'),
      L3("Do'konda bir nechta narsani bitta xaltaga solib berishadi-ku.", 'В магазине несколько покупок кладут в один пакет.', 'In a shop they put several things into one bag.')
    ]
  },
  s9: {
    eyebrow: L3("O'z kartochkangiz", 'Твоя карточка', 'Your card'),
    say: [L3("Endi o'z qahramoningiz kartochkasini yasang! Ismini va kuchini yozing, kartochkaga class bering.",
      'Теперь сделай карточку своего героя! Напиши его имя и силу, дай карточке class.',
      "Now make your own hero's card! Write the name and the power, and give the card a class.")],
    ask: L3("Kartochkani to'ldiring: ism, kuch va class", 'Заполни карточку: имя, сила и class', 'Fill in the card: name, power and class'),
    askDone: L3("Kartochka tayyor", 'Карточка готова', 'The card is ready'),
    no: {
      tags: L3("Teglar tayyor turibdi, maydonlarga faqat matn yozing.", 'Теги уже стоят, в поля пиши только текст.', 'The tags are already there, type only text in the fields.'),
      quote: L3("Qo'shtirnoq allaqachon turibdi, maydonga faqat class nomini yozing.", 'Кавычки уже стоят, в поле пиши только имя класса.', 'The quotes are already there, type only the class name in the field.'),
      empty: L3("Hamma maydonlarni to'ldiring: ism, kuch va class.", 'Заполни все поля: имя, сила и class.', 'Fill in all the fields: name, power and class.')
    },
    ok: L3("Ajoyib! Kartochka tayyor, qizil oyna yo'q, konsol jim.", 'Здорово! Карточка готова, красного окна нет, консоль молчит.', 'Awesome! The card is ready, no red window, the console is quiet.'),
    hints: [
      L3("Maydonlarga faqat so'z yozing: teg va qo'shtirnoqlar kodda turibdi.", 'В поля пиши только слова: теги и кавычки уже есть в коде.', 'Type only words in the fields: the tags and quotes are already in the code.'),
      L3("App.css'da tayyor class'lar bor: card, gold, night. Bittasini tanlang.", 'В App.css есть готовые классы: card, gold, night. Выбери один.', 'App.css has ready classes: card, gold, night. Pick one.'),
      L3("Kod ostida namuna bor. Xuddi shunday yozing: class, ism va kuch.", 'Под кодом есть образец. Напиши так же: класс, имя и силу.', "There is a sample under the code. Type it the same way: the class, the name and the power.")
    ],
    checks: [
      L3('className bor', 'есть className', 'className is there'),
      L3('Rasm yopilgan', 'картинка закрыта', 'the picture is closed'),
      L3('Hammasi bitta div ichida', 'всё внутри одного div', 'everything is inside one div'),
      L3("Ism va kuch ko'rinadi", 'имя и сила видны', 'the name and power are visible')
    ],
    phName: L3('ism', 'имя', 'name'),
    phPower: L3('son', 'число', 'number'),
    phCls: L3('class', 'class', 'class')
  },
  e1: {
    eyebrow: L3('Xulosa', 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, eski HTML kodim o'zgarishsiz ishlaydi degandim? Adashibman! JSX'ning uchta qoidasi bor.",
        'Помнишь, я говорил, что мой старый HTML-код заработает без изменений? Я ошибся! У JSX три правила.',
        'Remember I said my old HTML code would work unchanged? I was wrong! JSX has three rules.'),
      L3("class o'rniga className yozamiz. Har bir tegni yopamiz. Hamma teglarni bitta ota teg ichiga o'raymiz.",
        'Вместо class пишем className. Каждый тег закрываем. Все теги заворачиваем в одного родителя.',
        'Instead of class we write className. We close every tag. We wrap all the tags in one parent.'),
      L3("Hozircha kartochkadagi ism qo'lda yozilgan. Agar ism qutida tursa-chi? Keyingi darsda JSX ichiga ma'lumot qo'yamiz!",
        'Пока что имя в карточке написано вручную. А если имя будет лежать в коробке? На следующем уроке положим данные внутрь JSX!',
        'For now the name on the card is typed by hand. What if the name sat in a box? Next lesson we will put data inside JSX!')
    ],
    ask: L3("Kartochkangiz JSX qoidalari bilan ishlayapti", 'Твоя карточка работает по правилам JSX', 'Your card works by the rules of JSX'),
    roles: {
      jsx: 'JSX',
      cls: 'className',
      close: '/>',
      parent: L3('bitta ota teg', 'один родитель', 'one parent')
    }
  }
};
