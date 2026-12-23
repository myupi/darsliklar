// Тексты Урока 10 курса React «CSS в React». Узбекский — дословно из docs/resheniya-react/urok-10.md (раздел 3), русский
// и английский — тем же смыслом. Отступление: s7.okQuoted — «sariq yozuv» заменено на «ogohlantirish» (в React 19 это
// console.error — в Chrome строка красная, как в Уроке 3). Сверх решения (печатное и подсказки): eyebrow, askWait, askDone, ask S2,
// S4, S6, подписи скобок S4, вариантов S5, правила S6, чек-листа S9, итога; s3.no.empty / cyr / typo2 / caseCss / other,
// s7.no.empty / cyr / syntax / ref / other / case7 / color7, s7.ok2, s8.askFix / no.fix / ghost, s9.no.empty / cyr / colorBad /
// sizeOdd / syntax / other, подсказки S3, S7, S8, S9.
const C = {
  s1: {
    eyebrow: L3("Kulrang tugmalar", 'Серые кнопки', 'Grey buttons'),
    say: [
      L3("Do'kon tugmalari kulrang va zerikarli. HTML kursida style atributini yozardik-ku. Tugmaga oltin rangli fon beraman.",
        'Кнопки лавки серые и скучные. В курсе HTML мы же писали атрибут style. Дам кнопке золотой фон.',
        'The shop buttons are grey and boring. In the HTML course we wrote the style attribute, right? I will give the button a gold background.'),
      L3("Men aniq bilaman: React'da ham style xuddi HTML'dagidek yoziladi. Qani, «Saqlash»ni bosing-chi.",
        'Я точно знаю: в React style пишется так же, как в HTML. Ну-ка, нажми «Сохранить».',
        'I know for sure: in React style is written just like in HTML. Come on, press «Save».'),
      L3("Voy, sahifa oppoq bo'lib qoldi! Konsol aytyapti: style matn emas, boshqa narsa bo'lishi kerak. Qanaqa narsa? Hozir topamiz.",
        'Ой, страница стала белой! Консоль говорит: style должен быть не текстом, а чем-то другим. Чем же? Сейчас найдём.',
        'Oops, the page went white! The console says: style must not be text, but something else. What exactly? We will find out now.')
    ],
    askWait: L3("Kuzating: Kodi tugmaga style yozyapti", 'Смотри: Коди пишет кнопке style', 'Watch: Kodi is writing style for the button'),
    ask: L3("«Saqlash»ni bosing", 'Нажми «Сохранить»', 'Press «Save»'),
    askDone: L3("Topishmoq: React'da style HTML'dagidek yoziladimi?", 'Загадка: в React style пишется как в HTML?', 'Riddle: is style in React written like in HTML?')
  },
  s2: {
    eyebrow: L3("CSS fayli", 'CSS-файл', 'A CSS file'),
    say: [
      L3("Oldin eng qulay yo'l: CSS fayli. Tugma uchun ShopButton.css faylini yaratamiz va unga oddiy CSS qoidasini yozamiz.",
        'Сначала самый удобный способ: CSS-файл. Создаём для кнопки файл ShopButton.css и пишем в него обычное правило CSS.',
        'First the handiest way: a CSS file. We create the file ShopButton.css for the button and write an ordinary CSS rule in it.'),
      L3("Faylni komponentga ulash uchun tepaga import yozamiz, nomsiz, faqat yo'li bilan. Tugmaga className beramiz va mana, tugma oltin rangda!",
        'Чтобы подключить файл к компоненту, пишем сверху import, без имени, только путь. Даём кнопке className, и вот, кнопка золотая!',
        'To connect the file to the component, we write import at the top, with no name, only the path. We give the button className, and look, the button is gold!'),
      L3("Shablonda App.css ham xuddi shunday ulangan. Bir narsani eslab qoling: ulangan class butun saytda ishlaydi.",
        'В шаблоне App.css подключён точно так же. Запомни одно: подключённый class работает во всём сайте.',
        'In the template App.css is connected exactly the same way. Remember one thing: a connected class works across the whole site.')
    ],
    help: [
      L3("CSS faylidagi qoidaga, import qatoriga va className atributiga qarang.", 'Смотри на правило в CSS-файле, на строку import и на атрибут className.', 'Look at the rule in the CSS file, the import line and the className attribute.'),
      L3("CSS fayli import bilan ulanadi, class nomi esa className orqali beriladi.", 'CSS-файл подключается через import, а имя класса даётся через className.', 'A CSS file is connected with import, and the class name is given through className.'),
      L3("Bootstrap kursida ham shunday edi: oldin ulaymiz, keyin class beramiz.", 'В курсе Bootstrap было так же: сначала подключаем, потом даём class.', 'It was the same in the Bootstrap course: first we connect, then we give a class.')
    ],
    ask: L3("Kuzating: Kodi CSS faylini ulayapti", 'Смотри: Коди подключает CSS-файл', 'Watch: Kodi is connecting a CSS file'),
    askDone: L3("CSS fayli import bilan ulandi, class esa className orqali berildi", 'CSS-файл подключён через import, а class дан через className', 'The CSS file is connected with import, and the class is given through className')
  },
  s3: {
    eyebrow: L3("Faylni ulaymiz", 'Подключаем файл', 'Connecting the file'),
    ask: [
      L3("CSS faylini tugma komponentiga ulang: yo'lini yozing", 'Подключи CSS-файл к компоненту кнопки: напиши его путь', 'Connect the CSS file to the button component: write its path'),
      L3("Endi tugmaga CSS fayldagi class nomini bering", 'Теперь дай кнопке имя класса из CSS-файла', 'Now give the button the class name from the CSS file')
    ],
    askDone: L3("Fayl ulandi, tugma oltin rangda", 'Файл подключён, кнопка золотая', 'The file is connected, the button is gold'),
    hints: [
      [L3("Ikkala fayl qaysi papkada turibdi? Fayl nomlari ustidagi yo'lga qarang.", 'В какой папке лежат оба файла? Посмотри на путь над именами файлов.', 'Which folder are both files in? Look at the path above the file names.'),
        L3("Bir papkadagi fayl yo'li nuqta va qiya chiziq bilan boshlanadi, keyin fayl nomi to'liq yoziladi.", 'Путь к файлу в той же папке начинается с точки и косой черты, дальше полное имя файла.', 'The path to a file in the same folder starts with a dot and a slash, then the full file name.'),
        L3("Yo'l: nuqta, qiya chiziq va ShopButton.css. Oxirida .css bo'lishi shart.", 'Путь: точка, косая черта и ShopButton.css. В конце обязательно .css.', 'The path: a dot, a slash and ShopButton.css. It must end with .css.')],
      [L3("CSS fayldagi qoida qaysi nom bilan boshlanyapti?", 'С какого имени начинается правило в CSS-файле?', 'What name does the rule in the CSS file start with?'),
        L3("Nuqtadan keyingi so'z class nomi. Nuqtaning o'zi className'ga yozilmaydi.", 'Слово после точки и есть имя класса. Саму точку в className не пишут.', 'The word after the dot is the class name. The dot itself is not written in className.'),
        L3("class nomi: shop-btn. Shu so'zni nuqtasiz yozing.", 'Имя класса: shop-btn. Напиши это слово без точки.', 'The class name: shop-btn. Write this word without the dot.')]
    ],
    no: {
      noDot: L3("Yo'l nuqta va qiya chiziq bilan boshlanadi.", 'Путь начинается с точки и косой черты.', 'The path starts with a dot and a slash.'),
      noExt: L3("Hechqisi yo'q! Fayl nomining oxiri yo'q, shuning uchun jsx fayli ochildi. CSS faylini to'liq nomi bilan yozing.",
        'Ничего страшного! У имени файла нет окончания, поэтому открылся файл jsx. Напиши CSS-файл полным именем.',
        'No problem! The file name has no ending, so the jsx file was opened. Write the CSS file with its full name.'),
      withName: L3("Unday emas: CSS faylidan hech narsa olmaymiz, faqat ulaymiz. Nom kerak emas.", 'Не так: из CSS-файла мы ничего не берём, только подключаем. Имя не нужно.', 'Not like that: we take nothing from the CSS file, we only connect it. No name is needed.'),
      dot: L3("Nuqta faqat CSS faylida, selektorda yoziladi. className atributiga class nomining o'zi yoziladi.",
        'Точка пишется только в CSS-файле, в селекторе. В атрибут className пишут само имя класса.',
        'The dot is written only in the CSS file, in the selector. The className attribute gets just the class name.'),
      typo: L3("Hechqisi yo'q! Bunday class CSS faylida yo'q. Nomlarni solishtirib ko'ring.", 'Ничего страшного! Такого класса в CSS-файле нет. Сравни имена.', 'No problem! There is no such class in the CSS file. Compare the names.'),
      empty: L3("Oldin yozing, keyin tekshiramiz.", 'Сначала напиши, потом проверим.', 'Write first, then we will check.'),
      cyr: L3("Kodda faqat lotin harflari ishlaydi. Klaviaturani inglizchaga o'tkazing.", 'В коде работают только латинские буквы. Переключи клавиатуру на английский.', 'Only Latin letters work in code. Switch the keyboard to English.'),
      typo2: L3("Vite bunday faylni topmadi. Fayl nomini papkadagidek, harfma-harf yozing.", 'Vite не нашёл такой файл. Напиши имя файла буква в букву, как в папке.', 'Vite did not find such a file. Write the file name letter by letter, as in the folder.'),
      caseCss: L3("Kompyuteringizda ishladi, lekin internetdagi serverda katta va kichik harf farq qiladi. Nomni papkadagidek yozing.",
        'На твоём компьютере сработало, но на сервере в интернете большие и маленькие буквы различаются. Напиши имя как в папке.',
        'It worked on your computer, but on a server on the internet big and small letters differ. Write the name as in the folder.'),
      other: L3("Unday emas: bu boshqa fayl. Tugmaning CSS faylini ulang.", 'Не так: это другой файл. Подключи CSS-файл кнопки.', 'Not like that: this is another file. Connect the button CSS file.')
    },
    ok: L3("Barakalla! Fayl ulandi, class ishladi.", 'Молодец! Файл подключён, класс сработал.', 'Well done! The file is connected, the class worked.'),
    ph: L3("yo'l", 'путь', 'path')
  },
  s4: {
    eyebrow: L3("style obyekt", 'style — объект', 'style is an object'),
    say: [
      L3("Endi topishmoq! React'da style matn emas, obyekt. Shuning uchun ikkita jingalak qavs: tashqisi JSX ichida JavaScript degani, ichkisi esa obyekt.",
        'Теперь загадка! В React style не текст, а объект. Поэтому две фигурные скобки: внешние значат JavaScript внутри JSX, а внутренние — это объект.',
        'Now the riddle! In React style is not text but an object. That is why there are two curly braces: the outer ones mean JavaScript inside JSX, and the inner ones are the object.'),
      L3("Xususiyat nomida chiziqcha bo'lmaydi: background-color o'rniga backgroundColor yozamiz, ikkinchi so'z katta harf bilan. Son esa piksel bo'ladi.",
        'В имени свойства нет чёрточки: вместо background-color пишем backgroundColor, второе слово с большой буквы. А число означает пиксели.',
        'A property name has no dash: instead of background-color we write backgroundColor, the second word with a capital letter. And a number means pixels.')
    ],
    help: [
      L3("Ikkita jingalak qavsga va backgroundColor so'ziga qarang.", 'Смотри на две фигурные скобки и на слово backgroundColor.', 'Look at the two curly braces and the word backgroundColor.'),
      L3("style obyekt qabul qiladi, nomlar chiziqchasiz, son piksel.", 'style принимает объект, имена без чёрточки, число — пиксели.', 'style takes an object, names have no dash, a number is pixels.'),
      L3("JavaScript'dagi hero obyektini esladingizmi? Bu ham xuddi shunday obyekt.", 'Помнишь объект hero в JavaScript? Это точно такой же объект.', 'Remember the hero object in JavaScript? This is exactly the same kind of object.')
    ],
    ask: L3("Kuzating: style obyekt bilan yoziladi", 'Смотри: style пишется объектом', 'Watch: style is written as an object'),
    askDone: L3("style'da ikki juft qavs: tashqisi JavaScript, ichkisi obyekt", 'У style две пары скобок: внешние — JavaScript, внутренние — объект', 'style has two pairs of braces: the outer ones are JavaScript, the inner ones are the object'),
    outer: L3("JSX ichida JavaScript", 'JavaScript внутри JSX', 'JavaScript inside JSX'),
    inner: L3("obyekt", 'объект', 'the object'),
    inCss: L3("CSS'da", 'В CSS', 'In CSS'),
    inReact: L3("React'da", 'В React', 'In React')
  },
  s5: {
    eyebrow: L3("Nima bo'ladi?", 'Что будет?', 'What will happen?'),
    ask: L3("Nima bo'ladi? Variantni tanlang", 'Что будет? Выбери вариант', 'What will happen? Pick an option'),
    askTwin: L3("Yana bitta shunaqasi: bu kod nima qiladi?", 'Ещё один похожий: что сделает этот код?', 'One more like it: what will this code do?'),
    askDone: L3("Nom chiziqchasiz, qiymat qo'shtirnoqda yoki son", 'Имя без чёрточки, значение в кавычках или число', 'The name has no dash, the value is in quotes or a number'),
    right: L3("To'ppa-to'g'ri! style obyektini yaxshi tushundingiz.", 'В точку! Объект style теперь тебе понятен.', 'Spot on! You understand the style object well.'),
    no: L3("Xususiyat nomiga qarang: chiziqcha bormi? Qiymat qanaqa?", 'Посмотри на имя свойства: есть чёрточка? А какое значение?', 'Look at the property name: is there a dash? And what is the value?'),
    opt: {
      ov: L3("Vite plashkasi", 'Плашка Vite', 'A Vite overlay'),
      red: L3("Yozuv qizil", 'Текст красный', 'The text is red'),
      blue: L3("Yozuv ko'k", 'Текст синий', 'The text is blue'),
      gold: L3("Fon oltin rangda", 'Фон золотой', 'The background is gold'),
      big: L3("Yozuv katta", 'Текст крупный', 'The text is big'),
      small: L3("Yozuv kichik", 'Текст мелкий', 'The text is small'),
      same: L3("Hech narsa o'zgarmadi", 'Ничего не изменилось', 'Nothing changed')
    }
  },
  s6: {
    eyebrow: L3("Ma'lumotdan stil", 'Стиль из данных', 'Style from data'),
    say: [
      L3("style qachon kerak? Mana, qahramonlar ostida kuch chizig'i. Uning uzunligi kuchga bog'liq: to'qson foiz, oltmish foiz.",
        'Когда нужен style? Вот под героями полоска силы. Её длина зависит от силы: девяносто процентов, шестьдесят процентов.',
        'When do we need style? Here is a power bar under the heroes. Its length depends on power: ninety percent, sixty percent.'),
      L3("Kengligini style bilan beramiz: kuchga foiz belgisini qo'shamiz. Kuch o'zgarsa, chiziq o'zi o'zgaradi.",
        'Ширину даём через style: к силе прибавляем знак процента. Изменится сила — полоска изменится сама.',
        'We give the width with style: we add a percent sign to the power. When the power changes, the bar changes by itself.'),
      L3("Qoida oddiy: umumiy ko'rinish CSS faylida, ma'lumotga bog'liq qiymat esa style ichida.",
        'Правило простое: общий вид — в CSS-файле, а значение, которое зависит от данных, — в style.',
        'The rule is simple: the common look goes in the CSS file, and a value that depends on data goes in style.')
    ],
    help: [
      L3("Chiziqlarning uzunligiga va width qiymatiga qarang.", 'Смотри на длину полосок и на значение width.', 'Look at the length of the bars and the width value.'),
      L3("style ma'lumotdan keladigan qiymatlar uchun qulay.", 'style удобен для значений, которые приходят из данных.', 'style is handy for values that come from data.'),
      L3("O'yindagi jon chizig'i kabi: jon kamaysa, chiziq qisqaradi.", 'Как полоска жизни в игре: жизни меньше — полоска короче.', 'Like a health bar in a game: less health, shorter bar.')
    ],
    ask: L3("Kuzating: chiziq kuchga qarab o'zgaradi", 'Смотри: полоска меняется по силе', 'Watch: the bar changes with the power'),
    askDone: L3("Umumiy ko'rinish CSS faylida, ma'lumotdan keladigani style ichida", 'Общий вид — в CSS-файле, то, что из данных, — в style', 'The common look is in the CSS file, what comes from data is in style'),
    ruleCss: L3("CSS fayli: balandlik, rang, burchak", 'CSS-файл: высота, цвет, углы', 'CSS file: height, color, corners'),
    ruleStyle: L3("style: kenglik kuchdan", 'style: ширина из силы', 'style: width from power')
  },
  s7: {
    eyebrow: L3("Kuch chizig'i", 'Полоска силы', 'The power bar'),
    ask: [
      L3("Chiziq kengligini kuchdan foizda bering", 'Задай ширину полоски из силы в процентах', 'Set the bar width from the power in percent'),
      L3("Endi chiziqqa oltin rangli fon bering: xususiyat nomini yozing", 'Теперь дай полоске золотой фон: напиши имя свойства', 'Now give the bar a gold background: write the property name')
    ],
    askDone: L3("Har bir chiziq o'z kuchida va oltin rangda", 'Каждая полоска по своей силе и золотая', 'Every bar matches its power and is gold'),
    hints: [
      [L3("Kuch qaysi qutida keladi? Funksiya qavsiga qarang.", 'В какой коробке приходит сила? Посмотри в скобки функции.', 'Which box does the power come in? Look in the function brackets.'),
        L3("power qutisiga foiz belgisini qo'shtirnoqda qo'shamiz.", 'К коробке power прибавляем знак процента в кавычках.', 'We add a percent sign in quotes to the power box.'),
        L3("Yozing: power, keyin plyus va qo'shtirnoqdagi foiz belgisi.", 'Напиши: power, потом плюс и знак процента в кавычках.', 'Write: power, then plus and the percent sign in quotes.')],
      [L3("CSS'da fon rangi qaysi xususiyat bilan beriladi?", 'Каким свойством в CSS задаётся цвет фона?', 'Which property sets the background color in CSS?'),
        L3("background-color'ni React tilida yozing: chiziqchani olib tashlang.", 'Запиши background-color на языке React: убери чёрточку.', 'Write background-color the React way: remove the dash.'),
        L3("Ikkinchi so'z katta harf bilan: backgroundColor.", 'Второе слово с большой буквы: backgroundColor.', 'The second word with a capital letter: backgroundColor.')]
    ],
    no: {
      px: L3("Son piksel bo'lib qoldi. Foiz belgisini qo'shing.", 'Число стало пикселями. Добавь знак процента.', 'The number became pixels. Add the percent sign.'),
      text: L3("Hechqisi yo'q! Qo'shtirnoq ichida bu oddiy matn bo'lib qoldi. power qutisini qo'shtirnoqdan tashqarida yozing.",
        'Ничего страшного! В кавычках это стало обычным текстом. Напиши коробку power вне кавычек.',
        'No problem! Inside quotes this became plain text. Write the power box outside the quotes.'),
      byHand: L3("Unday emas: son qo'lda yozildi, endi hamma chiziq bir xil.", 'Не так: число написано вручную, теперь все полоски одинаковые.', 'Not like that: the number is written by hand, now every bar is the same.'),
      dash: L3("Nomda chiziqcha bo'lmaydi. Ikkinchi so'zni katta harf bilan yozing.", 'В имени не бывает чёрточки. Напиши второе слово с большой буквы.', 'A name has no dash. Write the second word with a capital letter.'),
      empty: L3("Oldin yozing, keyin tekshiramiz.", 'Сначала напиши, потом проверим.', 'Write first, then we will check.'),
      cyr: L3("Kodda faqat lotin harflari ishlaydi. Klaviaturani inglizchaga o'tkazing.", 'В коде работают только латинские буквы. Переключи клавиатуру на английский.', 'Only Latin letters work in code. Switch the keyboard to English.'),
      syntax: L3("Hechqisi yo'q! Kod yozilishida nimadir tushib qoldi: plashkaga qarang, u qaysi joyni ko'rsatyapti?", 'Ничего страшного! В записи кода что-то пропало: посмотри на плашку, какое место она показывает?', 'No problem! Something is missing in how the code is written: look at the overlay, which spot does it point to?'),
      ref: L3("Bunday quti yo'q. Funksiya qavsidagi nomni harfma-harf yozing.", 'Такой коробки нет. Напиши имя из скобок функции буква в букву.', 'There is no such box. Write the name from the function brackets letter by letter.'),
      other: L3("Unday emas: chiziq kuchga mos kelmadi. Kenglik kuchdan va foizda bo'lsin.", 'Не так: полоска не совпала с силой. Ширина должна быть из силы и в процентах.', 'Not like that: the bar did not match the power. The width must come from the power and be in percent.'),
      case7: L3("Nom kichik harflar bilan yozildi, brauzer uni tanimadi. Ikkinchi so'z katta harf bilan boshlanadi.", 'Имя написано маленькими буквами, браузер его не узнал. Второе слово начинается с большой буквы.', 'The name is written in small letters, the browser did not recognise it. The second word starts with a capital letter.'),
      color7: L3("Unday emas: bu xususiyat fonni emas, yozuv rangini o'zgartiradi. Chiziqda esa yozuv yo'q.", 'Не так: это свойство меняет не фон, а цвет текста. А на полоске текста нет.', 'Not like that: this property changes the text color, not the background. And the bar has no text.')
    },
    okQuoted: L3("Ishladi! Lekin konsolda ogohlantirish chiqdi: React backgroundColor yozuvini kutadi. Chiziqchasiz, katta harf bilan yozamiz.",
      'Сработало! Но в консоли появилось предупреждение: React ждёт запись backgroundColor. Пишем без чёрточки, с большой буквы.',
      'It worked! But a warning appeared in the console: React expects backgroundColor. We write it without a dash, with a capital letter.'),
    ok: L3("Barakalla! Har bir qahramonning chizig'i o'z kuchida.", 'Молодец! Полоска каждого героя — по его силе.', 'Well done! Each hero bar matches their own power.'),
    ok2: L3("Ajoyib! Chiziqlar endi oltin rangda.", 'Отлично! Полоски теперь золотые.', 'Great! The bars are gold now.')
  },
  s8: {
    eyebrow: L3("Topib tuzating", 'Найди и почини', 'Find and fix'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и почини', 'Tap the broken line and fix it'),
    askFix: L3("Endi to'g'ri tuzatishni tanlang", 'Теперь выбери верное исправление', 'Now pick the right fix'),
    askDone: L3("Uchala tugma ham tuzatildi", 'Все три кнопки починены', 'All three buttons are fixed'),
    r: [
      {},
      {},
      { say: L3("Class bor, qoida bor, lekin tugma oddiy. Qizil oyna ham yo'q. Nimasi yetishmayapti?",
        'Класс есть, правило есть, но кнопка обычная. И красного окна нет. Чего не хватает?',
        'There is a class, there is a rule, but the button is plain. And there is no red window. What is missing?') }
    ],
    hints: [
      L3("Sahifaga qarang: oppoqmi, plashka bormi yoki tugma shunchaki oddiymi?", 'Посмотри на страницу: белая, есть плашка или кнопка просто обычная?', 'Look at the page: is it white, is there an overlay, or is the button just plain?'),
      L3("style qatoriga yoki fayl tepasiga qarang: nima yetishmayapti yoki ortiqcha?", 'Посмотри на строку со style или на верх файла: чего не хватает или что лишнее?', 'Look at the style line or the top of the file: what is missing or extra?')
    ],
    last: [
      L3("Uchinchi qatordagi style matn bo'lib yozilgan. Unga obyekt kerak: ikkita jingalak qavs.", 'Style в третьей строке записан текстом. Ему нужен объект: две фигурные скобки.', 'The style on line three is written as text. It needs an object: two curly braces.'),
      L3("Uchinchi qatordagi nomda chiziqcha bor. Uni React tilida yozing.", 'В имени в третьей строке есть чёрточка. Запиши его на языке React.', 'The name on line three has a dash. Write it the React way.'),
      L3("Birinchi qatorda CSS fayli ulanmagan. Shu bo'sh joyni bosing.", 'В первой строке CSS-файл не подключён. Нажми это пустое место.', 'On line one the CSS file is not connected. Tap that empty spot.')
    ],
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      fix: L3("Unday emas: sahifaga qarang, hali tuzalmadi. Boshqa variantni sinang.", 'Не так: посмотри на страницу, ещё не починилось. Попробуй другой вариант.', 'Not like that: look at the page, it is not fixed yet. Try another option.')
    },
    ok: L3("Barakalla! Bu ham chiroyli bo'ldi.", 'Молодец! И это стало красиво.', 'Well done! This one looks nice too.'),
    ghost: L3("bu yerda qator yo'q", 'здесь нет строки', 'no line here')
  },
  s9: {
    eyebrow: L3("O'z tugmangiz", 'Своя кнопка', 'Your own button'),
    say: [
      L3("Endi o'z tugmangizni bezang! CSS qoidasiga fon rangini yozing, tugmaga class bering va style bilan yozuv o'lchamini bering.",
        'Теперь укрась свою кнопку! Напиши в правило CSS цвет фона, дай кнопке class и задай через style размер текста.',
        'Now decorate your own button! Write a background color in the CSS rule, give the button a class and set the text size with style.')
    ],
    ask: L3("Fon rangi, class va yozuv o'lchamini yozing", 'Напиши цвет фона, class и размер текста', 'Write the background color, the class and the text size'),
    askDone: L3("Tugma tayyor: o'z rangi va o'z o'lchami bilan", 'Кнопка готова: со своим цветом и своим размером', 'The button is ready: with its own color and size'),
    hints: [
      L3("Uchta joy bor: CSS faylidagi rang, tugmadagi class va style ichidagi son.", 'Три места: цвет в CSS-файле, class у кнопки и число в style.', 'Three spots: the color in the CSS file, the class on the button and the number in style.'),
      L3("Rang inglizcha nom bilan yoziladi. class CSS selektoridagi nom, faqat nuqtasiz. O'lcham esa qo'shtirnoqsiz son.", 'Цвет пишется английским словом. class — имя из селектора CSS, только без точки. А размер — число без кавычек.', 'The color is an English word. The class is the name from the CSS selector, just without the dot. And the size is a number without quotes.'),
      L3("Masalan: orange, my-btn va 22.", 'Например: orange, my-btn и 22.', 'For example: orange, my-btn and 22.')
    ],
    no: {
      classMiss: L3("Tugmadagi class CSS fayldagi bilan bir xil emas.", 'Класс у кнопки не совпадает с классом в CSS-файле.', 'The class on the button is not the same as the one in the CSS file.'),
      sizeText: L3("Hechqisi yo'q! O'lchamni son bilan yozing, qo'shtirnoqsiz.", 'Ничего страшного! Напиши размер числом, без кавычек.', 'No problem! Write the size as a number, without quotes.'),
      empty: L3("Uchala joyni ham to'ldiring, keyin saqlaymiz.", 'Заполни все три места, потом сохраним.', 'Fill in all three spots, then we will save.'),
      cyr: L3("Kodda faqat lotin harflari ishlaydi. Klaviaturani inglizchaga o'tkazing.", 'В коде работают только латинские буквы. Переключи клавиатуру на английский.', 'Only Latin letters work in code. Switch the keyboard to English.'),
      colorBad: L3("Brauzer bunday rangni tanimadi. CSS'dagi inglizcha rang nomini yozing.", 'Браузер не узнал такой цвет. Напиши английское название цвета из CSS.', 'The browser did not recognise this color. Write an English color name from CSS.'),
      sizeOdd: L3("Bunday o'lchamda yozuv yaxshi ko'rinmaydi. O'n ikkidan qirqqacha son yozing.", 'При таком размере текст плохо видно. Напиши число от двенадцати до сорока.', 'At this size the text is hard to see. Write a number from twelve to forty.'),
      syntax: L3("Kod yozilishida nimadir tushib qoldi: plashkaga qarang.", 'В записи кода что-то пропало: посмотри на плашку.', 'Something is missing in how the code is written: look at the overlay.'),
      other: L3("Unday emas: tugmani yana bir ko'zdan kechiring.", 'Не так: посмотри на кнопку ещё раз.', 'Not like that: look over the button once more.')
    },
    ok: L3("Ajoyib! Tugmangiz o'z rangida.", 'Отлично! Твоя кнопка в своём цвете.', 'Great! Your button is in its own color.'),
    checks: [
      L3("CSS fayli ulangan", 'CSS-файл подключён', 'The CSS file is connected'),
      L3("class bir xil", 'class совпадает', 'The class matches'),
      L3("O'lcham son", 'Размер — число', 'The size is a number'),
      L3("Tugma ko'rinyapti", 'Кнопка видна', 'The button is visible')
    ],
    phColor: L3("rang", 'цвет', 'color'),
    phCls: L3("class", 'class', 'class'),
    phSize: L3("son", 'число', 'number')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, style HTML'dagidek yoziladi degandim? Adashibman! React'da style obyekt: ikkita jingalak qavs, nomlar chiziqchasiz.",
        'Помнишь, я говорил, что style пишется как в HTML? Я ошибся! В React style — объект: две фигурные скобки, имена без чёрточки.',
        'Remember, I said style is written like in HTML? I was wrong! In React style is an object: two curly braces, names without a dash.'),
      L3("Umumiy ko'rinishni CSS fayliga yozamiz va import bilan ulaymiz. Ma'lumotga bog'liq qiymatni esa style bilan beramiz.",
        'Общий вид пишем в CSS-файл и подключаем через import. А значение, которое зависит от данных, даём через style.',
        'We write the common look in a CSS file and connect it with import. And a value that depends on data we give with style.'),
      L3("CSS'ni komponentning o'zi ichiga yozib bo'lsa-chi? Bunga maxsus kutubxona bor. Keyingi darsda styled-components bilan tanishamiz!",
        'А что, если писать CSS прямо внутри компонента? Для этого есть особая библиотека. На следующем уроке познакомимся со styled-components!',
        'What if we could write CSS right inside the component? There is a special library for that. In the next lesson we will meet styled-components!')
    ],
    ask: L3("Darsni yakunlang", 'Заверши урок', 'Finish the lesson'),
    roles: {
      imp: L3("import CSS fayl", 'import CSS-файла', 'import a CSS file'),
      cls: L3('className', 'className', 'className'),
      obj: L3("style obyekt", 'style — объект', 'style object'),
      camel: L3('camelCase', 'camelCase', 'camelCase')
    }
  }
};
