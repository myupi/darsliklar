// =============================================================================
// МОДУЛЬ «ИИ» · Урок 2 — «Для кого создаём?»
// (облик «промпт в поле ИИ-приложения» поверх рамки CoddyCamp; 11.11.2026). Дети 11–14, проходят сами.
// Один самодостаточный JSX: канон курса (до пометки «УРОК») + урок.
// Сборка: node tools/ai2/build.mjs → lessons/ai/02-dlya-kogo.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 2 · «Для кого создаём?» · модуль ai-m1-sayt =====
//
// ЗАМЫСЕЛ (план заказчика 11.11.2026: каждый урок добавляет в промпт новый кусок; темы урока — целевая аудитория и
// интересы аудитории). Промпт Коди с прошлого урока («Futbol turniri sayti · o'yinchilar ro'yxatdan o'tsin») делает
// правильный сайт турнира, но турнир — для первоклассников, и первокласснику скучно: мелкие буквы, сложные слова.
// Урок учит третьему вопросу формулы «Kim uchun?»: кто будет смотреть сайт (возраст, кто они), что они любят и что
// бывает две аудитории (дети выбирают, родители решают). ИИ подстраивает под аудиторию облик, слова и разделы сайта.
// Загадка (без имён): Коди думает, что хороший сайт нравится всем. Разгадка: сайт «для всех» — сайт ни для кого.
//
// ДУГА (17 экранов):
//   s1 крючок (промпт Коди без «Kim uchun?» → правильный, но «взрослый» сайт; карточка «первокласснику скучно»; загадка)
//   «Kim uchun?»: s2 показ (никто · дети 7–8 · родители · бабушки и дедушки) · s3 сам (кружок роботов: 12–14 лет) ·
//                s4 что точнее (раунды «для всех» / конкретно)
//   интересы: s5 показ (возраст → + комиксы → + приключения → игры и подарки) · s6 сам (праздник животных) ·
//             s7 какая строка (фразу — в «Nima? / Nega? / Kim uchun?»)
//   перенос и две аудитории: s8 сам (столовая района: пожилые) · s9 показ (лагерь: дети · родители · оба) ·
//             s10 сам (курс плавания: дети и родители)
//   думать промптом: g1 ИИ угадал не то (без «Kim uchun?» — «для взрослых») · det детектив (для кого сайт; какая строка
//             «Kim uchun?» дала сайт) · s12 почини «hamma uchun» Коди · s13 три строки с нуля · s14 свой сайт
//   итог: q1 верно или нет · fin вывод с разгадкой, свой промпт и сайт, домашка.
//
// ОСОБЫЕ ПРАВИЛА УРОКА
//   · ИИ — симулятор (tools/ai1/ai1-kit.jsx, aiSite с pr.who, audOf): аудитория меняет шрифт, цвета, размеры, плашку и
//     подзаголовок; интересы — первые карточки; родителям — раздел «Ota-onalar uchun», пожилым — крупный телефон.
//     Метки «Kim uchun?» (бирюзовые) на сайте показывают, что дала третья строка.
//   · Промпт ученика уходит ИИ всегда; проверка называет, чего не хватает.
//   · Узбекский — по /uzbekcha; в речи нет символов и цифр через тире.
//
// СИСТЕМА СЛОВ: auditoriya — аудитория (ya'ni «saytni ko'radigan odamlar»); qiziqish — интерес («nimani yaxshi
// ko'radi»); keksalar — пожилые (buvi va bobolar); kichkintoylar — малыши.
//
// ОБРАЩЕНИЕ: UZ — Siz, RU — «ты» без рода, EN — «you».
// =============================================================================
const META = {
  lessonId: 'ai-02-dlya-kogo',
  module: 'ai-m1-sayt',
  lessonTitle: {
    uz: '2-dars. Kim uchun yaratamiz?',
    ru: 'Урок 2. Для кого создаём?',
    en: 'Lesson 2. Who are we making it for?'
  }
};
const L3 = (uz, ru, en) => ({ uz: uz, ru: ru, en: en });
const fillL = (node, vars) => {
  const out = {};
  LANGS.forEach((l) => {
    let s = node[l] !== undefined ? node[l] : node.ru;
    Object.keys(vars || {}).forEach((k) => {
      const v = vars[k];
      s = s.split('{' + k + '}').join(v && typeof v === 'object' ? (v[l] !== undefined ? v[l] : v.ru) : v);
    });
    out[l] = s;
  });
  return out;
};

