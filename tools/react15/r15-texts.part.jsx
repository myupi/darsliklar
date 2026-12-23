// Тексты Урока 15 курса React «Условный рендеринг». Узбекский — дословно из docs/resheniya-react/urok-15.md (раздел 3), русский и
// английский — тем же смыслом. Сверх решения (печатное и подсказки): eyebrow, askDone, ask показов, askTwin, подписи частей «? :» S3,
// подписи прогонов S4, s4.ok1 / ph / hints / no.noCoins / other / syntax / empty / cyr, s6.askTwin / empty, s7.askFix / askDone /
// no.fix / hints / last, s8.askDone / no.elseIn / no.order / hints, s9.askDone / ph / hints / checks / no.edge / early / never /
// emptyWord / same / noTern / noAnd / syntax / crash / empty / cyr / other, плашки итога.
const C = {
  s1: {
    eyebrow: L3("Shart sahifada", 'Условие на странице', 'A condition on the page'),
    say: [
      L3("Salom! Qalqon bor yoki yo'qligini sahifada ko'rsatmoqchiman. JavaScript'da shart uchun if yozardik-ku. Uni jingalak qavs ichiga yozdim.",
        'Привет! Хочу показать на странице, есть щит или нет. В JavaScript для условия мы писали if. Я написал его внутри фигурных скобок.',
        'Hi! I want to show on the page whether there is a shield or not. In JavaScript we wrote if for a condition. I wrote it inside the curly braces.'),
      L3("Ishonchim komil: jingalak qavs ichida JavaScript ishlaydi, demak, if ham ishlaydi. Qani, «Saqlash»ni bosing-chi.",
        'Я уверен: внутри фигурных скобок работает JavaScript, значит, и if работает. Ну-ка, нажми «Сохранить».',
        'I am sure: JavaScript works inside curly braces, so if works too. Go on, click «Save».'),
      L3("Qizil oyna! Vite if so'zini kutmagan ekan. Unda shartni JSX'da qanday yozamiz? Bugun uch xil yo'lini ko'ramiz.",
        'Красное окно! Vite не ожидал слова if. Как же тогда написать условие в JSX? Сегодня увидим три способа.',
        'A red window! Vite did not expect the word if. So how do we write a condition in JSX? Today we will see three ways.')
    ],
    ask: L3("«Saqlash»ni bosing", 'Нажми «Сохранить»', 'Click «Save»'),
    askDone: L3("Topishmoq: JSX'dagi jingalak qavs ichiga if yozsa bo'ladimi?", 'Загадка: можно ли писать if внутри фигурных скобок JSX?', 'Riddle: can you write if inside the curly braces of JSX?')
  },
  s2: {
    eyebrow: L3("if va return", 'if и return', 'if and return'),
    say: [
      L3("Birinchi yo'l: if'ni return so'zidan oldin yozamiz. Tanga ellikdan kam bo'lsa, komponent boshqa narsani qaytaradi: tanga yetmaydi degan yozuvni.",
        'Первый способ: пишем if перед словом return. Если монет меньше пятидесяти, компонент возвращает другое: надпись, что монет не хватает.',
        'The first way: we write if before the word return. If there are fewer than fifty coins, the component returns something else: a note saying there are not enough coins.'),
      L3("Sarflash tugmasini bosamiz. Qirqqa tushdi va butun do'kon o'rnida bitta yozuv qoldi. Komponent ikki xil yo'l bilan qaytishi mumkin.",
        'Нажимаем кнопку «Sarflash». Стало сорок, и вместо всей лавки осталась одна надпись. Компонент может вернуть одно из двух.',
        'We click the «Sarflash» button. It dropped to forty, and one note took the place of the whole shop. A component can return in two different ways.')
    ],
    help: [
      L3("return'dan oldingi if'ga va do'kon o'rnidagi yozuvga qarang.", 'Посмотри на if перед return и на надпись вместо лавки.', 'Look at the if before return and at the note in place of the shop.'),
      L3("if va return bilan komponent butunlay boshqa narsa ko'rsatadi. if va return holatlardan keyin yoziladi.", 'С if и return компонент показывает совсем другое. if и return пишутся после состояний.', 'With if and return the component shows something completely different. if and return go after the states.'),
      L3("Do'kon yopiq bo'lsa, eshikda faqat «Yopiq» yozuvi turadi-ku.", 'Когда лавка закрыта, на двери висит только табличка «Закрыто».', 'When a shop is closed, only a «Closed» sign hangs on the door.')
    ],
    ask: L3("Kuzating: do'kon tangaga qarab o'zgaradi", 'Смотри: лавка меняется от монет', 'Watch: the shop changes with the coins'),
    askDone: L3("Komponent ikki xil yo'l bilan qaytishi mumkin", 'Компонент может вернуть одно из двух', 'A component can return in two ways')
  },
  s3: {
    eyebrow: L3("Savol belgisi va ikki nuqta", 'Знак вопроса и двоеточие', 'Question mark and colon'),
    say: [
      L3("Ikkinchi yo'l jingalak qavs ichida ishlaydi. Shart, savol belgisi, keyin birinchi variant, ikki nuqta va ikkinchi variant.",
        'Второй способ работает внутри фигурных скобок. Условие, знак вопроса, потом первый вариант, двоеточие и второй вариант.',
        'The second way works inside curly braces. A condition, a question mark, then the first option, a colon and the second option.'),
      L3("Savol belgisi agar shunday bo'lsa degani, ikki nuqta esa aks holda. Qalqonni kiyamiz: bor. Yechamiz: yo'q.",
        'Знак вопроса значит «если так», а двоеточие значит «иначе». Надеваем щит: есть. Снимаем: нет.',
        'The question mark means «if so», and the colon means «otherwise». We put the shield on: there. We take it off: not there.'),
      L3("Topishmoq yechildi: jingalak qavsga if yozilmaydi, chunki u yerda faqat qiymat beradigan ifoda turadi. Savol belgili shart esa aynan qiymat beradi.",
        'Загадка разгадана: в фигурные скобки if не пишут, потому что там стоит только выражение, которое даёт значение. А условие со знаком вопроса как раз даёт значение.',
        'Riddle solved: you do not write if inside curly braces, because only an expression that gives a value goes there. And a condition with a question mark gives exactly a value.')
    ],
    help: [
      L3("Savol belgisiga va ikki nuqtaga qarang: ular ikki variantni ajratadi.", 'Посмотри на знак вопроса и двоеточие: они разделяют два варианта.', 'Look at the question mark and the colon: they separate the two options.'),
      L3("Shart true bo'lsa birinchi, false bo'lsa ikkinchi variant chiqadi.", 'Если условие true, выходит первый вариант, если false, второй.', 'If the condition is true, the first option comes out; if false, the second.'),
      L3("Yomg'ir yog'sa soyabon, yog'masa ko'zoynak olasiz.", 'Если идёт дождь, берёшь зонт, если нет, очки от солнца.', 'If it rains, you take an umbrella; if not, sunglasses.')
    ],
    ask: L3("Kuzating: qalqon yozuvi ikki xil", 'Смотри: надпись про щит бывает двух видов', 'Watch: the shield note comes in two kinds'),
    askDone: L3("Ikki variant: savol belgisi va ikki nuqta", 'Два варианта: знак вопроса и двоеточие', 'Two options: a question mark and a colon'),
    parts: {
      cond: L3("shart", 'условие', 'condition'),
      q: L3("agar shunday bo'lsa", 'если так', 'if so'),
      a: L3("birinchi variant", 'первый вариант', 'first option'),
      colon: L3("aks holda", 'иначе', 'otherwise'),
      b: L3("ikkinchi variant", 'второй вариант', 'second option')
    }
  },
  s4: {
    eyebrow: L3("Shartni yozamiz", 'Пишем условие', 'Writing the condition'),
    ask: [
      L3("Qalqon yozuvi uchun belgi yetishmayapti: uni yozing", 'Для надписи про щит не хватает знака: напиши его', 'A sign is missing for the shield note: write it'),
      L3("Qilich ellik tanga turadi. Sotib olsa bo'lishi uchun shartni yozing", 'Меч стоит пятьдесят монет. Напиши условие, чтобы его можно было купить', 'The sword costs fifty coins. Write the condition for when it can be bought')
    ],
    askDone: L3("Shart tangaga qarab ishlaydi", 'Условие работает от монет', 'The condition works with the coins'),
    ph: [L3("belgi", 'знак', 'sign'), L3("shart", 'условие', 'condition')],
    runs: L3("Sinov", 'Проверка', 'Test runs'),
    coins: L3("tanga", 'монет', 'coins'),
    hints: [
      [L3("Ikki variantni nima ajratadi?", 'Что разделяет два варианта?', 'What separates the two options?'),
        L3("Shartdan keyin, birinchi variantdan oldin bitta belgi turadi.", 'После условия, перед первым вариантом, стоит один знак.', 'After the condition, before the first option, there is one sign.'),
        L3("Savol belgisini yozing.", 'Напиши знак вопроса.', 'Write the question mark.')],
      [L3("Qilich necha tanga turadi?", 'Сколько монет стоит меч?', 'How many coins does the sword cost?'),
        L3("Tanga ellik yoki undan ko'p bo'lsa, sotib olsa bo'ladi.", 'Если монет пятьдесят или больше, купить можно.', 'If there are fifty coins or more, you can buy it.'),
        L3("Yozing: coins, katta yoki teng belgisi, ellik.", 'Напиши: coins, знак «больше или равно», пятьдесят.', 'Write: coins, the greater than or equal sign, fifty.')]
    ],
    no: {
      qq: L3("Bu boshqa belgi. Ikki variant uchun bitta savol belgisi kerak.", 'Это другой знак. Для двух вариантов нужен один знак вопроса.', 'That is a different sign. Two options need a single question mark.'),
      colon: L3("Hechqisi yo'q! Ikki nuqta allaqachon turibdi. Shartdan keyin boshqa belgi kerak.", 'Ничего страшного! Двоеточие уже стоит. После условия нужен другой знак.', 'No problem! The colon is already there. After the condition you need a different sign.'),
      edge: L3("Roppa-rosa ellik tanga bo'lganda ham qilich olsa bo'ladi. Tenglikni ham qo'shing.", 'Ровно с пятьюдесятью монетами меч тоже можно купить. Добавь и равенство.', 'With exactly fifty coins the sword can be bought too. Add equality as well.'),
      assign: L3("Unday emas: bitta teng belgisi qiymat beradi. Solishtirish uchun boshqa belgi kerak.", 'Не так: один знак равно присваивает значение. Для сравнения нужен другой знак.', 'Not like that: a single equals sign assigns a value. Comparing needs a different sign.'),
      dir: L3("Hechqisi yo'q! Belgi teskari bo'lib qoldi: tangasi ko'p odamga yetmaydi deyilyapti.", 'Ничего страшного! Знак получился наоборот: тому, у кого монет много, говорят, что не хватает.', 'No problem! The sign is backwards: the one with many coins is told there are not enough.'),
      byHand: L3("Shart doim true bo'lib qoldi. Shart tangalarga qarab o'zgarishi kerak.", 'Условие всегда true. Условие должно меняться от монет.', 'The condition is always true. The condition must change with the coins.'),
      noCoins: L3("Shart tangalarga qarashi kerak: coins qutisini yozing.", 'Условие должно смотреть на монеты: напиши коробку coins.', 'The condition must look at the coins: write the coins box.'),
      other: L3("Unday emas. Sinov qatorlariga qarang: qaysi tanga sonida noto'g'ri yozuv chiqdi?", 'Не так. Посмотри на строки проверки: при каком числе монет вышла неверная надпись?', 'Not like that. Look at the test rows: at which number of coins did the wrong note come out?'),
      syntax: L3("Hechqisi yo'q! Qizil oyna chiqdi: belgilar to'g'ri yozilganini tekshiring.", 'Ничего страшного! Вышло красное окно: проверь, верно ли написаны знаки.', 'No problem! A red window came up: check that the signs are written correctly.'),
      empty: L3("Oldin maydonga yozing.", 'Сначала напиши в поле.', 'Write in the field first.'),
      cyr: L3("Kodda faqat lotin harflari bo'ladi. Klaviaturani almashtiring.", 'В коде только латинские буквы. Переключи клавиатуру.', 'Code uses only Latin letters. Switch your keyboard.')
    },
    ok1: L3("Zo'r! Endi qalqon yozuvi holatga qarab almashadi.", 'Отлично! Теперь надпись про щит меняется от состояния.', 'Great! Now the shield note changes with the state.'),
    ok: L3("Barakalla! Qirq to'qqizda yetmaydi, ellikda esa olsa bo'ladi.", 'Молодец! С сорока девятью не хватает, а с пятьюдесятью можно купить.', 'Well done! With forty nine it is not enough, and with fifty you can buy it.')
  },
  s5: {
    eyebrow: L3("Ikkita va belgisi", 'Два знака «и»', 'The double and sign'),
    say: [
      L3("Uchinchi yo'l, eng qisqasi: shart, ikkita va belgisi, keyin teg. Shart true bo'lsa teg chiqadi, false bo'lsa hech narsa.",
        'Третий способ, самый короткий: условие, два знака «и», потом тег. Если условие true, тег выходит, если false, ничего.',
        'The third way, the shortest: a condition, the double and sign, then a tag. If the condition is true, the tag comes out; if false, nothing.'),
      L3("Tanga ellikka yetsa, qilich tugmasi chiqadi, kamaysa yo'qoladi. Qoida: ikki variant uchun savol belgisi, ko'rsatish yoki yashirish uchun ikkita va belgisi.",
        'Когда монет пятьдесят, кнопка меча появляется, меньше — исчезает. Правило: для двух вариантов знак вопроса, чтобы показать или спрятать — два знака «и».',
        'At fifty coins the sword button appears, with fewer it disappears. The rule: a question mark for two options, the double and sign to show or hide.')
    ],
    help: [
      L3("Ikkita va belgisiga va tugmaning paydo bo'lishiga qarang.", 'Посмотри на два знака «и» и на то, как появляется кнопка.', 'Look at the double and sign and at how the button appears.'),
      L3("Chap tomon true bo'lsa, o'ng tomondagi teg ko'rinadi.", 'Если левая сторона true, видно тег справа.', 'If the left side is true, the tag on the right shows.'),
      L3("Eshik oldida «faqat chiptasi borlar uchun» degandek.", 'Как табличка у двери: «только для тех, у кого есть билет».', 'Like a sign at the door: «only for those with a ticket».')
    ],
    ask: L3("Kuzating: qilich tugmasi paydo bo'ladi va yo'qoladi", 'Смотри: кнопка меча появляется и исчезает', 'Watch: the sword button appears and disappears'),
    askDone: L3("Ko'rsatish yoki yashirish uchun ikkita va belgisi", 'Показать или спрятать: два знака «и»', 'Show or hide: the double and sign')
  },
  s6: {
    eyebrow: L3("Sahifada nima chiqadi?", 'Что выйдет на странице?', 'What shows on the page?'),
    ask: L3("Sahifada nima chiqadi? Variantni tanlang", 'Что выйдет на странице? Выбери вариант', 'What will show on the page? Choose an option'),
    askTwin: L3("Yana bittasi: sahifada nima chiqadi?", 'Ещё один: что выйдет на странице?', 'One more: what will show on the page?'),
    askDone: L3("Nol ham sahifaga chiqadi", 'Ноль тоже выходит на страницу', 'Zero shows on the page too'),
    empty: L3("hech narsa", 'ничего', 'nothing'),
    right: L3("To'ppa-to'g'ri! Shartli ko'rsatishni yaxshi tushundingiz.", 'В точку! Условный рендеринг теперь тебе понятен.', 'Spot on! You understand conditional rendering well.'),
    why: L3("Qiziq-a? Nol ham qiymat, React uni sahifaga yozib qo'yadi. Shuning uchun chap tomonda aniq solishtirish bo'lsin: noldan katta.",
      'Интересно, да? Ноль тоже значение, и React пишет его на страницу. Поэтому слева пусть будет точное сравнение: больше нуля.',
      'Interesting, right? Zero is a value too, and React writes it on the page. So let the left side be an exact comparison: greater than zero.'),
    no: L3("Chap tomonda nima turibdi: boolean qiymatmi yoki sonmi?", 'Что стоит слева: значение boolean или число?', 'What is on the left side: a boolean value or a number?')
  },
  s7: {
    eyebrow: L3("Buzilgan shart", 'Сломанное условие', 'A broken condition'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми на сломанную строку и исправь её', 'Click the broken line and fix it'),
    askFix: L3("Endi to'g'ri tuzatishni tanlang", 'Теперь выбери верное исправление', 'Now choose the right fix'),
    askDone: L3("Uchala shart tuzatildi", 'Все три условия исправлены', 'All three conditions are fixed'),
    hints: [
      L3("Sahifaga qarang: qizil oyna chiqdimi yoki ortiqcha nol?", 'Посмотри на страницу: вышло красное окно или лишний ноль?', 'Look at the page: did a red window come up, or an extra zero?'),
      L3("Shart qaysi qatorda yozilgan? O'sha qatorni bosing.", 'В какой строке записано условие? Нажми на эту строку.', 'Which line holds the condition? Click that line.')
    ],
    last: [
      L3("Jingalak qavs ichida if turgan qatorni bosing.", 'Нажми на строку, где if стоит внутри фигурных скобок.', 'Click the line where if sits inside curly braces.'),
      L3("Ikkita va belgisi turgan qatorni bosing: chap tomonda faqat son turibdi.", 'Нажми на строку с двумя знаками «и»: слева стоит просто число.', 'Click the line with the double and sign: the left side is just a number.'),
      L3("Savol belgisi turgan qatorni bosing: unda ikki nuqta yo'q.", 'Нажми на строку со знаком вопроса: в ней нет двоеточия.', 'Click the line with the question mark: it has no colon.')
    ],
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      fix: L3("Bu tuzatish ishlamadi. Sahifaga qarang va boshqasini tanlang.", 'Это исправление не сработало. Посмотри на страницу и выбери другое.', 'That fix did not work. Look at the page and choose another.')
    },
    ok: L3("Barakalla! Shart endi to'g'ri ishlayapti.", 'Молодец! Теперь условие работает правильно.', 'Well done! The condition works correctly now.')
  },
  s8: {
    eyebrow: L3("O'yin tugadi", 'Игра окончена', 'Game over'),
    ask: L3("Jon qolsa o'yin, qolmasa «O'yin tugadi» chiqsin: bo'laklardan yig'ing", 'Если жизни есть, пусть идёт игра, а если нет, выйдет «Игра окончена»: собери из кусочков', 'If lives are left, the game goes on; if not, «Game over» shows: build it from the pieces'),
    askDone: L3("O'yin jonga qarab o'zgaradi", 'Игра меняется от жизней', 'The game changes with the lives'),
    hints: [
      L3("Oldin nima yoziladi: shartmi yoki variantmi?", 'Что пишется сначала: условие или вариант?', 'What comes first: the condition or an option?'),
      L3("Tartib: shart, savol belgisi, o'yin, ikki nuqta, o'yin tugadi.", 'Порядок: условие, знак вопроса, игра, двоеточие, конец игры.', 'The order: the condition, the question mark, the game, the colon, game over.'),
      L3("Yonib turgan bo'lakni bosing.", 'Нажми на подсвеченный кусочек.', 'Click the highlighted piece.')
    ],
    no: {
      ifIn: L3("if jingalak qavs ichida ishlamaydi. Savol belgili shartni oling.", 'if не работает внутри фигурных скобок. Возьми условие со знаком вопроса.', 'if does not work inside curly braces. Take the condition with a question mark.'),
      andTwo: L3("Hechqisi yo'q! Bu yerda ikki variant bor, shuning uchun ikkita va belgisi emas, savol belgisi kerak.", 'Ничего страшного! Здесь два варианта, поэтому нужен знак вопроса, а не два знака «и».', 'No problem! There are two options here, so you need a question mark, not the double and sign.'),
      assign: L3("Unday emas: bitta teng belgisi bilan jon nolga aylanib qoladi.", 'Не так: с одним знаком равно жизни превратятся в ноль.', 'Not like that: with a single equals sign the lives turn into zero.'),
      elseIn: L3("Unday emas: JSX ichida else ishlamaydi. Ikki variant o'rtasida ikki nuqta turadi.", 'Не так: внутри JSX else не работает. Между двумя вариантами стоит двоеточие.', 'Not like that: else does not work inside JSX. A colon stands between the two options.'),
      order: L3("Bu bo'lak keyinroq keladi. Shart, savol belgisi, birinchi variant, ikki nuqta, ikkinchi variant.", 'Этот кусочек идёт позже. Условие, знак вопроса, первый вариант, двоеточие, второй вариант.', 'This piece comes later. The condition, the question mark, the first option, the colon, the second option.')
    },
    ok: L3("Juda zo'r! Uch marta jon yo'qotdik va o'yin tugadi.", 'Супер! Трижды потеряли жизнь, и игра закончилась.', 'Super! We lost a life three times and the game ended.')
  },
  s9: {
    eyebrow: L3("Mening profilim", 'Мой профиль', 'My profile'),
    say: [
      L3("Endi o'z profilingizga shart qo'shing! Qalqon yozuvi savol belgisi bilan o'zgarsin. Tanga ikki yuzga yetsa, «Boy!» belgisi ko'rinsin.",
        'Теперь добавь условие в свой профиль! Пусть надпись про щит меняется через знак вопроса. А когда монет станет двести, пусть появится значок «Boy!».',
        'Now add a condition to your own profile! Let the shield note change with a question mark. And when the coins reach two hundred, let a «Boy!» badge appear.')
    ],
    ask: L3("Qalqon yozuvini va «Boy!» belgisini shart bilan yozing", 'Напиши надпись про щит и значок «Boy!» с условием', 'Write the shield note and the «Boy!» badge with a condition'),
    askDone: L3("Profil vaziyatga qarab o'zgaradi", 'Профиль меняется по ситуации', 'The profile changes with the situation'),
    ph1: L3("shield ? … : …", 'shield ? … : …', 'shield ? … : …'),
    ph2: L3("shart && <b>Boy!</b>", 'условие && <b>Boy!</b>', 'condition && <b>Boy!</b>'),
    hints: [
      L3("Qalqon yozuvida ikki variant bor. Belgi esa ko'rsatiladi yoki yashiriladi.", 'У надписи про щит два варианта. А значок либо показывается, либо прячется.', 'The shield note has two options. The badge is either shown or hidden.'),
      L3("Birinchi maydon: shield, savol belgisi, ikki yozuv. Ikkinchisi: shart, ikkita va belgisi, teg.", 'Первое поле: shield, знак вопроса, две надписи. Второе: условие, два знака «и», тег.', 'The first field: shield, a question mark, two notes. The second: a condition, the double and sign, a tag.'),
      L3("Namunaga qarang va o'z so'zlaringizni yozing.", 'Посмотри на образец и напиши свои слова.', 'Look at the sample and write your own words.')
    ],
    checks: [
      L3("Qalqon yozuvi o'zgaradi", 'Надпись про щит меняется', 'The shield note changes'),
      L3("«Boy!» faqat ikki yuzdan", '«Boy!» только от двухсот', '«Boy!» only from two hundred'),
      L3("Nol va bo'sh yozuv yo'q", 'Нет нуля и пустой надписи', 'No zero and no empty note')
    ],
    no: {
      zero: L3("Sahifada nol chiqib qoldi. Chap tomonda aniq solishtirish bo'lsin.", 'На странице вышел ноль. Пусть слева будет точное сравнение.', 'A zero showed up on the page. Let the left side be an exact comparison.'),
      always: L3("Hechqisi yo'q! Belgi doim ko'rinyapti. Shart tangaga bog'liqmi?", 'Ничего страшного! Значок виден всегда. Условие зависит от монет?', 'No problem! The badge is always visible. Does the condition depend on the coins?'),
      early: L3("Belgi ikki yuzdan oldin chiqyapti. Shartdagi sonni tekshiring.", 'Значок выходит раньше двухсот. Проверь число в условии.', 'The badge shows before two hundred. Check the number in the condition.'),
      edge: L3("Roppa-rosa ikki yuz tangada ham belgi chiqishi kerak.", 'Ровно при двухстах монетах значок тоже должен выйти.', 'At exactly two hundred coins the badge should show too.'),
      never: L3("Hechqisi yo'q! Belgi hech qachon chiqmayapti. Shartni tekshiring.", 'Ничего страшного! Значок не выходит никогда. Проверь условие.', 'No problem! The badge never shows. Check the condition.'),
      emptyWord: L3("Bir holatda qalqon yozuvi bo'sh qoldi. Savol belgisi va ikki nuqta bilan ikkala variantni yozing.", 'В одном случае надпись про щит осталась пустой. Напиши оба варианта со знаком вопроса и двоеточием.', 'In one case the shield note stayed empty. Write both options with a question mark and a colon.'),
      same: L3("Unday emas: ikkala variant bir xil. Qalqon bor va yo'q bo'lganda turli yozuv chiqsin.", 'Не так: оба варианта одинаковые. Пусть со щитом и без него выходят разные надписи.', 'Not like that: both options are the same. Let different notes show with the shield and without it.'),
      noTern: L3("Qalqon yozuvi uchun savol belgisi va ikki nuqtani ishlating.", 'Для надписи про щит используй знак вопроса и двоеточие.', 'Use a question mark and a colon for the shield note.'),
      noAnd: L3("Belgi uchun ikkita va belgisini ishlating: u ko'rsatadi yoki yashiradi.", 'Для значка используй два знака «и»: они показывают или прячут.', 'Use the double and sign for the badge: it shows or hides.'),
      syntax: L3("Hechqisi yo'q! Qizil oyna chiqdi: qavslar, qo'shtirnoq va belgilarni tekshiring.", 'Ничего страшного! Вышло красное окно: проверь скобки, кавычки и знаки.', 'No problem! A red window came up: check the brackets, quotes and signs.'),
      crash: L3("Sahifa oq bo'lib qoldi. Konsoldagi qizil yozuvga qarang.", 'Страница стала белой. Посмотри на красную надпись в консоли.', 'The page went white. Look at the red line in the console.'),
      other: L3("Unday emas. Topshiriqni yana bir o'qing va sahifaga qarang.", 'Не так. Прочитай задание ещё раз и посмотри на страницу.', 'Not like that. Read the task again and look at the page.'),
      empty: L3("Ikkala maydonga ham yozing.", 'Напиши в оба поля.', 'Write in both fields.'),
      cyr: L3("Kodda faqat lotin harflari bo'ladi. Klaviaturani almashtiring.", 'В коде только латинские буквы. Переключи клавиатуру.', 'Code uses only Latin letters. Switch your keyboard.')
    },
    ok: L3("Ajoyib! Profilingiz endi vaziyatga qarab o'zgaradi.", 'Отлично! Твой профиль теперь меняется по ситуации.', 'Wonderful! Your profile now changes with the situation.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, jingalak qavs ichiga if yozaman degandim? Adashibman! U yerda faqat qiymat beradigan ifoda turadi. Shuning uchun savol belgili shart bor.",
        'Помнишь, я хотел писать if внутри фигурных скобок? Я ошибся! Там стоит только выражение, которое даёт значение. Поэтому и есть условие со знаком вопроса.',
        'Remember how I wanted to write if inside curly braces? I was wrong! Only an expression that gives a value goes there. That is why there is the condition with a question mark.'),
      L3("Ikki variantga savol belgisi va ikki nuqta. Ko'rsatish yoki yashirishga ikkita va belgisi. Boshqa ko'rinishga if va return. Chapda esa nol emas, aniq shart.",
        'Для двух вариантов — знак вопроса и двоеточие. Показать или спрятать — два знака «и». Совсем другой вид — if и return. А слева — точное условие, не ноль.',
        'For two options, a question mark and a colon. To show or hide, the double and sign. For a different view, if and return. And on the left, an exact condition, not a zero.'),
      L3("Do'konda o'nta narsa bo'lsa-chi? Har biriga tugma yozamizmi? Keyingi darsda massivdan ro'yxat yasaymiz!",
        'А если в лавке десять вещей? Будем писать кнопку для каждой? На следующем уроке сделаем список из массива!',
        'And what if the shop has ten things? Do we write a button for each one? In the next lesson we will build a list from an array!')
    ],
    ask: L3("Shartli ko'rsatishning uch yo'li", 'Три способа условного рендеринга', 'Three ways of conditional rendering'),
    roles: {
      ret: L3("if + return", 'if + return', 'if + return'),
      tern: L3("shart ? A : B", 'условие ? A : B', 'condition ? A : B'),
      and: L3("shart && teg", 'условие && тег', 'condition && tag'),
      zero: L3("0 tuzog'i", 'ловушка 0', 'the 0 trap')
    }
  }
};
