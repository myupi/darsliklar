// Тексты Урока 11 курса React «Styled Components». Узбекский — дословно из docs/resheniya-react/urok-11.md (раздел 3), русский
// и английский — тем же смыслом. Сверх решения (печатное и подсказки): eyebrow, askWait, askDone, ask показов S2, S5, S7,
// askTwin и подписи вариантов S4, заметка о шаблоне S2, подписи «&» и «:hover» S5, s3.no.empty / cyr / big / notTag / other / dotted /
// bg / other2, s6.no.order, s8.askFix / no.fix / ghost / last, s9.no.empty / cyr / tag / name / notCss / semi / hoverBrace /
// hoverEmpty / syntax / tick, карточки и чек-лист S9, плашки итога; подсказки S3, S6, S8, S9.
const C = {
  s1: {
    eyebrow: L3("Ikkita title", 'Два title', 'Two titles'),
    say: [
      L3("Yana ko'rishdik! Kartochka uchun HeroCard.css faylida title degan class bor: yashil sarlavha. Panel uchun ham title degan class yozdim: qizil va katta.",
        'Снова встретились! Для карточки в файле HeroCard.css есть class по имени title: зелёный заголовок. Для панели я тоже написал class title: красный и большой.',
        'We meet again! For the card, the file HeroCard.css has a class called title: a green heading. For the panel I also wrote a class called title: red and big.'),
      L3("O'ylashimcha, HeroCard.css faqat HeroCard komponentiga tegadi. Qani, «Saqlash»ni bosing-chi.",
        'Думаю, HeroCard.css касается только компонента HeroCard. Ну-ка, нажми «Сохранить».',
        'I think HeroCard.css only touches the HeroCard component. Come on, press «Save».'),
      L3("Voy, qahramonlarning ismlari ham qizil va ulkan bo'ldi! Ikkita title class'i to'qnashib ketdi. Buni qanday hal qilamiz? Hozir ko'ramiz.",
        'Ой, имена героев тоже стали красными и огромными! Два класса title столкнулись. Как это решить? Сейчас увидим.',
        "Oops, the heroes' names turned red and huge too! The two title classes clashed. How do we solve this? We will see now.")
    ],
    askWait: L3("Kuzating: Kodi panelni ulayapti", 'Смотри: Коди подключает панель', 'Watch: Kodi is connecting the panel'),
    ask: L3("«Saqlash»ni bosing", 'Нажми «Сохранить»', 'Press «Save»'),
    askDone: L3("Topishmoq: komponentning CSS fayli faqat o'ziga ta'sir qiladimi?", 'Загадка: CSS-файл компонента действует только на него?', "Riddle: does a component's CSS file affect only that component?")
  },
  s2: {
    eyebrow: L3("Styled komponent", 'Styled-компонент', 'A styled component'),
    say: [
      L3("Javob: yo'q, CSS'dagi class butun saytga ta'sir qiladi. Shuning uchun styled-components kutubxonasi bor. Uni ikkinchi terminalda o'rnatamiz.",
        'Ответ: нет, class из CSS действует на весь сайт. Поэтому есть библиотека styled-components. Установим её во втором терминале.',
        'The answer: no, a CSS class affects the whole site. That is why there is the styled-components library. We will install it in the second terminal.'),
      L3("Endi styled'ni import qilamiz va Title komponentini yasaymiz: styled nuqta h2, keyin teskari qo'shtirnoq ichida oddiy CSS.",
        'Теперь импортируем styled и делаем компонент Title: styled точка h2, потом в обратных кавычках обычный CSS.',
        'Now we import styled and make the Title component: styled dot h2, then ordinary CSS inside backticks.'),
      L3("Elements oynasiga qarang: tegga g'alati, takrorlanmaydigan class berildi. Shuning uchun boshqa CSS bilan to'qnashmaydi. Ismlar yashil, panel qizil!",
        'Посмотри в окно Elements: тегу дали странный, неповторимый class. Поэтому он не сталкивается с другим CSS. Имена зелёные, панель красная!',
        'Look at the Elements window: the tag got a strange, unique class. That is why it does not clash with other CSS. The names are green, the panel is red!')
    ],
    help: [
      L3("styled nuqta h2 qatoriga va Elements'dagi g'alati class'ga qarang.", 'Смотри на строку styled точка h2 и на странный class в Elements.', 'Look at the styled dot h2 line and at the strange class in Elements.'),
      L3("Styled komponent o'z stili bilan keladi, uning class'i takrorlanmaydi.", 'Styled-компонент приходит со своим стилем, его class не повторяется.', 'A styled component comes with its own style, and its class never repeats.'),
      L3("Har bir o'quvchining formasida o'z ismi yozilgandek: adashtirib bo'lmaydi.", 'Как будто на форме каждого ученика написано его имя: не перепутаешь.', "It is as if each student's uniform had their own name on it: you cannot mix them up.")
    ],
    ask: L3("Kuzating: Kodi styled-components'ni o'rnatyapti", 'Смотри: Коди ставит styled-components', 'Watch: Kodi is installing styled-components'),
    askDone: L3("Styled komponentning class'i o'ziga xos: to'qnashuv yo'q", 'У styled-компонента свой неповторимый class: столкновения нет', 'A styled component has its own unique class: no clash'),
    tpl: L3("Teskari qo'shtirnoqdagi CSS styled'ga beriladi: shunday qilib styled CSS'ni oladi.", 'CSS в обратных кавычках отдаётся styled: так styled получает CSS.', 'The CSS in backticks is handed to styled: this is how styled gets the CSS.')
  },
  s3: {
    eyebrow: L3("Title'ni yasaymiz", 'Делаем Title', 'Making Title'),
    ask: [
      L3("Title bo'lim uchun kichik sarlavha bo'lsin: nuqtadan keyin teg nomini yozing", 'Пусть Title будет маленьким заголовком раздела: после точки напиши имя тега', 'Let Title be a small heading for a section: write the tag name after the dot'),
      L3("Endi sarlavha rangini yashil qiling: xususiyat nomini yozing", 'Теперь сделай заголовок зелёным: напиши имя свойства', 'Now make the heading green: write the property name')
    ],
    askDone: L3("Sarlavha yashil, panel esa qizil", 'Заголовок зелёный, а панель красная', 'The heading is green, and the panel is red'),
    hints: [
      [L3("HTML kursini eslang: qaysi teg kichik sarlavha edi?", 'Вспомни курс HTML: какой тег был маленьким заголовком?', 'Remember the HTML course: which tag was a small heading?'),
        L3("Nuqtadan keyin teg nomi kichik harflar bilan, burchakli qavslarsiz yoziladi.", 'После точки имя тега пишут маленькими буквами, без угловых скобок.', 'After the dot the tag name is written in small letters, without angle brackets.'),
        L3("Teg nomi: h2. Shuni nuqtadan keyin yozing.", 'Имя тега: h2. Напиши его после точки.', 'The tag name: h2. Write it after the dot.')],
      [L3("CSS'da yozuv rangi qaysi xususiyat bilan beriladi?", 'Каким свойством в CSS задают цвет текста?', 'Which property sets the text colour in CSS?'),
        L3("Teskari qo'shtirnoq ichida oddiy CSS, xuddi CSS faylidagidek.", 'В обратных кавычках обычный CSS, как в CSS-файле.', 'Inside the backticks is ordinary CSS, just like in a CSS file.'),
        L3("Xususiyat nomi: color. Shuni ikki nuqtadan oldin yozing.", 'Имя свойства: color. Напиши его перед двоеточием.', 'The property name: color. Write it before the colon.')]
    ],
    no: {
      upper: L3("Bu yerda HTML tegining nomi yoziladi, u kichik harflar bilan.", 'Здесь пишется имя тега HTML, оно маленькими буквами.', 'The HTML tag name goes here, and it is in small letters.'),
      angle: L3("Hechqisi yo'q! Burchakli qavslar kerak emas, faqat teg nomi.", 'Ничего страшного! Угловые скобки не нужны, только имя тега.', 'No problem! No angle brackets are needed, just the tag name.'),
      notCss: L3("Unday emas: teskari qo'shtirnoq ichida oddiy CSS yoziladi. CSS'da yozuv rangi bitta so'z: color.", 'Не так: в обратных кавычках пишется обычный CSS. В CSS цвет текста — одно слово: color.', 'Not like that: ordinary CSS is written inside the backticks. In CSS the text colour is one word: color.'),
      quoted: L3("CSS'da xususiyat nomi qo'shtirnoqsiz yoziladi.", 'В CSS имя свойства пишется без кавычек.', 'In CSS a property name is written without quotes.'),
      empty: L3("Oldin yozing, keyin tekshiramiz.", 'Сначала напиши, потом проверим.', 'Write first, then we will check.'),
      cyr: L3("Kodda faqat lotin harflari ishlaydi. Klaviaturani inglizchaga o'tkazing.", 'В коде работают только латинские буквы. Переключи клавиатуру на английский.', 'Only Latin letters work in code. Switch the keyboard to English.'),
      big: L3("Bu asosiy sarlavha bo'ldi. Bo'lim uchun kichik sarlavha kerak.", 'Это получился главный заголовок. Для раздела нужен маленький заголовок.', 'That is the main heading. A section needs a small heading.'),
      notTag: L3("Bunday HTML tegi yo'q, shuning uchun styled uni tanimadi. Konsolga qarang.", 'Такого тега HTML нет, поэтому styled его не узнал. Посмотри в консоль.', 'There is no such HTML tag, so styled did not recognise it. Look at the console.'),
      other: L3("Bu boshqa teg. Bo'lim uchun kichik sarlavha kerak.", 'Это другой тег. Для раздела нужен маленький заголовок.', 'That is a different tag. A section needs a small heading.'),
      dotted: L3("Nuqta allaqachon yozilgan. Faqat teg nomini yozing.", 'Точка уже написана. Напиши только имя тега.', 'The dot is already written. Write only the tag name.'),
      bg: L3("Bu fon rangi bo'ldi. Bizga yozuv rangi kerak.", 'Это получился цвет фона. Нам нужен цвет текста.', 'That became the background colour. We need the text colour.'),
      other2: L3("Unday emas: sarlavha yozuvi yashil bo'lishi kerak.", 'Не так: текст заголовка должен быть зелёным.', 'Not like that: the heading text has to be green.')
    },
    ok: L3("Barakalla! Sarlavha yashil, boshqalarga esa tegmaydi.", 'Молодец! Заголовок зелёный, а других не трогает.', 'Well done! The heading is green, and it does not touch the others.'),
    ph: L3("teg", 'тег', 'tag'),
    ph2: L3("xususiyat", 'свойство', 'property')
  },
  s4: {
    eyebrow: L3("Nima chiqadi?", 'Что получится?', 'What will happen?'),
    ask: L3("Nima chiqadi? Variantni tanlang", 'Что получится? Выбери вариант', 'What will happen? Pick an option'),
    askTwin: L3("Yana bittasi: bu kod nima chiqaradi?", 'Ещё один: что выведет этот код?', 'One more: what will this code show?'),
    askDone: L3("Styled komponent nomi katta harf bilan", 'Имя styled-компонента — с большой буквы', 'A styled component name starts with a capital letter'),
    right: L3("To'ppa-to'g'ri! Styled komponent ham komponent: nomi katta harf bilan.", 'В точку! Styled-компонент тоже компонент: имя с большой буквы.', 'Spot on! A styled component is a component too: its name starts with a capital letter.'),
    r: [
      { opt: L3("Ism sahifada yo'q, u brauzer varag'iga chiqib ketdi.", 'Имени на странице нет, оно ушло на вкладку браузера.', 'The name is not on the page, it went to the browser tab.'),
        why: L3("Kichik harfli title bu HTML'ning o'z tegi: u varaq nomini yozadi.", 'title с маленькой буквы — это собственный тег HTML: он пишет название вкладки.', 'A lowercase title is an HTML tag of its own: it writes the tab name.') }
    ],
    no: L3("Nom katta harf bilanmi? Teg ichida nima turibdi?", 'Имя с большой буквы? Что стоит внутри тега?', 'Is the name capitalised? What is inside the tag?'),
    opt: {
      green: L3("Yashil ism sahifada", 'Зелёное имя на странице', 'A green name on the page'),
      red: L3("Qizil ism sahifada", 'Красное имя на странице', 'A red name on the page'),
      plain: L3("Oddiy qora ism", 'Обычное чёрное имя', 'A plain black name'),
      white: L3("Oq sahifa, konsolda xato", 'Белая страница, ошибка в консоли', 'A white page, an error in the console'),
      goldBtn: L3("Oltin fonli tugma", 'Кнопка с золотым фоном', 'A button with a gold background'),
      goldSpan: L3("Oltin fonli yozuv, tugma emas", 'Текст с золотым фоном, не кнопка', 'Text with a gold background, not a button'),
      text: L3("Oddiy yozuv, tugma emas", 'Обычный текст, не кнопка', 'Plain text, not a button')
    }
  },
  s5: {
    eyebrow: L3("&:hover", '&:hover', '&:hover'),
    say: [
      L3("Styled ichida hover ham yoziladi. Ampersand belgisi shu tugmaning o'zi degani. Undan keyin ikki nuqta va hover.",
        'Внутри styled пишется и hover. Знак амперсанд означает саму эту кнопку. После него двоеточие и hover.',
        'Inside styled you can write hover too. The ampersand sign means this very button. After it come a colon and hover.'),
      L3("Sichqoncha tugmaga keldi va tugma biroz kattalashdi. CSS kursidagi transform shu yerda ham ishlaydi.",
        'Мышка навелась на кнопку, и кнопка чуть выросла. transform из курса CSS работает и здесь.',
        'The mouse came onto the button and the button grew a little. The transform from the CSS course works here too.')
    ],
    help: [
      L3("Ampersand belgisiga va tugma kattalashishiga qarang.", 'Смотри на знак амперсанд и на то, как кнопка растёт.', 'Look at the ampersand sign and at how the button grows.'),
      L3("Ampersand komponentning o'zini bildiradi, hover esa sichqoncha ustida bo'lganini.", 'Амперсанд означает сам компонент, а hover — что мышка над ним.', 'The ampersand means the component itself, and hover means the mouse is over it.'),
      L3("Tugma sizga «meni bos» deb qo'l silkitgandek.", 'Как будто кнопка машет тебе: «нажми меня».', 'As if the button waves at you: «press me».')
    ],
    ask: L3("Kuzating: sichqoncha tugmaga keladi", 'Смотри: мышка наводится на кнопку', 'Watch: the mouse moves onto the button'),
    askDone: L3("&:hover ichidagi qoida sichqoncha ustida bo'lganda ishlaydi", 'Правило внутри &:hover работает, когда мышка над кнопкой', 'The rule inside &:hover works when the mouse is over the button'),
    amp: L3("shu tugmaning o'zi", 'сама эта кнопка', 'this very button'),
    hov: L3("sichqoncha ustida", 'мышка сверху', 'the mouse is over it')
  },
  s6: {
    eyebrow: L3("Do'kon tugmasi", 'Кнопка лавки', 'The shop button'),
    ask: L3("Do'kon tugmasini bo'laklardan tartib bilan yig'ing", 'Собери кнопку лавки из кусочков по порядку', 'Build the shop button from the pieces in order'),
    askDone: L3("Tugma tayyor: sichqonchani olib keling", 'Кнопка готова: наведи мышку', 'The button is ready: move the mouse onto it'),
    hints: [
      L3("Kod qaysi qatordan boshlanadi? Oldin komponent nomi va styled keladi.", 'С какой строки начинается код? Сначала идут имя компонента и styled.', 'Which line does the code start with? First come the component name and styled.'),
      L3("Keyin oddiy CSS qatorlari, so'ng ampersand bilan hover, oxirida teskari qo'shtirnoq.", 'Потом строки обычного CSS, затем hover с амперсандом, в конце обратная кавычка.', 'Then the ordinary CSS lines, then hover with the ampersand, and the backtick at the end.'),
      L3("Yonib turgan bo'lakni bosing: u navbatdagisi.", 'Нажми светящийся кусочек: он следующий.', 'Press the glowing piece: it is the next one.')
    ],
    no: {
      camel: L3("Bu style obyektidagi yozuv. Styled ichida oddiy CSS yoziladi.", 'Это запись из объекта style. Внутри styled пишется обычный CSS.', 'That is how the style object writes it. Inside styled, ordinary CSS is written.'),
      noAmp: L3("Hechqisi yo'q! Ampersandsiz hover tugmaning o'ziga tegmaydi.", 'Ничего страшного! Без амперсанда hover не касается самой кнопки.', 'No problem! Without the ampersand, hover does not touch the button itself.'),
      upper: L3("Unday emas: nuqtadan keyin kichik harfli teg nomi yoziladi.", 'Не так: после точки пишется имя тега маленькими буквами.', 'Not like that: after the dot comes the tag name in small letters.'),
      order: L3("Bu bo'lak to'g'ri, lekin hozir emas. Kodni tepadan pastga qarab yig'amiz.", 'Этот кусочек верный, но не сейчас. Собираем код сверху вниз.', 'This piece is right, but not now. We build the code from top to bottom.')
    },
    ok: L3("Juda zo'r! Sichqonchani olib keling: tugma kattalashadi.", 'Очень круто! Наведи мышку: кнопка вырастет.', 'Really great! Move the mouse onto it: the button grows.')
  },
  s7: {
    eyebrow: L3("Katta tugma", 'Большая кнопка', 'A big button'),
    say: [
      L3("Katta tugma kerak bo'lsa, uni boshidan yozmaymiz. styled qavs ichida ShopButton deymiz va faqat yangi o'lchamni qo'shamiz.",
        'Если нужна большая кнопка, мы не пишем её с нуля. Пишем styled и в скобках ShopButton и добавляем только новый размер.',
        'If we need a big button, we do not write it from scratch. We write styled with ShopButton in brackets and add only the new size.'),
      L3("Bu safar nuqta emas, qavs: chunki ichida HTML tegi emas, bizning komponentimiz turibdi. Oltin rang ham, hover ham meros bo'lib o'tdi.",
        'На этот раз не точка, а скобки: потому что внутри не тег HTML, а наш компонент. И золотой цвет, и hover перешли по наследству.',
        'This time not a dot but brackets: because inside is not an HTML tag but our component. Both the gold colour and the hover were inherited.')
    ],
    help: [
      L3("styled qavs ichidagi ShopButton'ga va yangi font-size qatoriga qarang.", 'Смотри на ShopButton в скобках у styled и на новую строку font-size.', 'Look at ShopButton in the brackets of styled and at the new font-size line.'),
      L3("Tayyor styled komponentdan yangi versiya yasash mumkin.", 'Из готового styled-компонента можно сделать новую версию.', 'You can make a new version from a ready styled component.'),
      L3("Telefoningizga yangi g'ilof kiydirgandek: telefon o'sha, ko'rinishi yangi.", 'Как надеть на телефон новый чехол: телефон тот же, вид новый.', 'Like putting a new case on your phone: the same phone, a new look.')
    ],
    ask: L3("Kuzating: Kodi katta tugma yasayapti", 'Смотри: Коди делает большую кнопку', 'Watch: Kodi is making a big button'),
    askDone: L3("styled qavs ichida tayyor komponent bilan: yangi versiya", 'styled со скобками и готовым компонентом: новая версия', 'styled with a ready component in brackets: a new version')
  },
  s8: {
    eyebrow: L3("Topib tuzating", 'Найди и почини', 'Find and fix'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и почини её', 'Press the broken line and fix it'),
    askFix: L3("Endi to'g'ri tuzatishni tanlang", 'Теперь выбери верное исправление', 'Now pick the right fix'),
    askDone: L3("Uchala xato ham tuzatildi", 'Все три ошибки исправлены', 'All three bugs are fixed'),
    hints: [
      L3("Sahifaga va konsolga qarang: nima buzilgan?", 'Посмотри на страницу и в консоль: что сломано?', 'Look at the page and the console: what is broken?'),
      L3("Xato turgan qatorni toping va bosing.", 'Найди строку с ошибкой и нажми её.', 'Find the line with the bug and press it.')
    ],
    last: [
      L3("Konsol styled'ni tanimayapti: tepada import yo'q. Bo'sh qatorni bosing.", 'Консоль не знает styled: наверху нет import. Нажми пустую строку.', 'The console does not know styled: there is no import at the top. Press the empty line.'),
      L3("Tugma oltin emas: CSS qatoridagi xususiyat nomiga qarang.", 'Кнопка не золотая: посмотри на имя свойства в строке CSS.', 'The button is not gold: look at the property name in the CSS line.'),
      L3("Sahifada do'kon tugmasi emas, noma'lum teg: tegdagi birinchi harfga qarang.", 'На странице не кнопка лавки, а незнакомый тег: посмотри на первую букву тега.', 'The page shows an unknown tag, not the shop button: look at the first letter of the tag.')
    ],
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      fix: L3("Hechqisi yo'q! Sahifaga qarang: hali ham ishlamayapti. Boshqasini tanlang.", 'Ничего страшного! Посмотри на страницу: всё ещё не работает. Выбери другое.', 'No problem! Look at the page: it still does not work. Pick another one.')
    },
    ok: L3("Barakalla! Bu ham tuzaldi.", 'Молодец! И это починено.', 'Well done! This one is fixed too.'),
    ghost: L3("bu yerda qator yo'q", 'здесь нет строки', 'there is no line here')
  },
  s9: {
    eyebrow: L3("O'z komponentingiz", 'Свой компонент', 'Your own component'),
    say: [
      L3("Endi o'z styled komponentingizni yasang! Turini tanlang, nom bering, ikkita CSS xususiyati va hover yozing.",
        'Теперь сделай свой styled-компонент! Выбери вид, дай имя, напиши два свойства CSS и hover.',
        'Now make your own styled component! Pick a kind, give it a name, write two CSS properties and a hover.')
    ],
    askPick: L3("Oldin turini tanlang", 'Сначала выбери вид', 'First pick a kind'),
    ask: L3("Nom, teg, ikkita xususiyat va hover qoidasini yozing", 'Напиши имя, тег, два свойства и правило hover', 'Write the name, the tag, two properties and the hover rule'),
    askDone: L3("Komponentingiz sahifada: sichqonchani olib keling", 'Твой компонент на странице: наведи мышку', 'Your component is on the page: move the mouse onto it'),
    hints: [
      L3("Kartochkadagi nom va tegga qarang.", 'Посмотри на имя и тег в карточке.', 'Look at the name and the tag on the card.'),
      L3("Har bir CSS qatori: xususiyat, ikki nuqta, qiymat va nuqtali vergul.", 'Каждая строка CSS: свойство, двоеточие, значение и точка с запятой.', 'Each CSS line: a property, a colon, a value and a semicolon.'),
      L3("Hover qatori: ampersand, ikki nuqta, hover va jingalak qavs ichida bitta CSS qatori.", 'Строка hover: амперсанд, двоеточие, hover и в фигурных скобках одна строка CSS.', 'The hover line: an ampersand, a colon, hover and one CSS line in curly brackets.')
    ],
    no: {
      lower: L3("Komponent nomi katta harf bilan boshlanadi.", 'Имя компонента начинается с большой буквы.', 'A component name starts with a capital letter.'),
      noHover: L3("Hechqisi yo'q! Hover qoidasi hali yo'q. Ampersand, ikki nuqta va hover.", 'Ничего страшного! Правила hover ещё нет. Амперсанд, двоеточие и hover.', 'No problem! There is no hover rule yet. An ampersand, a colon and hover.'),
      empty: L3("Oldin hamma joyni to'ldiring, keyin saqlaymiz.", 'Сначала заполни всё, потом сохраним.', 'Fill in everything first, then we will save.'),
      cyr: L3("Kodda faqat lotin harflari ishlaydi. Klaviaturani inglizchaga o'tkazing.", 'В коде работают только латинские буквы. Переключи клавиатуру на английский.', 'Only Latin letters work in code. Switch the keyboard to English.'),
      tag: L3("Nuqtadan keyin kichik harfli HTML teg nomi yoziladi.", 'После точки пишется имя тега HTML маленькими буквами.', 'After the dot comes an HTML tag name in small letters.'),
      name: L3("Komponent nomi bitta so'z bo'lsin: harf bilan boshlanadi, bo'sh joysiz.", 'Имя компонента — одно слово: начинается с буквы, без пробелов.', 'The component name is one word: it starts with a letter and has no spaces.'),
      notCss: L3("Bu qatorni brauzer tanimadi. Oddiy CSS yozing, masalan color: red;", 'Эту строку браузер не узнал. Напиши обычный CSS, например color: red;', 'The browser did not recognise this line. Write ordinary CSS, for example color: red;'),
      semi: L3("Har bir CSS qatori nuqtali vergul bilan tugaydi.", 'Каждая строка CSS заканчивается точкой с запятой.', 'Every CSS line ends with a semicolon.'),
      hoverBrace: L3("Hover qoidasi jingalak qavs ichida yoziladi.", 'Правило hover пишется в фигурных скобках.', 'The hover rule is written in curly brackets.'),
      hoverEmpty: L3("Hover ichida hali to'g'ri CSS qatori yo'q.", 'Внутри hover ещё нет верной строки CSS.', 'There is no correct CSS line inside hover yet.'),
      syntax: L3("Kodda xato bor: plashkaga qarang.", 'В коде ошибка: посмотри на плашку.', 'There is a bug in the code: look at the message.'),
      tick: L3("Teskari qo'shtirnoq shablonda allaqachon bor. Maydonga uni yozmang.", 'Обратная кавычка уже есть в шаблоне. В поле её не пиши.', 'The backtick is already in the template. Do not type it in the field.')
    },
    ok: L3("Ajoyib! Komponentingiz o'z stili bilan va hech kimga xalaqit bermaydi.", 'Отлично! Твой компонент со своим стилем и никому не мешает.', 'Excellent! Your component has its own style and does not bother anyone.'),
    kinds: {
      badge: L3("Belgi", 'Значок', 'Badge'),
      card: L3("Kartochka", 'Карточка', 'Card'),
      ibtn: L3("Tugma", 'Кнопка', 'Button')
    },
    checks: [
      L3("Nom katta harf bilan", 'Имя с большой буквы', 'Name with a capital letter'),
      L3("Oddiy CSS", 'Обычный CSS', 'Ordinary CSS'),
      L3("&:hover bor", 'Есть &:hover', 'Has &:hover'),
      L3("Sahifada turibdi", 'Стоит на странице', 'Is on the page')
    ],
    phName: L3("Nom", 'Имя', 'Name'),
    phTag: L3("teg", 'тег', 'tag'),
    phCss: L3("xususiyat: qiymat;", 'свойство: значение;', 'property: value;'),
    phHover: L3("&:hover { … }", '&:hover { … }', '&:hover { … }')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, CSS fayli faqat o'z komponentiga ta'sir qiladi degandim? Adashibman! Oddiy class butun saytga ta'sir qiladi, styled komponentning class'i esa o'ziniki.",
        'Помнишь, я говорил, что CSS-файл действует только на свой компонент? Я ошибся! Обычный class действует на весь сайт, а class styled-компонента — только его.',
        "Remember I said a CSS file affects only its own component? I was wrong! An ordinary class affects the whole site, but a styled component's class is its own."),
      L3("styled nuqta teg, teskari qo'shtirnoq ichida oddiy CSS. Ampersand bilan hover, styled qavs bilan esa tayyor komponentning yangi versiyasi.",
        'styled точка тег, в обратных кавычках обычный CSS. Амперсанд с hover, а styled со скобками — новая версия готового компонента.',
        'styled dot tag, ordinary CSS inside backticks. Hover with the ampersand, and styled with brackets makes a new version of a ready component.'),
      L3("Tugmalarimiz chiroyli, lekin bosilganda hech narsa qilmaydi. Keyingi darsda React'da hodisalar bilan ishlaymiz!",
        'Наши кнопки красивые, но при нажатии ничего не делают. На следующем уроке поработаем с событиями в React!',
        'Our buttons look great, but they do nothing when pressed. Next lesson we will work with events in React!')
    ],
    ask: L3("Darsni tugating", 'Заверши урок', 'Finish the lesson'),
    roles: {
      tag: L3("styled.teg", 'styled.тег', 'styled.tag'),
      tpl: L3("CSS teskari qo'shtirnoqda", 'CSS в обратных кавычках', 'CSS in backticks'),
      hov: L3("&:hover", '&:hover', '&:hover'),
      ext: L3("styled(Komponent)", 'styled(Компонент)', 'styled(Component)')
    }
  }
};