const UI = {
  check: L3('Tekshirish', 'Проверить', 'Check'),
  erase: L3("O'chirish", 'Стереть', 'Erase'),
  send: L3('Yuborish', 'Отправить', 'Send'),
  thinking: L3('Yozyapti…', 'Пишет…', 'Typing…'),
  gen: L3("Sun'iy intellekt sayt yaratyapti", 'ИИ создаёт сайт', 'The AI is building the site'),
  kodi: L3('Kodi', 'Коди', 'Kodi'),
  hw: L3('Uyga vazifa', 'Домашнее задание', 'Homework'),
  copy: L3('Nusxalash', 'Копировать', 'Copy'),
  copied: L3('Nusxalandi', 'Скопировано', 'Copied'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3("Saytda nima bo'ladi?", 'Что должно быть на сайте?', 'What goes on the site?'),
  width: L3('Oyna kengligi', 'Ширина окна', 'Window width'),
  pc: L3('Kompyuter', 'Компьютер', 'Computer'),
  phone: L3('Telefon', 'Телефон', 'Phone'),
  hintN: L3('Yordam', 'Подсказка', 'Hint')
};

// ─────────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, says, magic, done, ok, msgs, hints, help, why, hint1, hint2 …; печатаются: eyebrow, ask, card,
// строки промптов.
// ─────────────────────────────────────────────────────────────────────────────
const BUY = L3('Buyurtma', 'Заказ', 'Request');
// Общие ответы проверки «Kim uchun?».
const M = {
  empty: L3("«Kim uchun?» qatori hali bo'sh. Saytni kimlar ko'radi, shuni yozing.", 'Напиши в строку «Для кого?»: кто будет смотреть сайт?', 'Write in the “Who for?” line: who will look at the site?'),
  all: L3("«Hamma uchun» deb yozsangiz, sun'iy intellekt saytni hech kimga moslay olmaydi. Buyurtmaga qarang-chi: saytni aynan kimlar ochadi?", 'Если написать «для всех», ИИ ни под кого сайт не подстроит. Посмотри в заказ: кто именно?', 'If you write “for everyone”, the AI won’t tailor the site to anyone. Check the request: who exactly?'),
  gen: L3("Sun'iy intellekt bu so'zdan saytni kimlar ochishini tushunmadi. Ularning yoshini yoki kimligini yozing: bolalarmi, o'quvchilarmi, ota-onalarmi.", 'ИИ не понял по этому слову, кто это. Напиши возраст или кто они: дети, школьники, родители.', 'The AI couldn’t tell who that is. Write their age or who they are: kids, students, parents.')
};
const C = {
  s1: {
    eyebrow: L3('Kim uchun?', 'Для кого?', 'Who for?'),
    say: L3("Yana salom! Bu safar turnir birinchi va ikkinchi sinflar uchun. Kichkintoylarga sayt yoqarmikan? «Yuborish»ni bosing.",
           'Снова привет! В этот раз турнир для первых и вторых классов. Понравится ли малышам сайт? Нажми «Отправить».',
           'Hi again! This time the tournament is for first and second graders. Will the little ones like the site? Tap “Send”.'),
    what: L3('Futbol turniri sayti', 'Сайт футбольного турнира', 'A football tournament site'),
    why: L3("o'yinchilar ro'yxatdan o'tsin", 'чтобы игроки записывались', 'get players to sign up'),
    empty: L3("Bu yerda sun'iy intellekt yaratgan sayt chiqadi", 'Здесь появится сайт, который сделает ИИ', 'The site the AI makes will appear here'),
    magic: L3("Sayt to'g'ri chiqdi: turnir ham, yozilish ham bor. Lekin birinchi sinf o'quvchisi zerikib qoldi!",
           'Сайт правильный: есть и турнир, и запись. Но первокласснику стало скучно!',
           'The site is right: there’s the tournament and sign-up. But the first grader got bored!'),
    done: L3("Nimaga zerikdi? Axir yaxshi sayt hammaga yoqishi kerak-ku! Bugun uchinchi savol: sayt kim uchun?",
           'Почему скучно? Хороший сайт же должен нравиться всем! Сегодня третий вопрос: для кого сайт?',
           'Why bored? A good site should please everyone! Today’s third question: who is the site for?'),
    seen: { h: L3('Saytni kim ochdi', 'Кто открыл сайт', 'Who opened the site'), t: L3("Birinchi sinf o'quvchisi, 7 yosh: «Harflar mayda, so'zlar qiyin. Zerikarli! O'yin qani?»", 'Первоклассник, 7 лет: «Буквы мелкие, слова сложные. Скучно! А где игра?»', 'A first grader, age 7: “The letters are tiny, the words are hard. Boring! Where’s the fun?”') },
    ask: L3('«Yuborish»ni bosing', 'Нажми «Отправить»', 'Tap “Send”'),
    askDone: L3('Bu sayt kichkintoylarga mos emas', 'Этот сайт не для малышей', 'This site doesn’t suit little kids')
  },
  s2: {
    eyebrow: L3('Kim uchun?', 'Для кого?', 'Who for?'),
    help: [
      L3("Yangi «Kim uchun?» qatorini kuzatib turing. Keyin saytdagi harflarga, ranglarga va eng tepadagi yozuvga qarang-chi.", 'Посмотри на строку промпта, на буквы, цвета и надпись вверху сайта.', 'Look at the prompt line and at the site’s letters, colours and the label at the top.'),
      L3("Bu qatorga saytni kimlar ko'rishini yozamiz: ularning yoshini va kimligini. Sun'iy intellekt shunga qarab saytning ko'rinishini ham, so'zlarini ham tanlaydi.", '«Для кого?» — это кто будет смотреть сайт: возраст и кто они. По этому ИИ выбирает дизайн и слова.', '“Who for?” is who will look at the site: their age and who they are. The AI picks the design and words from it.'),
      L3("Bitta voqeani do'stingizga bemalol, tez-tez aytib berasiz, buvingizga esa sekinroq, oddiyroq qilib tushuntirasiz. Saytda bu ishni sun'iy intellekt qiladi: kim o'qishiga qarab so'zlarni ham, ko'rinishni ham o'zgartiradi.", 'Одну и ту же историю другу ты расскажешь так, а бабушке — иначе. С сайтом так же.', 'You’d tell the same story one way to a friend and another way to your grandma. Sites work the same way.')
    ],
    say: L3("Saytni ko'radigan odamlarni auditoriya deyishadi. Hozir «Kim uchun?» bo'sh — sayt hech kimga moslanmagan.",
             'Тех, кто смотрит сайт, называют аудиторией. Сейчас «Для кого?» пустая — сайт ни под кого не подстроен.',
             'The people who view a site are called the audience. “Who for?” is empty now, so the site fits nobody.'),
    a1: L3('7–8 yoshli bolalar', 'дети 7–8 лет', 'kids aged 7–8'),
    a2: L3("o'yinchilarning ota-onalari", 'родители игроков', 'the players’ parents'),
    a3: L3('tomosha qiladigan buvi va bobolar', 'бабушки и дедушки, которые придут смотреть', 'grandparents who come to watch'),
    says: [
      L3("Yetti-sakkiz yoshli bolalar uchun: harflar katta, ranglar yorqin, tugma o'yinchoqdek!", 'Для детей 7–8 лет: буквы крупные, цвета яркие, кнопка как игрушка!', 'For kids aged 7–8: big letters, bright colours, a toy-like button!'),
      L3("Ota-onalar uchun: sokin ranglar, xavfsizlik, narx va jadval.", 'Для родителей: спокойные цвета, безопасность, цены и расписание.', 'For parents: calm colours, safety, prices and the schedule.'),
      L3("Buvi va bobolar uchun: juda katta harflar va telefon raqami.", 'Для бабушек и дедушек: очень крупные буквы и номер телефона.', 'For grandparents: very big letters and the phone number.')
    ],
    done: L3("«Nima?» va «Nega?» o'sha-o'sha, faqat «Kim uchun?» o'zgardi — sayt butunlay boshqa!", '«Что?» и «Зачем?» те же, поменялась только «Для кого?» — а сайт совсем другой!', '“What?” and “Why?” stayed the same; only “Who for?” changed, and the site is totally different!'),
    asks: [L3("Qarang: hech kimga moslanmagan", 'Смотри: ни под кого', 'Watch: tailored to no one'), L3('Qarang: bolalar uchun', 'Смотри: для детей', 'Watch: for kids'),
      L3('Qarang: ota-onalar uchun', 'Смотри: для родителей', 'Watch: for parents'), L3('Qarang: buvi va bobolar uchun', 'Смотри: для бабушек и дедушек', 'Watch: for grandparents')],
    askDone: L3("«Kim uchun?» saytni auditoriyaga moslaydi", '«Для кого?» подстраивает сайт под аудиторию', '“Who for?” tailors the site to the audience')
  },
  s3: {
    eyebrow: L3('Kim uchun yaratamiz?', 'Для кого создаём?', 'Who is it for?'),
    card: { h: BUY, t: L3("Robot to'garagi yangi a'zolar qidiryapti: 12–14 yoshli maktab o'quvchilari.", 'Кружок робототехники ищет новых ребят: школьников 12–14 лет.', 'The robotics club is looking for new members: students aged 12–14.') },
    say: L3("Robot to'garagidan buyurtma keldi. Buyurtmaga qarang-da, «Kim uchun?» qatoriga yoshi va kimligini yozing.",
         'Пришёл заказ от кружка роботов. Посмотри на заказ и напиши в «Для кого?» возраст и кто они.',
         'An order came from the robot club. Look at the order and write the age and who they are in “Who for?”.'),
    what: L3("Robot to'garagi sayti", 'Сайт кружка робототехники', 'A robotics club site'),
    why: L3("o'quvchilar to'garakka yozilsin", 'чтобы школьники записывались в кружок', 'get students to sign up for the club'),
    ph: L3('sayt kim uchun?', 'для кого сайт?', 'who is the site for?'),
    msgs: {
      other: L3("Buyurtmaga yana bir qarang: to'garak na kichkintoylarni, na kattalarni kutyapti. U o'n ikki yoshdan o'n to'rt yoshgacha bo'lgan o'quvchilarni izlayapti.", 'Посмотри в заказ: кружок ждёт не малышей и не взрослых, а школьников от двенадцати до четырнадцати лет.', 'Check the request: the club isn’t waiting for little kids or adults, but for students aged twelve to fourteen.')
    },
    hints: [
      L3("Buyurtmani qayta o'qing-chi: to'garak kimlarni kutyapti?", 'Перечитай заказ: кто там назван?', 'Read the request again: who does it name?'),
      L3("Ularning yoshi bilan kimligini yozsangiz, sun'iy intellektga eng katta yordam bo'ladi.", 'Напиши возраст и кто они: это больше всего поможет ИИ.', 'Write their age and who they are: that helps the AI most.'),
      L3("Namunani «Kim uchun?» qatoriga yozing-da, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3("12–14 yoshli maktab o'quvchilari", 'школьники 12–14 лет', 'students aged 12–14'),
    ok: L3("Zo'r! Sayt darrov o'smirlarga moslashdi: zamonaviyroq bo'ldi, ranglari to'qlashdi, tepasiga esa yoshi ham yozildi. Endi sayt o'smirlar tilida gapiryapti.", 'Огонь! Сайт подстроился под подростков: современный, тёмные цвета, вверху указан возраст. ИИ понял, для кого он.', 'Awesome! The site adapted to teens: modern, dark colours, the age at the top. The AI knew who it was for.'),
    ask: L3("«Kim uchun?» qatorini yozing", 'Напиши строку «Для кого?»', 'Write the “Who for?” line')
  },
  s4: {
    eyebrow: L3('Qaysi biri aniqroq?', 'Что точнее?', 'Which is clearer?'),
    say: L3("Bir xil sayt uchun ikki xil «Kim uchun?» qatori yozilgan. Sizningcha, qaysi biri sun'iy intellektga ko'proq yordam beradi?",
      'Теперь проверь себя. Какое из двух «Для кого?» больше поможет ИИ?',
      'Now check yourself. Which of the two “Who for?” lines helps the AI more?'),
    card: L3('Savol', 'Вопрос', 'Question'),
    q: L3("Qaysi «Kim uchun?» aniqroq?", 'Какое «Для кого?» точнее?', 'Which “Who for?” is clearer?'),
    ask: L3('Aniqroq javobni tanlang', 'Выбери более точный вариант', 'Pick the clearer one'),
    hint1: L3("Qaysi birida odamlar aniq aytilgan: yoshi, kimligi yoki nimani yaxshi ko'rishi?", 'Где понятно, кто это: возраст, кто они или что любят?', 'Which one makes it clear who they are: their age, who they are or what they love?'),
    hint2: L3("«Hamma», «odamlar», «mijozlar» degan so'zlar juda umumiy, ular hech kimni aniq ko'rsatmaydi.", '«Все», «люди», «клиенты» — слишком общие слова.', '“Everyone”, “people”, “customers” are too general.'),
    items: [
      { a: L3('hamma uchun', 'для всех', 'for everyone'), b: L3('8–10 yoshli bolalar', 'дети 8–10 лет', 'kids aged 8–10'), right: 'b',
        why: L3("«Hamma uchun» degan qatordan sun'iy intellekt hech narsa bilolmaydi. Yoshi yozilgan qator unga ko'proq yordam beradi.", '«Для всех» — значит ни для кого. Лучше, где указан возраст.', '“For everyone” means for no one. The one with an age is better.') },
      { a: L3("pitsani yaxshi ko'radigan talabalar", 'студенты, которые любят пиццу', 'students who love pizza'), b: L3('odamlar', 'люди', 'people'), right: 'a',
        why: L3("Birinchisida ularning kimligi ham, nimani yaxshi ko'rishi ham aytilgan. «Odamlar» esa juda umumiy so'z.", 'В первом есть и кто они, и что любят.', 'The first one says who they are and what they love.') },
      { a: L3('mijozlar', 'клиенты', 'customers'), b: L3("nevaralariga sovg'a izlayotgan buvi va bobolar", 'бабушки и дедушки, которые ищут подарок внукам', 'grandparents looking for gifts for their grandkids'), right: 'b',
        why: L3("Ikkinchisida kimlar ekani ham, nima izlashi ham aytilgan. «Mijozlar» so'zi esa hech narsa aytmaydi.", 'Второй точный: сказано, кто и что ищет.', 'The second one is precise: it says who and what they’re looking for.') }
    ],
    right: L3("To'ppa-to'g'ri!", 'Точно!', 'Exactly!'),
    ok: L3("«Hamma», «odamlar», «mijozlar» degan so'zlarni endi uzoqdan taniysiz! Sun'iy intellektga aniq auditoriya kerakligini yaxshi bilasiz.", 'Всё верно! Ты отличаешь общее слово от точной аудитории.', 'All correct! You can tell a general word from a precise audience.')
  },
  s5: {
    eyebrow: L3("Nimani yaxshi ko'radi?", 'Что любят?', 'What do they love?'),
    help: [
      L3("«Kim uchun?» qatorining oxiriga qarang-chi, keyin saytdagi birinchi kartochkalarga ham.", 'Посмотри на строку промпта и на первые карточки сайта.', 'Look at the prompt line and at the site’s first cards.'),
      L3("Qatorga auditoriyaning qiziqishini qo'shsak, masalan, komikslarni, sun'iy intellekt shuni saytga kartochka qilib chiqaradi.", 'Интерес — то, что любит аудитория, — появляется на сайте карточкой.', 'An interest, that is, something the audience loves, shows up on the site as a card.'),
      L3("Do'stingizga sovg'a tanlayotganda birinchi navbatda nimani o'ylaysiz? U nimani yaxshi ko'rishini, albatta. Saytdagi kartochkalar ham auditoriyaning qiziqishiga qarab tanlanadi.", 'Выбирая другу подарок, ты думаешь, что он любит. Сайт выбирают так же.', 'When you choose a gift for a friend, you think about what they love. A site is chosen the same way.')
    ],
    say: L3("Yana bir sir: auditoriya nimani yaxshi ko'radi? Buni qiziqish deyishadi. Hozir promptda faqat yosh bor.",
             'Ещё один секрет: что любит аудитория? Это называют интересами. Сейчас в промпте только возраст.',
             'One more secret: what does the audience like? That’s called interests. Right now the prompt has only the age.'),
    what: L3("Kitob ko'rgazmasi sayti", 'Сайт книжной выставки', 'A book fair site'),
    why: L3("bolalar ko'rgazmaga kelsin", 'чтобы дети пришли на выставку', 'get kids to come to the fair'),
    b0: L3('10–12 yoshli bolalar', 'дети 10–12 лет', 'kids aged 10–12'),
    b1: L3("10–12 yoshli bolalar, komikslarni yaxshi ko'radi", 'дети 10–12 лет, любят комиксы', 'kids aged 10–12 who love comics'),
    b2: L3("10–12 yoshli bolalar, komikslar va sarguzashtlarni yaxshi ko'radi", 'дети 10–12 лет, любят комиксы и приключения', 'kids aged 10–12 who love comics and adventures'),
    b3: L3("10–12 yoshli bolalar, o'yinlar va sovg'alarni yaxshi ko'radi", 'дети 10–12 лет, любят игры и подарки', 'kids aged 10–12 who love games and prizes'),
    says: [
      L3("«Komikslarni yaxshi ko'radi» — voy, «Komikslar» kartochkasi chiqdi!", '«Любят комиксы» — ого, появилась карточка «Комиксы»!', '“They love comics”: wow, a “Comics” card appeared!'),
      L3("Sarguzashtlarni qo'shdik — mana, yana bir kartochka.", 'Добавили приключения — вот ещё одна карточка.', 'We added adventures: here’s another card.'),
      L3("O'yin va sovg'alarni yaxshi ko'rsa-chi? Kartochkalar butunlay almashdi.", 'А если любят игры и подарки? Карточки полностью сменились.', 'And if they love games and gifts? The cards changed completely.')
    ],
    done: L3("Demak, yoshi bilan birga qiziqishini ham yozamiz.", 'Значит, вместе с возрастом пишем и интересы.', 'So we write the interests along with the age.'),
    asks: [L3('Qarang: faqat yoshi', 'Смотри: только возраст', 'Watch: just the age'), L3('Qarang: komikslar', 'Смотри: комиксы', 'Watch: comics'),
      L3('Qarang: sarguzashtlar', 'Смотри: приключения', 'Watch: adventures'), L3("Qarang: o'yin va sovg'alar", 'Смотри: игры и подарки', 'Watch: games and prizes')],
    askDone: L3("Qiziqishlar saytga kartochka bo'lib tushadi", 'Интересы попадают на сайт карточками', 'Interests land on the site as cards')
  },
  s6: {
    eyebrow: L3('Qiziqishlar', 'Интересы', 'Interests'),
    card: { h: BUY, t: L3("Maktabda «Hayvonlar bayrami» bo'ladi. U 8–10 yoshli bolalar uchun, ular hayvonlarni va o'yinlarni yaxshi ko'radi.", 'В школе будет «Праздник животных». Он для детей 8–10 лет, они любят животных и игры.', 'The school is holding an “Animal Festival”. It’s for kids aged 8–10, who love animals and games.') },
    say: L3("Hayvonlar bayrami! Buyurtmaga qarang: «Kim uchun?»ga kimlar kelishini va nimani yaxshi ko'rishini yozing.",
         'Праздник животных! Посмотри на заказ: напиши в «Для кого?», кто придёт и что они любят.',
         'An animal festival! Look at the order: in “Who for?”, write who’s coming and what they love.'),
    what: L3('Hayvonlar bayrami sayti', 'Сайт праздника животных', 'An animal festival site'),
    why: L3('bolalar bayramga kelsin', 'чтобы дети пришли на праздник', 'get kids to come to the festival'),
    ph: L3("kim uchun va nimani yaxshi ko'radi?", 'для кого и что они любят?', 'who for and what do they love?'),
    msgs: {
      other: L3("Buyurtmada yoshi aniq yozilgan-ku: bayram sakkiz yoshdan o'n yoshgacha bo'lgan bolalar uchun.", 'В заказе указан возраст: дети от восьми до десяти лет.', 'The request gives an age: kids from eight to ten.'),
      noLike: L3("Bolalarni to'g'ri yozdingiz. Endi ular nimani yaxshi ko'rishini ham qo'shing, bu ham buyurtmada bor.", 'Кто они — есть. Теперь добавь, что они любят: это есть в заказе.', 'You’ve got who they are. Now add what they love: it’s in the request.')
    },
    hints: [
      L3("Buyurtmada ikki narsani topasiz: bayramga kimlar keladi va ular nimani yaxshi ko'radi.", 'В заказе две вещи: кто они и что любят.', 'The request has two things: who they are and what they love.'),
      L3("Oldin yoshi bilan kimligini yozing, keyin ular nimani yaxshi ko'rishini qo'shing.", 'Сначала возраст и кто они, потом — что они любят.', 'First their age and who they are, then what they love.'),
      L3("Namunadagi qatorni ko'chirib yozing-da, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3("8–10 yoshli bolalar, hayvonlar va o'yinlarni yaxshi ko'radi", 'дети 8–10 лет, любят животных и игры', 'kids aged 8–10 who love animals and games'),
    ok: L3("Ajoyib! Saytda «Hayvonlar» bilan «O'yinlar» kartochkalari chiqdi, harflar ham katta, ranglar ham yorqin bo'ldi. Bayramga keladigan bolalar buni darrov yoqtirib qoladi!", 'Класс! На сайте появились карточки «Животные» и «Игры», буквы крупные и яркие. Это сайт именно для детей!', 'Great! “Animals” and “Games” cards appeared, with big bright letters. This is a site made for kids!'),
    ask: L3("Kimlar va nimani yaxshi ko'rishini yozing", 'Напиши, кто они и что любят', 'Write who they are and what they love')
  },
  s7: {
    eyebrow: L3('Qaysi qator?', 'Какая строка?', 'Which line?'),
    say: L3("Endi uchala savolni aralashtirib yuboramiz! Kartochkadagi so'zlar promptning qaysi qatoriga tushadi: «Nima?» qatorigami, «Nega?» qatorigami yoki «Kim uchun?» qatorigami?",
      'Теперь используем все три вопроса. Я говорю фразу, а ты выбираешь, в какую строку промпта она попадает: Что, Зачем или Для кого?',
      'Now let’s use all three questions. I say a phrase, and you choose which prompt line it goes in: What, Why or Who for?'),
    card: L3('Bu qaysi qatorga?', 'В какую строку?', 'Which line is it?'),
    ask: L3('Qatorni tanlang', 'Выбери строку', 'Choose the line'),
    hint1: L3("Bu so'zlar nima haqida: saytning o'zi haqidami, maqsad haqidami yoki odamlar haqidami?", 'О чём фраза: о вещи, о цели или о людях?', 'What is the phrase about: a thing, a goal or people?'),
    hint2: L3("Sayt nima ekanini «Nima?» qatori aytadi. «Kim nima qilsin?» degan savolga «Nega?» qatori javob beradi. Kimlar va necha yoshda ekani esa «Kim uchun?» qatorida turadi.", 'Что за сайт — это «Что?». Кто что должен сделать — «Зачем?». Кто они и сколько им лет — «Для кого?».', 'What the site is: “What?”. Who should do what: “Why?”. Who they are and their age: “Who for?”.'),
    items: [
      { t: L3('Rasm kursi sayti', 'Сайт курса рисования', 'A drawing course site'), right: 'what', why: L3("Bu so'zlar nima yaratayotganimizni aytadi: rasm kursi sayti.", 'Это что мы создаём: сайт курса рисования.', 'That’s what we’re making: a drawing course site.') },
      { t: L3('7–9 yoshli bolalar', 'дети 7–9 лет', 'kids aged 7–9'), right: 'who', why: L3("Bu yerda saytni kimlar ko'rishi va ularning yoshi aytilgan.", 'Это для кого: с возрастом.', 'That’s who it’s for, with an age.') },
      { t: L3('odamlar pitsa buyurtma qilsin', 'чтобы люди заказывали пиццу', 'get people to order pizza'), right: 'why', why: L3("Gap saytning ishi haqida: odamlar pitsa buyurtma qilsin.", 'Это цель: что делает сайт.', 'That’s the goal: what the site does.') },
      { t: L3("futbolni yaxshi ko'radigan o'smirlar", 'подростки, которые любят футбол', 'teens who love football'), right: 'who', why: L3("O'smirlar auditoriya bo'ladi, futbol esa ularning qiziqishi.", 'Это аудитория и её интерес.', 'That’s the audience and its interest.') },
      { t: L3("o'quvchilar kursga yozilsin", 'чтобы ученики записывались на курс', 'get students to sign up for the course'), right: 'why', why: L3("Bunda kim nima qilsin, aytilgan: o'quvchilar kursga yozilsin. Bu maqsad bo'ladi.", 'Это цель: кто что должен сделать.', 'That’s the goal: who should do what.') },
      { t: L3("Kitob do'koni sayti", 'Сайт книжного магазина', 'A bookshop site'), right: 'what', why: L3("Kitob do'koni sayti aniq narsa bo'ladi, u saytning o'zini aytadi.", 'Это конкретная вещь: сайт книжного магазина.', 'That’s a specific thing: a bookshop site.') }
    ],
    right: L3("Topdingiz!", 'Точно!', 'Exactly!'),
    ok: L3("Oltita gapning hammasi o'z joyida! Endi uchala savolni bir-biridan bemalol ajratasiz.", 'Класс! Ты различаешь все три вопроса.', 'Great! You can tell all three questions apart.')
  },
  s9: {
    eyebrow: L3('Ikki auditoriya', 'Две аудитории', 'Two audiences'),
    help: [
      L3("«Kim uchun?» qatoriga qarang-chi, keyin saytning tepasiga va eng pastki bo'limiga.", 'Посмотри на строку промпта, на верх сайта и на нижний раздел.', 'Look at the prompt line, the top of the site and the bottom section.'),
      L3("Ba'zan saytning ikkita auditoriyasi bo'ladi: uni ikki xil odam ko'radi. Biri tanlaydi, ikkinchisi esa «mayli» deydi va pulini to'laydi.", 'Две аудитории — это когда сайт смотрят двое разных: один выбирает, другой решает.', 'Two audiences means two different kinds of people look at the site: one chooses, the other decides.'),
      L3("O'yinchoq do'konida nima bo'ladi? Bolalar o'yinchoq tanlaydi, ota-onalar esa narxiga qaraydi. Ikki auditoriyali sayt ham ikkalasiga yoqishi kerak.", 'В магазине игрушек дети выбирают игрушку, а родители смотрят на цену.', 'In a toy shop, kids choose the toy and parents look at the price.')
    ],
    say: L3("Yozgi lagerni bolalar tanlaydi, pulini ota-onalar to'laydi. Hozir sayt faqat bolalar uchun.",
             'Летний лагерь выбирают дети, а платят родители. Сейчас сайт только для детей.',
             'Kids choose the summer camp, but parents pay. Right now the site is just for kids.'),
    what: L3('Yozgi lager sayti', 'Сайт летнего лагеря', 'A summer camp site'),
    why: L3('bolalar lagerga yozilsin', 'чтобы детей записывали в лагерь', 'get kids signed up for camp'),
    c0: L3('8–12 yoshli bolalar', 'дети 8–12 лет', 'kids aged 8–12'),
    c1: L3('ularning ota-onalari', 'их родители', 'their parents'),
    c2: L3('8–12 yoshli bolalar va ularning ota-onalari', 'дети 8–12 лет и их родители', 'kids aged 8–12 and their parents'),
    says: [
      L3("Faqat ota-onalarni yozdik — sayt sokin, lekin bolalarga qiziq emas!", 'Написали только родителей — сайт спокойный, но детям неинтересно!', 'We wrote only the parents: the site is calm, but kids find it boring!'),
      L3("Ikkalasini yozdik: tepasi bolalarga yorqin, pastda ota-onalar bo'limi. Hamma xursand!", 'Написали обоих: верх яркий для детей, внизу раздел для родителей. Все довольны!', 'We wrote both: a bright top for kids, a parents’ section below. Everyone’s happy!')
    ],
    done: L3("Ikki xil odam ko'rsa, ikkalasini yozamiz: oldin asosiysini.", 'Если смотрят двое разных, пишем обоих: сначала главного.', 'If two kinds of people view it, write both, the main one first.'),
    asks: [L3('Qarang: faqat bolalar', 'Смотри: только дети', 'Watch: kids only'), L3('Qarang: faqat ota-onalar', 'Смотри: только родители', 'Watch: parents only'), L3('Qarang: ikkalasi ham', 'Смотри: оба', 'Watch: both')],
    askDone: L3("Ikki auditoriya bo'lsa, ikkalasini yozing", 'Две аудитории — пиши обе', 'Two audiences? Write both')
  },
  s10: {
    eyebrow: L3('Ikki auditoriya', 'Две аудитории', 'Two audiences'),
    card: { h: BUY, t: L3("Suzish kursi 6–9 yoshli bolalarni kutadi. Bolalarni ota-onalari yozdiradi, ular xavfsizlik va narxni so'raydi.", 'Курс плавания ждёт детей 6–9 лет. Записывают их родители — они спрашивают о безопасности и ценах.', 'The swimming course is for kids aged 6–9. Their parents sign them up and ask about safety and prices.') },
    say: L3("Suzish kursi buyurtmasida ikki xil odam bor. Ikkalasini ham «Kim uchun?»ga yozing.",
         'В заказе курса плавания двое разных людей. Напиши в «Для кого?» обоих.',
         'The swimming course order has two kinds of people. Write both in “Who for?”.'),
    what: L3('Suzish kursi sayti', 'Сайт курса плавания', 'A swimming course site'),
    why: L3('bolalar kursga yozilsin', 'чтобы детей записывали на курс', 'get kids signed up for the course'),
    ph: L3('kimlar uchun?', 'для кого?', 'who for?'),
    msgs: {
      noParents: L3("Bolalarni yozibsiz, lekin ularni kursga kim yozdiradi? Ota-onalarni ham qo'shing.", 'Дети есть, а кто их записывает? Добавь и родителей.', 'You’ve got the kids, but who signs them up? Add the parents too.'),
      noKids: L3("Ota-onalar bor ekan. Lekin suzishni kim o'rganadi? Bolalarni ham yozing.", 'Родители есть. А курс для кого? Напиши и детей.', 'You’ve got the parents. But who is the course for? Write the kids too.'),
      other: L3("Buyurtmaga yana bir qarang-chi: kim suzadi-yu, kim yozdiradi?", 'Посмотри в заказ: кто плавает и кто записывает?', 'Check the request: who swims and who signs them up?')
    },
    hints: [
      L3("Buyurtmada ikki xil odam bor. Ulardan qaysi biri suzadi, qaysi biri yozdiradi?", 'Кто в заказе: кто плавает и кто записывает?', 'Who’s in the request: who swims and who signs them up?'),
      L3("Bolalarni ham, ota-onalarni ham yozing, ularni «va» so'zi bilan ulang.", 'Дети и родители: напиши обоих через «и».', 'Kids and parents: write both, joined with “and”.'),
      L3("Namunadagi qatorni yozib chiqing, keyin «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3('6–9 yoshli bolalar va ularning ota-onalari', 'дети 6–9 лет и их родители', 'kids aged 6–9 and their parents'),
    ok: L3("Barakalla! Ikkala auditoriyani ham yozdingiz, shuning uchun sayt ikkiga bo'lindi: tepasi bolalarni quvontiradi, pastki bo'limi esa ota-onalarning savollariga javob beradi.", 'Молодец! Верх яркий для детей, внизу для родителей — безопасность и цены. Сайт подходит обоим.', 'Well done! A bright top for kids, safety and prices for parents below. The site suits both.'),
    ask: L3('Ikkala auditoriyani yozing', 'Напиши обе аудитории', 'Write both audiences')
  },
  det: {
    eyebrow: L3('Detektiv', 'Детектив', 'Detective'),
    say: L3("Detektiv o'yini, endi odamlarni qidiramiz! Sayt kim uchun yaratilgan?",
         'Игра в детектива, теперь ищем людей! Для кого сделан сайт?',
         'Detective game, now we’re looking for people! Who was this site made for?'),
    ask: L3('Saytga qarab auditoriyani toping', 'Найди аудиторию по сайту', 'Work out the audience from the site'),
    qWhom: L3('Bu sayt kim uchun?', 'Для кого этот сайт?', 'Who is this site for?'),
    qWhich: L3("Qaysi «Kim uchun?» shu saytni yaratdi?", 'Какое «Для кого?» дало этот сайт?', 'Which “Who for?” made this site?'),
    whom: { kids: L3('Bolalar', 'Дети', 'Kids'), parents: L3('Ota-onalar', 'Родители', 'Parents'), old: L3('Buvi va bobolar', 'Бабушки и дедушки', 'Grandparents') },
    hint1: L3("Saytdagi harflarga, ranglarga va qo'shimcha bo'limlarga bir qarang-chi.", 'Посмотри на буквы, цвета и дополнительные разделы.', 'Look at the letters, the colours and the extra sections.'),
    hint2: L3("Bolalar uchun sayt yorqin, harflari katta bo'ladi. Ota-onalar uchun xavfsizlik bilan narx chiqadi. Buvi va bobolar uchun esa harflar juda katta, telefon raqami ham ko'zga tashlanib turadi.", 'Детям — ярко и крупно. Родителям — безопасность и цены. Старшим — очень крупные буквы и телефон.', 'For kids: bright and big. For parents: safety and prices. For older people: very big letters and a phone number.'),
    items: [
      { type: 'whom', site: { what: L3("Robot to'garagi sayti", 'Сайт кружка робототехники', 'A robotics club site'), why: L3("bolalar to'garakka yozilsin", 'чтобы дети записывались в кружок', 'get kids to sign up for the club'), who: L3('7–9 yoshli bolalar', 'дети 7–9 лет', 'kids aged 7–9') },
        right: 'kids', why: L3("Harflar katta, ranglar yorqin, tugma o'yinchoqqa o'xshaydi. Bunday sayt bolalar uchun yasaladi.", 'Буквы крупные, цвета яркие, кнопка как игрушка: это для детей.', 'Big letters, bright colours, a toy-like button: this is for kids.') },
      { type: 'whom', site: { what: L3("Pitsa do'koni sayti", 'Сайт пиццерии', 'A pizza shop site'), why: L3('odamlar pitsa buyurtma qilsin', 'чтобы люди заказывали пиццу', 'get people to order pizza'), who: L3('keksalar', 'пожилые люди', 'senior citizens') },
        right: 'old', why: L3("Harflar juda katta, telefon raqami ham ko'zga tashlanib turibdi. Bunaqa saytni buvi va bobolar uchun qilishadi.", 'Очень крупные буквы и номер телефона: это для старшего поколения.', 'Very big letters and a phone number: this is for older people.') },
      { type: 'whom', site: { what: L3('Suzish kursi sayti', 'Сайт курса плавания', 'A swimming course site'), why: L3('bolalar kursga yozilsin', 'чтобы детей записывали на курс', 'get kids signed up for the course'), who: L3('bolalarning ota-onalari', 'родители детей', 'parents of young children') },
        right: 'parents', why: L3("Ranglari sokin, saytda xavfsizlik, narx va jadval bor. Ota-onalar aynan shularni qidiradi.", 'Спокойные цвета, безопасность, цены и расписание: это для родителей.', 'Calm colours, safety, prices and a schedule: this is for parents.') },
      { type: 'which', site: { what: L3("Kitob ko'rgazmasi sayti", 'Сайт книжной выставки', 'A book fair site'), why: L3("bolalar ko'rgazmaga kelsin", 'чтобы дети пришли на выставку', 'get kids to come to the fair'), who: L3("10–12 yoshli bolalar, komikslarni yaxshi ko'radi", 'дети 10–12 лет, любят комиксы', 'kids aged 10–12 who love comics') },
        a: L3("10–12 yoshli bolalar, sportni yaxshi ko'radi", 'дети 10–12 лет, любят спорт', 'kids aged 10–12 who love sport'), b: L3('ota-onalar', 'родители', 'parents'), c: L3("10–12 yoshli bolalar, komikslarni yaxshi ko'radi", 'дети 10–12 лет, любят комиксы', 'kids aged 10–12 who love comics'),
        right: 'c', why: L3("Saytda «Komikslar» kartochkasi turibdi, demak, promptda komikslar yozilgan ekan. Ular faqat C variantida bor.", 'На сайте есть карточка «Комиксы» — значит, в промпте написаны комиксы. Это C.', 'The site has a “Comics” card, so the prompt mentioned comics. That’s C.') }
    ],
    right: L3('Barakalla!', 'Точно!', 'Exactly!'),
    ok: L3("Qoyil! Endi sayt kim uchun yasalganini uning ko'rinishidan bilib olasiz.", 'Класс! Ты находишь аудиторию сайта по его виду.', 'Great! You can work out a site’s audience just by looking at it.')
  },
  s14: {
    eyebrow: L3("O'z saytingiz", 'Твой сайт', 'Your site'),
    say: L3("Endi o'z saytingiz! Uchala qatorni yozing, lekin eng muhimi — sayt kim uchun.",
              'Теперь твой сайт! Напиши три строки, но главное — для кого сайт.',
              'Now it’s your site! Write all three lines, but the key one is who it’s for.'),
    phWhat: L3('nima yaratasiz?', 'что создаёшь?', 'what are you making?'),
    phWhy: L3('sayt nima qilishi kerak?', 'что должен сделать сайт?', 'what should the site do?'),
    phWho: L3("kim uchun va nimani yaxshi ko'radi?", 'для кого и что они любят?', 'who for and what do they love?'),
    msgs: {
      noWhat: L3("«Nima?» qatori bo'sh qolibdi. Qanday sayt yaratasiz?", 'Напиши строку «Что?»: какой сайт создаёшь?', 'Write the “What?” line: what site are you making?'),
      kind: L3("Hozircha bu mavzuga o'xshaydi. Aniq narsani yozing: klub, server, do'kon yoki bayram sayti.", 'Это только тема. Напиши конкретную вещь: сайт клуба, сервера, магазина или праздника.', 'That’s just a topic. Write a specific thing: a club, server, shop or party site.'),
      noWhy: L3("Saytingiz nima ish qiladi? Buni «Nega?» qatoriga yozing.", 'Теперь напиши строку «Зачем?»: что должен сделать сайт?', 'Now write the “Why?” line: what should the site do?'),
      pretty: L3("Bunday istak maqsad bo'lolmaydi. Saytingizni ochgan mehmon nima qilsin?", 'Это пожелание, а не цель. Что сайт должен сделать для гостя?', 'That’s a wish, not a goal. What should the site do for a visitor?'),
      goal: L3("Maqsadni aniqroq yozing: odamlar yozilsinmi, buyurtma qilsinmi yoki kelsinmi?", 'Напиши цель: чтобы записывались, заказывали или приходили?', 'Write the goal: should people sign up, order or come?'),
      noWho: L3("Eng muhim qator qoldi. Saytingizni kimlar ochadi? Shuni «Kim uchun?» qatoriga yozing.", 'Теперь напиши строку «Для кого?»: кто будет смотреть сайт?', 'Now write the “Who for?” line: who will look at the site?')
    },
    hints: [
      L3("O'zingizdan uchta savol so'rang: nima yarataman, odamlar nima qilsin va sayt kim uchun?", 'Что создаёшь? Что они должны сделать? Для кого сайт?', 'What are you making? What should they do? Who is the site for?'),
      L3("«Kim uchun?»ga yoshi va qiziqishini yozing. Ikki xil odam ko'rsa, ikkalasini yozing.",
              'В «Для кого?» напиши возраст и интересы. Если смотрят двое разных — напиши обоих.',
              'In “Who for?”, write the age and interests. If two kinds of people view it, write both.'),
      L3("Namunadagidek yozib, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3("Futbol klubimiz sayti · bolalar klubga yozilsin · futbolni yaxshi ko'radigan 11–13 yoshli bolalar", 'Сайт нашего футбольного клуба · чтобы ребята записывались в клуб · дети 11–13 лет, которые любят футбол', 'Our football club site · get kids to sign up for the club · kids aged 11–13 who love football'),
    ok: L3("Voy, mana bu sayt! Endi uni ochgan odam darrov «Bu aynan men uchun-ku!» deb o'ylaydi.", 'Ого, классно! Это твой промпт из трёх строк. Дома отправишь его настоящему ИИ.', 'Wow, great! That’s your three-line prompt. At home you’ll send it to a real AI.'),
    ask: L3("O'z saytingiz uchun uchta qatorni yozing", 'Напиши три строки для своего сайта', 'Write three lines for your own site')
  },
  fin: {
    eyebrow: L3('Xulosa', 'Вывод', 'Summary'),
    say: [
      { text: L3("Endi bilaman, nega zerikdi! Bolalarga bir narsa kerak, ota-onalarga boshqa. «Hamma uchun» — bu «hech kim uchun».",
             'Теперь понятно, почему было скучно! Детям нужно одно, родителям другое. «Для всех» — это «ни для кого».',
             'Now I know why it was boring! Kids need one thing, parents another. “For everyone” means “for no one”.'), k: 'riddle' },
      { text: L3("Mana uch qatorli promptingiz va saytingiz!", 'Вот твой промпт из трёх строк и сайт!', 'Here’s your three-line prompt and your site!'), k: 'own' },
      { text: L3("«Kim uchun?» — yoshi, kimligi va nimani yaxshi ko'rishi.", '«Для кого?» — возраст, кто они и что любят.', '“Who for?”: age, who they are and what they love.'), k: 'who' },
      { text: L3("Uyga: promptni haqiqiy sun'iy intellektga yuboring. Keyingi dars — saytning ichida nima bo'ladi?",
             'Дома отправь промпт настоящему ИИ. На следующем уроке — что будет внутри сайта?',
             'At home, send the prompt to a real AI. Next lesson: what goes inside the site?') }
    ],
    roles: { what: L3("aniq narsa: turnir, klub, do'kon", 'конкретная вещь: турнир, клуб, магазин', 'a specific thing: tournament, club, shop'), why: L3('maqsad: sayt nima qilsin', 'цель: что сделает сайт', 'the goal: what the site should do'),
      who: L3("auditoriya: yoshi, kimligi, nimani yaxshi ko'radi", 'аудитория: возраст, кто они, что любят', 'the audience: age, who they are, what they love') },
    hw: L3("Promptingizni haqiqiy sun'iy intellektga yuboring va saytingizni yarating.", 'Отправь свой промпт настоящему ИИ и сделай свой сайт.', 'Send your prompt to a real AI and make your site.'),
    ask: L3('Promptingiz va saytingizga qarang', 'Посмотри на свой промпт и сайт', 'Look at your prompt and your site')
  },
  qz: {
    eyebrow: L3("Tezkor tekshiruv", 'Быстрая проверка', 'Quick check'),
    say: L3("Tezkor tekshiruv! Qaysi javob aniqroq va so'zlar qaysi qatorga tushadi?",
             'Быстрая проверка! Какой ответ точнее и в какую строку попадают слова?',
             'Quick check! Which answer is more exact, and which line do the words go in?')
  }
};

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { help: 1, says: 1, magic: 1, msgs: 1, hint1: 1, hint2: 1, why: 1, items: 1, right: 1 });
Object.assign(NOT_SPOKEN_IN, { items: { a: 1, b: 1, c: 1, site: 1, right: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:../ai1/ai1-engine.jsx@*/

/*@FILE:../ai1/ai1-kit.jsx@*/

/*@FILE:../ai1/ai-common.jsx@*/

/*@FILE:ai2-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../css17/c17.css@*/
/*@FILE:../ai1/ai1.css@*/
/*@FILE:ai2.css@*/
`;
