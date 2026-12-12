// =============================================================================
// МОДУЛЬ «ИИ» · Урок 4 — «Как должен выглядеть сайт?»
// (облик «промпт в поле ИИ-приложения» поверх рамки CoddyCamp; 12.11.2026). Дети 11–14, проходят сами.
// Один самодостаточный JSX: канон курса (до пометки «УРОК») + урок.
// Сборка: node tools/ai4/build.mjs → lessons/ai/04-kak-vyglyadit.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 4 · «Как должен выглядеть сайт?» · модуль ai-m1-sayt =====
//
// ЗАМЫСЕЛ (план заказчика: каждый урок добавляет в промпт новый кусок; темы урока — стиль, цвета, настроение,
// карточки, тени, шрифты). Коди пишет для киберспортивного турнира «chiroyli bo'lsin», и ИИ делает нежно-розовый
// сайт, «как цветочный магазин». Урок учит пятому вопросу формулы «Ko'rinishi?»: настроение (стиль), цвета (первый —
// главный), форма карточек и тени, шрифт. Загадка (без имён): Коди думает, что «красиво» для всех значит одно и то же.
// Разгадка: «красиво» у каждого своё; ИИ понимает только описание — настроение, цвета, форма, шрифт.
//
// ДУГА (17 экранов):
//   s1 крючок (пять строк, «Ko'rinishi?» = «chiroyli bo'lsin» → розовый сайт для киберспорта, «Taxmin»; загадка)
//   настроение: s2 показ (пусто → современный → минимализм → весёлый) · s3 сам (праздник в детском саду) ·
//               s4 что точнее (раунды)
//   цвета: s5 показ (синий и белый → красный и жёлтый → чёрный и золотой) · s6 сам (цвета пиццерии) ·
//          s7 какой стиль подходит (раунды)
//   форма и шрифт: s8 показ (скругления → большие тени → прямые углы, без теней, шрифт кода) · s9 сам (бабушкины
//          сладости: рукописный шрифт) · s10 сам, перенос (киберспорт: тёмный неон)
//   думать промптом: g1 главный цвет первым (клуб: красный, не жёлтый) · det детектив (какое «Ko'rinishi?» дало сайт;
//          какой это стиль) · s12 почини «chiroyli va zo'r» Коди (олимпиада) · s13 полное описание вида · s14 свой сайт
//   итог: q1 верно или нет · fin вывод с разгадкой, свой промпт из пяти строк и сайт, домашка.
//
// ОСОБЫЕ ПРАВИЛА УРОКА
//   · ИИ — симулятор (tools/ai1/ai1-kit.jsx, aiSite с pr.look, lookOf, lookCss): настроение — набор правил облика,
//     первый цвет — главный, второй — кнопки, белый — светлый фон; форма (скругления / прямые углы), тени (большие /
//     без теней), шрифт (рукописный, с засечками, кода, крупный). «Chiroyli» — догадка ИИ: нежно-розовый, «Taxmin».
//     Свой «Ko'rinishi?» важнее облика под аудиторию. Метки «Ko'rinishi?» (зелёные) — у названия, кнопки и карточки.
//   · Промпт ученика уходит ИИ всегда; проверка называет, чего не хватает.
//   · Узбекский — по /uzbekcha; в речи нет символов и цифр через тире.
//
// СИСТЕМА СЛОВ: uslub — стиль (ya'ni «saytning kayfiyati»); kayfiyat — настроение; asosiy rang — главный цвет;
// shrift — шрифт (ya'ni «harflarning ko'rinishi»); soya — тень; burchak — угол.
//
// ОБРАЩЕНИЕ: UZ — Siz, RU — «ты» без рода, EN — «you».
// =============================================================================
const META = {
  lessonId: 'ai-04-kak-vyglyadit',
  module: 'ai-m1-sayt',
  lessonTitle: {
    uz: "4-dars. Sayt qanday ko'rinadi?",
    ru: 'Урок 4. Как должен выглядеть сайт?',
    en: 'Lesson 4. How should the site look?'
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
  next: L3('Sayt qanday ishlaydi?', 'Как сайт должен вести себя?', 'How should the site behave?'),
  width: L3('Oyna kengligi', 'Ширина окна', 'Window width'),
  pc: L3('Kompyuter', 'Компьютер', 'Computer'),
  phone: L3('Telefon', 'Телефон', 'Phone'),
  hintN: L3('Yordam', 'Подсказка', 'Hint')
};
// Названия стилей — для выбора и детектива.
const MOOD_L = {
  fun: L3('Quvnoq', 'Весёлый', 'Playful'), serious: L3('Jiddiy', 'Строгий', 'Serious'), neon: L3('Neon', 'Неон', 'Neon'),
  calm: L3('Sokin', 'Спокойный', 'Calm'), minimal: L3('Minimalist', 'Минимализм', 'Minimal'), retro: L3('Retro', 'Ретро', 'Retro'),
  modern: L3('Zamonaviy', 'Современный', 'Modern'), dark: L3("Qorong'i", 'Тёмный', 'Dark')
};

// ─────────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, says, magic, done, ok, msgs, hints, help, why, hint1, hint2 …; печатаются: eyebrow, ask, card,
// строки промптов.
// ─────────────────────────────────────────────────────────────────────────────
const BUY = L3('Buyurtma', 'Заказ', 'Request');
// Общие ответы проверки «Ko'rinishi?».
const M = {
  empty: L3("«Ko'rinishi?» qatori hali bo'sh. Sayt qanday ko'rinishi kerakligini shu yerga yozing.", 'Напиши в строку «Как выглядит?»: каким должен быть сайт?', 'Write in the “How it looks?” line: how should the site look?'),
  vague: L3("«Chiroyli» degan so'zdan sun'iy intellekt qanday dizayn kerakligini bilib ololmaydi. Aniqroq yozing: kayfiyati, ranglari, burchaklari va shrifti qanaqa bo'lsin?", '«Красиво» у каждого своё. Опиши точно: настроение, цвета, углы, шрифт.', '“Pretty” means something different to everyone. Be precise: mood, colours, corners, font.'),
  none: L3("Sun'iy intellekt bu so'zlardan dizaynni tushunmadi. Masalan, quvnoq, sokin, minimalist, zamonaviy yoki «qizil va oq» deb yozib ko'ring.", 'ИИ не узнал по этим словам дизайн. Например: весёлый, спокойный, минимализм, современный, красный и белый.', 'The AI didn’t recognise a design. For example: playful, calm, minimal, modern, red and white.')
};
const C = {
  s1: {
    eyebrow: L3("Sayt qanday ko'rinadi?", 'Как выглядит сайт?', 'How does it look?'),
    say: L3("Salom! Kibersport turniridan buyurtma keldi. To'rtta qator tayyor, beshinchisiga «chiroyli bo'lsin» dedim. «Yuborish»ni bosing!",
           'Привет! Заказ от киберспортивного турнира. Четыре строки готовы, в пятой я написал «пусть будет красиво». Нажми «Отправить»!',
           'Hi! An order from an esports tournament. Four lines are ready, and in the fifth I wrote “make it pretty”. Tap “Send”!'),
    what: L3('Kibersport turniri sayti', 'Сайт киберспортивного турнира', 'An esports tournament site'),
    why: L3("o'yinchilar ro'yxatdan o'tsin", 'чтобы игроки записывались', 'get players to sign up'),
    who: L3("kompyuter o'yinlarini yaxshi ko'radigan o'smirlar", 'подростки, которые любят компьютерные игры', 'teens who love computer games'),
    inside: L3('jadval, qoidalar, aloqa', 'расписание, правила, контакты', 'schedule, rules, contact'),
    look: L3("chiroyli bo'lsin", 'пусть будет красиво', 'make it pretty'),
    empty: L3("Bu yerda sun'iy intellekt yaratgan sayt chiqadi", 'Здесь появится сайт, который сделает ИИ', 'The site the AI makes will appear here'),
    magic: L3("Voy, pushti rang, xuddi gul do'koni! «Taxmin» belgilariga qarang — chiroylini sun'iy intellekt o'zi hal qildi.",
           'Ого, розовый, как цветочный магазин! Посмотри на метки «Догадка» — что красиво, ИИ решил сам.',
           'Whoa, pink, like a flower shop! Look at the “Guess” labels: the AI decided what “pretty” means itself.'),
    done: L3("«Chiroyli» desam, hamma bir xil tushunadi-ku! Siz nima deysiz? Bugun beshinchi savol: sayt qanday ko'rinadi?",
           'Скажу «красиво» — все поймут одинаково! Как думаешь? Сегодня пятый вопрос: как выглядит сайт?',
           'If I say “pretty”, everyone understands the same thing! What do you think? Today’s fifth question: how does the site look?'),
    seen: { h: L3("O'yinchilar nima dedi", 'Что сказали игроки', 'What the players said'), t: L3("«Bu gul do'konimi? Kibersport qorong'i va neon bo'lishi kerak!»", '«Это что, цветочный магазин? Киберспорт должен быть тёмным и неоновым!»', '“Is this a flower shop? Esports should be dark and neon!”') },
    ask: L3('«Yuborish»ni bosing', 'Нажми «Отправить»', 'Tap “Send”'),
    askDone: L3("«Chiroyli» kibersportga mos chiqmadi", '«Красиво» не подошло киберспорту', '“Pretty” didn’t suit esports')
  },
  s2: {
    eyebrow: L3('Kayfiyat', 'Настроение', 'Mood'),
    help: [
      L3("Promptdagi oxirgi qatorga qarang-chi, keyin saytning ranglariga, burchaklariga va sarlavhasiga ham. Qatordagi bitta so'z o'zgarganda, ular ham birga o'zgaryapti.", 'Посмотри на строку промпта и на цвета, углы и заголовок сайта.', 'Look at the prompt line and at the site’s colours, corners and heading.'),
      L3("Bu so'z saytning uslubini hal qiladi. Uslub esa saytning kayfiyati bo'ladi: quvnoqmi, jiddiymi yoki sokinmi. Shuning uchun bitta so'z butun dizaynni o'zgartirib yuboradi.", 'Стиль — это настроение сайта. Одно слово меняет весь дизайн.', 'Style is the site’s mood. One word changes the whole design.'),
      L3("To'yga bir xil, sport zaliga boshqacha, uyda esa umuman boshqacha kiyinasiz-ku. Sayt ham xuddi shunday: uslubiga qarab kiyinadi.", 'На праздник, на спорт и дома ты одеваешься по-разному. Сайт тоже «одевается» под настроение.', 'You dress differently for a party, for sport and for home. A site dresses for its mood too.')
    ],
    say: L3("Uslubdan, ya'ni saytning kayfiyatidan boshlaymiz. Kitob klubi uchun bu qator hozircha bo'sh.",
             'Начнём со стиля, то есть настроения сайта. У книжного клуба эта строка пока пустая.',
             'Let’s start with style, that is, the site’s mood. The book club’s line is still empty.'),
    what: L3('Kitob klubi sayti', 'Сайт книжного клуба', 'A book club site'),
    why: L3("kitobxonlar klubga yozilsin", 'чтобы читатели записывались в клуб', 'get readers to join the club'),
    who: L3("kitob o'qishni yaxshi ko'radigan o'smirlar", 'подростки, которые любят читать', 'teens who love reading'),
    inside: L3('rasmlar, jadval, aloqa', 'фото, расписание, контакты', 'photos, schedule, contact'),
    l1: L3('zamonaviy', 'современный', 'modern'),
    l2: L3('minimalist', 'минимализм', 'minimal'),
    l3: L3('quvnoq va yorqin', 'весёлый и яркий', 'playful and bright'),
    says: [
      L3("«Minimalist» — hammasi oppoq va toza, ortiqcha bezak yo'q.", '«Минимализм» — всё белое и чистое, без лишних украшений.', '“Minimalist”: everything is white and clean, no extra decoration.'),
      L3("«Quvnoq va yorqin» — sayt bayramga aylandi!", '«Весёлый и яркий» — сайт стал праздником!', '“Cheerful and bright”: the site turned into a party!')
    ],
    done: L3("«Ko'rinishi?»ga eng oldin saytning kayfiyatini yozamiz.", 'В «Как выглядит?» сначала пишем настроение сайта.', 'In “Look?” we write the site’s mood first.'),
    asks: [L3("Qarang: sun'iy intellekt o'zi tanladi", 'Смотри: ИИ выбрал сам', 'Watch: the AI chose itself'), L3('Qarang: zamonaviy', 'Смотри: современный', 'Watch: modern'),
      L3('Qarang: minimalist', 'Смотри: минимализм', 'Watch: minimal'), L3('Qarang: quvnoq', 'Смотри: весёлый', 'Watch: playful')],
    askDone: L3("Bitta so'z butun dizaynni o'zgartiradi", 'Одно слово меняет весь дизайн', 'One word changes the whole design')
  },
  s3: {
    eyebrow: L3('Kayfiyatni yozing', 'Напиши настроение', 'Write the mood'),
    card: { h: BUY, t: L3("Bog'cha bayrami sayti: kichkintoylar uchun, xuddi bayramdek kulgili va rang-barang tuyulsin.", 'Сайт праздника в детском саду: для малышей, пусть ощущается весёлым и разноцветным, как праздник.', 'A kindergarten party site: for little ones, it should feel fun and colourful, like a party.') },
    say: L3("Bog'chadan buyurtma: kichkintoylar bayrami. Buyurtmaga qarang-da, «Ko'rinishi?»ga kayfiyatni yozing.",
         'Заказ из детского сада: праздник малышей. Посмотри на заказ и напиши в «Как выглядит?» настроение.',
         'An order from a kindergarten: a party for little ones. Look at the order and write the mood in “Look?”.'),
    what: L3("Bog'cha bayrami sayti", 'Сайт праздника в детском саду', 'A kindergarten party site'),
    why: L3('ota-onalar bayramga kelsin', 'чтобы родители пришли на праздник', 'get parents to come to the party'),
    who: L3('4–6 yoshli bolalar va ularning ota-onalari', 'дети 4–6 лет и их родители', 'kids aged 4–6 and their parents'),
    inside: L3('rasmlar, jadval, aloqa', 'фото, расписание, контакты', 'photos, schedule, contact'),
    ph: L3("sayt qanday ko'rinsin?", 'каким будет сайт?', 'how should it look?'),
    msgs: {
      other: L3("Bunday uslub kichkintoylar bayramiga unchalik to'g'ri kelmaydi. Buyurtmada qanday kayfiyat so'ralganini yana bir o'qing.", 'Этот стиль не очень подходит празднику. Какое настроение просят в заказе?', 'That style doesn’t quite suit a party. What mood does the request ask for?')
    },
    hints: [
      L3("Buyurtmani yana bir o'qing-chi: bayram sayti qanday tuyulishi kerak ekan?", 'В заказе сказано, каким сайт должен ощущаться.', 'The request says how the site should feel.'),
      L3("Kulgili va rang-barang sayt kerak bo'lsa, unga quvnoq va yorqin uslub to'g'ri keladi.", 'Весёлый и разноцветный — это стиль «весёлый и яркий».', 'Fun and colourful is the playful, bright style.'),
      L3("Namuna pastda paydo bo'ldi. Shu so'zlarni «Ko'rinishi?» qatoriga yozing-da, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3('quvnoq va yorqin', 'весёлый и яркий', 'playful and bright'),
    ok: L3("Zo'r! Sayt rang-barang gradient, bayramona harflar va quvnoq kartochkalar bilan chiqdi. Kichkintoylar buni ko'rib, xursand bo'lib ketadi!", 'Огонь! Разноцветный градиент, праздничный шрифт, весёлые карточки. Настоящий сайт праздника!', 'Awesome! A colourful gradient, a party font, playful cards. A real party site!'),
    ask: L3("«Ko'rinishi?» qatoriga kayfiyatni yozing", 'Напиши настроение в «Как выглядит?»', 'Write the mood in “How it looks?”')
  },
  s4: {
    eyebrow: L3('Qaysi biri aniqroq?', 'Что точнее?', 'Which is clearer?'),
    say: L3("Endi ikki xil yozilgan «Ko'rinishi?» qatorini solishtiramiz. Har safar ulardan bittasi sun'iy intellektga ko'proq yordam beradi. Shu aniqrog'ini toping.", 'Теперь проверь себя. Какое из двух «Как выглядит?» больше поможет ИИ?', 'Now check yourself. Which of the two “How it looks?” lines helps the AI more?'),
    card: L3('Savol', 'Вопрос', 'Question'),
    q: L3("Qaysi «Ko'rinishi?» aniqroq?", 'Какое «Как выглядит?» точнее?', 'Which “How it looks?” is clearer?'),
    ask: L3('Aniqroq javobni tanlang', 'Выбери более точный вариант', 'Pick the clearer one'),
    hint1: L3("Qaysi variantda kayfiyat, rang yoki shakl aniq aytilgan-u, qaysi birida shunchaki maqtov turibdi?", 'Где точно названы настроение, цвета или форма?', 'Which one names the mood, colours or shape?'),
    hint2: L3("«Chiroyli», «zo'r», «yaxshi» degan so'zlar maqtovga o'xshaydi, lekin sun'iy intellektga hech narsani aniq aytmaydi.", '«Красиво», «круто», «хорошо» ничего точно не говорят.', '“Pretty”, “cool”, “good” say nothing precise.'),
    items: [
      { a: L3("chiroyli bo'lsin", 'пусть будет красиво', 'make it pretty'), b: L3("qorong'i, neon, yashil", 'тёмный, неон, зелёный', 'dark, neon, green'), right: 'b',
        why: L3("Ikkinchi variantda kayfiyat ham, rang ham aniq yozilgan: qorong'i, neon, yashil.", 'Во втором есть и настроение, и цвет.', 'The second has both a mood and a colour.') },
      { a: L3('minimalist, oq va qora', 'минимализм, белый и чёрный', 'minimal, white and black'), b: L3("zo'r dizayn", 'крутой дизайн', 'a cool design'), right: 'a',
        why: L3("Birinchi variantda uslub ham, ikkita rang ham aytilgan. «Zo'r dizayn» esa hech narsani tushuntirmaydi.", 'Первый точный: стиль и два цвета.', 'The first is precise: a style and two colours.') },
      { a: L3("yaxshi ko'rinsin", 'чтобы хорошо выглядел', 'make it look good'), b: L3("sokin, pushti va oq, yumaloq burchaklar", 'спокойный, розовый и белый, скруглённые углы', 'calm, pink and white, rounded corners'), right: 'b',
        why: L3("Ikkinchi variantda kayfiyat, ranglar, hatto burchaklar ham bor. Endi sun'iy intellekt taxmin qilib o'tirmaydi.", 'Во втором — настроение, цвета и углы.', 'The second has the mood, colours and corners.') }
    ],
    right: L3("Ha, aynan shunisi!", 'Точно!', 'Exactly!'),
    ok: L3("Uchala safar ham aniq variantni tanladingiz. Shunchaki maqtovni aniq tavsifdan darrov ajratar ekansiz!", 'Всё верно! Ты отличаешь «красиво» от точного описания.', 'All correct! You can tell “pretty” from a precise description.')
  },
  s5: {
    eyebrow: L3('Ranglar', 'Цвета', 'Colours'),
    help: [
      L3("Promptda ranglar qaysi tartibda yozilganiga qarang. Keyin saytning tepa qismiga va tugmalariga ko'z yugurtiring.", 'Посмотри на цвета в строке промпта и на верх и кнопку сайта.', 'Look at the colours in the prompt line and at the site’s top and button.'),
      L3("Birinchi yozilgan rang asosiy bo'ladi, sayt asosan shu rangga bo'yaladi. Ikkinchi rang esa tugmalarga o'tadi.", 'Первый цвет — главный, то есть сайт будет в этом цвете. Второй уходит на кнопки.', 'The first colour is the main one, that is, the site is in that colour. The second goes to the buttons.'),
      L3("Futbol jamoasining formasi o'z ranglarida bo'ladi: bitta rang asosiy, ikkinchisi esa raqam va chiziqlarda. Sayt ham o'z ranglarida xuddi shunday kiyinsin.", 'У футбольной команды форма своих цветов. Пусть и сайт будет в своих цветах.', 'A football team’s kit has its own colours. Let the site have its own colours too.')
    ],
    say: L3("Endi ranglar. Futbol klubida faqat «zamonaviy» yozilgan — ranglarni sun'iy intellekt o'zi tanladi.",
             'Теперь цвета. У футбольного клуба написано только «современный» — цвета ИИ выбрал сам.',
             'Now colours. The football club only says “modern”, so the AI picked the colours itself.'),
    what: L3('Futbol klubimiz sayti', 'Сайт нашего футбольного клуба', 'Our football club site'),
    why: L3('bolalar klubga yozilsin', 'чтобы дети записывались в клуб', 'get kids to sign up for the club'),
    who: L3("futbolni yaxshi ko'radigan 10–12 yoshli bolalar", 'дети 10–12 лет, которые любят футбол', 'kids aged 10–12 who love football'),
    inside: L3('rasmlar, jadval, aloqa', 'фото, расписание, контакты', 'photos, schedule, contact'),
    k0: L3('zamonaviy', 'современный', 'modern'),
    k1: L3("zamonaviy, ko'k va oq", 'современный, синий и белый', 'modern, blue and white'),
    k2: L3('zamonaviy, qizil va sariq', 'современный, красный и жёлтый', 'modern, red and yellow'),
    k3: L3('zamonaviy, qora va oltin', 'современный, чёрный и золотой', 'modern, black and gold'),
    says: [
      L3("«Ko'k va oq» — sayt ko'k bo'ldi: birinchi yozilgan rang asosiy.", '«Синий и белый» — сайт стал синим: первый цвет главный.', '“Blue and white”: the site turned blue, because the first colour is the main one.'),
      L3("Qizil va sariq — tepasi qizil, tugmalari sariq.", 'Красный и жёлтый — верх красный, кнопки жёлтые.', 'Red and yellow: a red top and yellow buttons.'),
      L3("Qora va oltin — sayt jiddiy va qimmatbaho ko'rinadi!", 'Чёрный и золотой — сайт выглядит серьёзным и дорогим!', 'Black and gold: the site looks serious and fancy!')
    ],
    done: L3("Birinchi rang asosiy, ikkinchisi tugmalarga ketadi.", 'Первый цвет — главный, второй уходит на кнопки.', 'The first colour is the main one; the second goes to the buttons.'),
    asks: [L3("Qarang: ranglarni sun'iy intellekt tanladi", 'Смотри: цвета выбрал ИИ', 'Watch: the AI picked the colours'), L3("Qarang: ko'k va oq", 'Смотри: синий и белый', 'Watch: blue and white'),
      L3('Qarang: qizil va sariq', 'Смотри: красный и жёлтый', 'Watch: red and yellow'), L3('Qarang: qora va oltin', 'Смотри: чёрный и золотой', 'Watch: black and gold')],
    askDone: L3('Birinchi rang asosiy', 'Первый цвет — главный', 'The first colour is the main one')
  },
  s6: {
    eyebrow: L3('Ranglarni yozing', 'Напиши цвета', 'Write the colours'),
    card: { h: BUY, t: L3("Pitsa do'konining ranglari: qizil va yashil, xuddi Italiya bayrog'idek.", 'Цвета пиццерии: красный и зелёный, как на флаге Италии.', 'The pizza shop’s colours: red and green, like the Italian flag.') },
    say: L3("Pitsa do'koni o'z ranglarini aytibdi. Oldin uslubni, keyin ranglarni yozing — qaysi biri birinchi?",
         'Пиццерия назвала свои цвета. Сначала напиши стиль, потом цвета — какой первым?',
         'The pizza shop named its colours. Write the style first, then the colours: which one goes first?'),
    what: L3("Pitsa do'koni sayti", 'Сайт пиццерии', 'A pizza shop site'),
    why: L3('odamlar pitsa buyurtma qilsin', 'чтобы люди заказывали пиццу', 'get people to order pizza'),
    who: L3("pitsani yaxshi ko'radigan talabalar", 'студенты, которые любят пиццу', 'students who love pizza'),
    inside: L3('menyu, rasmlar, aloqa', 'меню, фото, контакты', 'menu, photos, contact'),
    ph: L3("uslub va ranglar", 'стиль и цвета', 'style and colours'),
    msgs: {
      noColor: L3("Qatorda hali rang yo'q-ku. Buyurtmada qaysi ranglar aytilgan?", 'Цвета не написаны. Какие цвета в заказе?', 'No colours yet. Which colours are in the request?'),
      other: L3("Bu ranglar do'konniki emas. Do'kon qizil va yashil rangni so'ragan edi.", 'Это другие цвета. Пиццерия просила красный и зелёный.', 'Those are other colours. The shop asked for red and green.'),
      first: L3("Ranglar joyida, lekin hozir asosiy rang boshqasi bo'lib qoldi. Qizil asosiy bo'lishi uchun uni birinchi yozing.", 'Цвета есть, но главным пусть будет красный: напиши его первым.', 'The colours are there, but red should be the main one: write it first.')
    },
    hints: [
      L3("Buyurtmani o'qing-chi: unda ikkita rang aytilgan.", 'В заказе названы два цвета.', 'The request names two colours.'),
      L3("Oldin uslubni yozing, keyin qizil va yashilni. Faqat qizil birinchi tursin, chunki u asosiy rang bo'ladi.", 'Напиши стиль, потом красный и зелёный. Красный первым.', 'Write a style, then red and green. Red first.'),
      L3("Ranglarning to'g'ri tartibi pastdagi namunada turibdi. Xuddi shunday yozing-da, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3('zamonaviy, qizil va yashil', 'современный, красный и зелёный', 'modern, red and green'),
    ok: L3("Ajoyib! Sayt qizil, tugmalari esa yashil bo'ldi. Pitsa do'koni o'z ranglarida yarqirab turibdi!", 'Класс! Сайт красный, кнопки зелёные. Фирменные цвета пиццерии!', 'Great! The site is red with green buttons. The shop’s own colours!'),
    ask: L3('Uslub va ranglarni yozing', 'Напиши стиль и цвета', 'Write a style and colours')
  },
  s7: {
    eyebrow: L3('Qaysi uslub mos?', 'Какой стиль подходит?', 'Which style fits?'),
    say: L3("Uslub saytga xuddi kiyimdek yarashishi kerak. Kartochkadagi saytni o'qing: u kim uchun, nima haqida? Shunga qarab, mos uslubni tanlang.", 'Стиль должен подходить сайту: для кого он и о чём. Я называю сайт, а ты выбираешь подходящий стиль.', 'The style should fit the site: who it’s for and what it’s about. I name a site, and you pick the style that fits.'),
    card: L3('Sayt', 'Сайт', 'Site'),
    ask: L3('Mos uslubni tanlang', 'Выбери подходящий стиль', 'Pick the style that fits'),
    hint1: L3("Saytni kim ochadi va bu qanday tadbir ekan? Shunga bir qarang-chi.", 'Смотри, для кого это и что за событие.', 'Look at who it’s for and what kind of event it is.'),
    hint2: L3("Kichkintoylarga quvnoq uslub yoqadi, rasmiy sahifaga jiddiy uslub kerak bo'ladi. O'yinchilar neonni yaxshi ko'radi, buvi va bobolarga esa sokin uslub mos keladi.", 'Малышам — весёлый, официальному — строгий, игрокам — неон, бабушкам и дедушкам — спокойный.', 'Little kids: playful. Official stuff: serious. Gamers: neon. Grandparents: calm.'),
    items: [
      { t: L3('Yetti yoshli bolalar uchun bayram', 'Праздник для семилетних детей', 'A party for seven-year-olds'), opts: ['fun', 'serious', 'neon'], right: 'fun', why: L3("Yetti yoshli bolalar rang-barang va quvnoq narsalarni yaxshi ko'radi, shuning uchun ularga quvnoq va yorqin uslub mos keladi.", 'Малышам подходит весёлый и яркий стиль.', 'A playful, bright style suits little kids.') },
      { t: L3('Maktab olimpiadasining rasmiy sahifasi', 'Официальная страница школьной олимпиады', 'The official school olympiad page'), opts: ['fun', 'retro', 'serious'], right: 'serious', why: L3("Olimpiadaning rasmiy sahifasida o'yinchoqdek bezaklar kulgili ko'rinadi. Unga jiddiy uslub kerak.", 'Официальной странице нужен строгий стиль.', 'An official page needs a serious style.') },
      { t: L3('Kibersport turniri', 'Киберспортивный турнир', 'An esports tournament'), opts: ['calm', 'neon', 'minimal'], right: 'neon', why: L3("Kibersport o'yinchilari qorong'i fon va yonib turgan neon chiroqlarni yaxshi ko'radi.", 'Игрокам нравится тёмный неон.', 'Gamers love a dark neon style.') },
      { t: L3('Buvijonning shirinliklari', 'Бабушкины сладости', 'Grandma’s sweets'), opts: ['neon', 'calm', 'retro'], right: 'calm', why: L3("Buvijonning shirinliklari iliq va uydagidek tuyulishi kerak, bunga sokin uslub mos keladi.", 'Тепло и по-домашнему: спокойный стиль.', 'Warm and homely: a calm style.') },
      { t: L3("Eski o'yinlar muzeyi", 'Музей старых игр', 'A museum of old games'), opts: ['retro', 'serious', 'calm'], right: 'retro', why: L3("Eski o'yinlar katta piksellardan yasalgan edi. Ularning muzeyiga retro uslub juda yarashadi.", 'Старым играм подходит пиксельный ретро-стиль.', 'Old games suit a pixel retro style.') }
    ],
    right: L3("To'ppa-to'g'ri!", 'Точно!', 'Exactly!'),
    ok: L3("Beshala saytga ham o'z uslubini topib berdingiz! Sayt kim uchunligini bilsangiz, uslubni tanlash oson ekan.", 'Класс! Ты подбираешь стиль под каждый сайт.', 'Great! You find the right style for every site.')
  },
  s8: {
    eyebrow: L3('Kartochkalar va shrift', 'Карточки и шрифт', 'Cards and font'),
    help: [
      L3("Kartochkalarning burchaklariga bir qarang-chi: ular yumaloqmi yoki o'tkirmi? Soyalarga va harflarga ham ko'z yugurtiring.", 'Посмотри на углы и тени карточек и на буквы.', 'Look at the cards’ corners and shadows and at the letters.'),
      L3("Burchak, soya va shrift saytning mayda qismlari, lekin ular juda muhim. Aynan ular sayt yumshoq, jiddiy yoki texnik bo'lib ko'rinishini hal qiladi.", 'Углы, тени и шрифт — то есть вид букв — мелкие, но важные детали сайта.', 'Corners, shadows and the font, that is, how the letters look, are small but important details.'),
      L3("Ikkita bir xil ko'ylakni tasavvur qiling, faqat tugmalari va choklari har xil. Ular endi butunlay boshqacha ko'rinadi-ku! Burchak, soya va shrift ham sayt uchun xuddi shunday mayda bezaklar.", 'Одна и та же рубашка с другими пуговицами и швами выглядит совсем иначе.', 'The same shirt with different buttons and stitching looks completely different.')
    ],
    say: L3("Endi mayda narsalar: burchaklar, soyalar va shrift, ya'ni harflarning ko'rinishi.",
             'Теперь мелочи: углы, тени и шрифт — то есть вид букв.',
             'Now the small things: corners, shadows and font, that is, how the letters look.'),
    what: L3('Robot kursi sayti', 'Сайт курса роботов', 'A robot course site'),
    why: L3("o'quvchilar kursga yozilsin", 'чтобы школьники записывались на курс', 'get students to sign up for the course'),
    who: L3("12–14 yoshli o'quvchilar", 'школьники 12–14 лет', 'students aged 12–14'),
    inside: L3('rasmlar, narxlar, aloqa', 'фото, цены, контакты', 'photos, prices, contact'),
    f0: L3('zamonaviy', 'современный', 'modern'),
    f1: L3('zamonaviy, yumaloq burchaklar', 'современный, скруглённые углы', 'modern, rounded corners'),
    f2: L3('zamonaviy, yumaloq burchaklar, katta soyalar', 'современный, скруглённые углы, большие тени', 'modern, rounded corners, big shadows'),
    f3: L3("zamonaviy, to'g'ri burchaklar, soyasiz, kod shrifti", 'современный, острые углы, без теней, моноширинный шрифт', 'modern, square corners, no shadows, monospace font'),
    says: [
      L3("Yumaloq burchaklar — kartochkalar do'stona bo'ldi.", 'Скруглённые углы — карточки стали дружелюбными.', 'Rounded corners: the cards look friendly.'),
      L3("Katta soyalar — kartochkalar havoda turgandek!", 'Большие тени — карточки будто парят!', 'Big shadows: the cards seem to float!'),
      L3("To'g'ri burchak, soyasiz, kod shrifti — robotlarga mos texnik sayt!", 'Прямые углы, без теней, шрифт кода — технический сайт для роботов!', 'Sharp corners, no shadows, a code font: a techy site for robots!')
    ],
    done: L3("Saytning xarakteri shu mayda narsalardan yasaladi.", 'Характер сайта складывается из этих мелочей.', 'A site’s character is made of these small things.'),
    asks: [L3('Qarang: oddiy zamonaviy', 'Смотри: просто современный', 'Watch: plain modern'), L3('Qarang: yumaloq burchaklar', 'Смотри: скруглённые углы', 'Watch: rounded corners'),
      L3('Qarang: katta soyalar', 'Смотри: большие тени', 'Watch: big shadows'), L3('Qarang: kod shrifti', 'Смотри: шрифт как в коде', 'Watch: a code font')],
    askDone: L3('Burchak, soya va shrift ham muhim', 'Углы, тени и шрифт тоже важны', 'Corners, shadows and the font matter too')
  },
  s10: {
    eyebrow: L3('Kibersport uslubi', 'Киберспортивный стиль', 'Esports style'),
    card: { h: BUY, t: L3("O'yinchilar so'raydi: «Qorong'i fon, yashil neon chiroqlar va kompyuter shrifti bo'lsin!»", 'Игроки просят: «Тёмный фон, зелёный неон и компьютерный шрифт!»', 'The players ask: “A dark background, green neon lights and a computer font!”') },
    say: L3("Gul do'koniga o'xshagan kibersport saytini tuzatamiz! O'yinchilar nima xohlashini o'qing va «chiroyli bo'lsin» o'rniga aniq yozing.",
         'Чиним киберспорт, похожий на цветочный магазин! Прочитай, чего хотят игроки, и вместо «красиво» напиши точно.',
         'Let’s fix the esports site that looks like a flower shop! Read what the players want and write it exactly instead of “pretty”.'),
    what: L3('Kibersport turniri sayti', 'Сайт киберспортивного турнира', 'An esports tournament site'),
    why: L3("o'yinchilar ro'yxatdan o'tsin", 'чтобы игроки записывались', 'get players to sign up'),
    who: L3("kompyuter o'yinlarini yaxshi ko'radigan o'smirlar", 'подростки, которые любят компьютерные игры', 'teens who love computer games'),
    inside: L3('jadval, qoidalar, aloqa', 'расписание, правила, контакты', 'schedule, rules, contact'),
    ph: L3("sayt qanday ko'rinsin?", 'каким будет сайт?', 'how should it look?'),
    msgs: {
      neon: L3("Uslub yozilmabdi-ku. O'yinchilar neon yoki qorong'i uslub so'rashgan edi.", 'А стиль? Игроки просили неон или тёмный стиль.', 'What about the style? The players asked for neon or dark.'),
      green: L3("Rang hali yo'q. O'yinchilar neon chiroqlar yashil bo'lsin, deyishgan.", 'Цвет не написан. Игроки просили зелёный неон.', 'No colour yet. The players asked for green neon.')
    },
    hints: [
      L3("O'yinchilar uchta narsa so'rashdi: qanday fon, chiroqlar qaysi rangda va qanday shrift. Ularni buyurtmadan toping.", 'Игроки назвали три вещи: фон, цвет подсветки и шрифт.', 'The players named three things: the background, the light colour and the font.'),
      L3("Ularga qorong'i fon, neon uslub, yashil rang va kod shrifti kerak.", 'Тёмный, неон, зелёный, шрифт как в коде.', 'Dark, neon, green, a code font.'),
      L3("Namuna tayyor: «Chiroyli bo'lsin»ni o'chiring-da, o'rniga pastdagi so'zlarni yozib, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3("qorong'i, neon, yashil, kod shrifti", 'тёмный, неон, зелёный, моноширинный шрифт', 'dark, neon, green, monospace font'),
    ok: L3("Mana bu boshqa gap! Qorong'i fon, yashil neon chiroqlar va kod shrifti. Endi o'yinchilar bu saytni gul do'koni bilan adashtirmaydi!", 'Ого, круто! Тёмный фон, зелёный неон и шрифт как в коде. Теперь это настоящий киберспорт!', 'Wow, great! A dark background, green neon and a code font. Now that’s a real esports site!'),
    ask: L3("Kibersport uslubini yozing", 'Опиши киберспортивный стиль', 'Describe the esports style')
  },
  det: {
    eyebrow: L3('Detektiv', 'Детектив', 'Detective'),
    say: L3("Detektiv o'yini! Rang, burchak va harflarga qarang: qaysi «Ko'rinishi?» bu saytni yasagan?",
         'Игра в детектива! Посмотри на цвета, углы и буквы: какое «Как выглядит?» сделало сайт?',
         'Detective game! Look at the colours, corners and letters: which “Look?” made this site?'),
    ask: L3('Saytga qarab toping', 'Найди по сайту', 'Work it out from the site'),
    qWhich: L3("Qaysi «Ko'rinishi?» shu saytni berdi?", 'Какое «Как выглядит?» дало этот сайт?', 'Which “How it looks?” gave this site?'),
    qMood: L3('Bu qanday uslub?', 'Какой это стиль?', 'What style is this?'),
    hint1: L3("Saytning foniga, ranglariga, burchaklariga va harflariga diqqat bilan qarang-chi.", 'Посмотри на фон, цвета, углы и буквы сайта.', 'Look at the site’s background, colours, corners and letters.'),
    hint2: L3("Fon qorong'i bo'lib, chiziqlar yonib tursa, bu neon uslub bo'ladi. Hammasi oppoq va toza bo'lsa, minimalist uslub. Rang-barang va kulgili sayt esa quvnoq uslubda yasalgan.", 'Тёмный фон и светящиеся линии — неон. Белое и чистое — минимализм. Разноцветное и смешное — весёлый.', 'Dark with glowing lines is neon. White and clean is minimal. Colourful and funny is playful.'),
    items: [
      { type: 'which', look: L3('minimalist, yashil', 'минимализм, зелёный', 'minimal, green'),
        a: L3('quvnoq, yashil', 'весёлый, зелёный', 'playful, green'), b: L3('minimalist, yashil', 'минимализм, зелёный', 'minimal, green'), c: L3('minimalist, qizil', 'минимализм, красный', 'minimal, red'),
        right: 'b', why: L3("Sayt oppoq va toza, ortiqcha bezagi yo'q, rangi esa yashil. Bunday sayt B variantdagi qatordan chiqadi.", 'Сайт белый и чистый, цвет зелёный. Это B.', 'The site is white and clean, and green. That’s B.') },
      { type: 'mood', look: L3("neon, binafsha", 'неон, фиолетовый', 'neon, purple'), opts: ['neon', 'calm', 'serious'], right: 'neon',
        why: L3("Qorong'i fonda chiziqlar yonib turibdi. Bunday dizayn neon uslubda bo'ladi.", 'Тёмный фон и светящиеся линии — это неон.', 'A dark background and glowing lines: that’s neon.') },
      { type: 'which', look: L3("retro, to'q sariq", 'ретро, оранжевый', 'retro, orange'),
        a: L3("retro, to'q sariq", 'ретро, оранжевый', 'retro, orange'), b: L3("jiddiy, to'q sariq", 'строгий, оранжевый', 'serious, orange'), c: L3("retro, ko'k", 'ретро, синий', 'retro, blue'),
        right: 'a', why: L3("Qalin qora chiziqlar va piksel harflar eski o'yinlarni eslatadi, demak, uslubi retro. Rangi to'q sariq, bu esa A variant.", 'Толстые чёрные рамки и пиксельный шрифт — ретро. Цвет оранжевый. Это A.', 'Thick black outlines and a pixel font: retro. The colour is orange. That’s A.') },
      { type: 'mood', look: L3("quvnoq, pushti", 'весёлый, розовый', 'playful, pink'), opts: ['minimal', 'fun', 'retro'], right: 'fun',
        why: L3("Rang-barang gradient va o'yinchoqqa o'xshash kartochkalar quvnoq uslubda bo'ladi.", 'Разноцветный градиент и карточки-игрушки: весёлый стиль.', 'A colourful gradient and toy-like cards: the playful style.') }
    ],
    right: L3("Topdingiz!", 'Точно!', 'Exactly!'),
    ok: L3("Siz dizaynni xuddi kitobdek o'qiyapsiz! Faqat saytga qarab, uning uslubini ham, ranglarini ham topdingiz.", 'Класс! Ты читаешь стиль и цвета сайта по его виду.', 'Great! You can read a site’s style and colours just by looking.')
  },
  s14: {
    eyebrow: L3("O'z saytingiz", 'Твой сайт', 'Your site'),
    say: L3("Endi o'z saytingiz! Beshala qatorni yozing, «Ko'rinishi?»ga kayfiyatga mos uslub va ranglarni tanlang.",
         'Теперь твой сайт! Напиши пять строк, а в «Как выглядит?» — стиль и цвета под настроение.',
         'Now it’s your site! Write all five lines, and in “Look?” pick a style and colours that fit the mood.'),
    phWhat: L3('nima yaratasiz?', 'что создаёшь?', 'what are you making?'),
    phWhy: L3('sayt nima qilishi kerak?', 'что должен сделать сайт?', 'what should the site do?'),
    phWho: L3('sayt kim uchun?', 'для кого сайт?', 'who is the site for?'),
    phIn: L3('saytda qanday bloklar?', 'какие блоки на сайте?', 'which blocks?'),
    phLook: L3("sayt qanday ko'rinsin?", 'каким будет сайт?', 'how should it look?'),
    msgs: {
      noWhat: L3("«Nima?» qatoridan boshlang: qanday sayt yaratmoqchisiz?", 'Напиши строку «Что?»: какой сайт создаёшь?', 'Write the “What?” line: what site are you making?'),
      kind: L3("Bu hali mavzu, xolos. Aniq bir narsani yozing: klub, server, do'kon yoki bayram sayti.", 'Это только тема. Напиши конкретную вещь: сайт клуба, сервера, магазина или праздника.', 'That’s just a topic. Write a specific thing: a club, server, shop or party site.'),
      noWhy: L3("Endi «Nega?» qatori: saytingiz nima qilib berishi kerak?", 'Теперь напиши строку «Зачем?»: что должен сделать сайт?', 'Now write the “Why?” line: what should the site do?'),
      goal: L3("Maqsadni aniqroq yozing: odamlar yozilsinmi, buyurtma qilsinmi yoki kelsinmi?", 'Напиши цель: чтобы записывались, заказывали или приходили?', 'Write the goal: should people sign up, order or come?'),
      noWho: L3("«Kim uchun?» qatori bo'sh qoldi: saytingizni kimlar ochadi?", 'Теперь напиши строку «Для кого?»: кто будет смотреть сайт?', 'Now write the “Who for?” line: who will look at the site?'),
      who: L3("Bu so'zdan sun'iy intellekt saytni kimlar ochishini bilolmadi. Ularning yoshini yoki kim ekanini yozing.", 'ИИ не понял, для кого. Напиши возраст или кто они.', 'The AI couldn’t tell who. Write their age or who they are.'),
      noIn: L3("«Ichida nima?» qatorini ham to'ldiring: saytda qanday bloklar bo'ladi?", 'Теперь напиши строку «Что внутри?»: какие блоки на сайте?', 'Now write the “What’s inside?” line: which blocks?'),
      noLook: L3("Endi bugungi yangi qator, «Ko'rinishi?»: saytingiz qanday ko'rinsin?", 'Теперь напиши строку «Как выглядит?»: каким будет сайт?', 'Now write the “How it looks?” line: how should it look?')
    },
    hints: [
      L3("Beshta savolni eslaymiz: «Nima?», «Nega?», «Kim uchun?», «Ichida nima?» va «Ko'rinishi?». Har biriga bitta qator.", 'Пять вопросов: что, зачем, для кого, что внутри, как выглядит.', 'Five questions: what, why, who for, what’s inside, how it looks.'),
      L3("«Ko'rinishi?» qatoriga bitta uslub va bir-ikkita rang yozsangiz, yetarli.", 'В «Как выглядит?» напиши стиль и один-два цвета.', 'In “How it looks?” write a style and one or two colours.'),
      L3("Namuna sifatida futbol klubining besh qatori pastda turibdi. Siz o'z saytingiz uchun xuddi shunday besh qator yozing-da, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3("Futbol klubimiz sayti · bolalar klubga yozilsin · 11–13 yoshli bolalar · rasmlar, jadval, aloqa · zamonaviy, yashil va oq", 'Сайт нашего футбольного клуба · чтобы ребята записывались · дети 11–13 лет · фото, расписание, контакты · современный, зелёный и белый', 'Our football club site · get kids to sign up · kids aged 11–13 · photos, schedule, contact · modern, green and white'),
    ok: L3("Qoyil! Besh qatorli prompt tayyor, saytingizning rangi ham, kayfiyati ham o'zingiz xohlagandek. Uyda uni haqiqiy sun'iy intellektga yuborib ko'rasiz.", 'Ого, классно! Это твой промпт из пяти строк. Дома отправишь его настоящему ИИ.', 'Wow, great! That’s your five-line prompt. At home you’ll send it to a real AI.'),
    ask: L3("O'z saytingiz uchun beshta qatorni yozing", 'Напиши пять строк для своего сайта', 'Write five lines for your own site')
  },
  fin: {
    eyebrow: L3('Xulosa', 'Вывод', 'Summary'),
    say: [
      { text: L3("Endi bilaman: o'yinchilarga chiroylisi neon, kichkintoylarga — rang-barang bayram. Sun'iy intellekt faqat yozilganini tushunadi!",
             'Теперь я знаю: игрокам красиво — неон, малышам — разноцветный праздник. ИИ понимает только написанное!',
             'Now I know: for players, pretty means neon; for little ones, a colourful party. The AI only understands what’s written!'), k: 'riddle' },
      { text: L3("Mana besh qatorli promptingiz va saytingiz!", 'Вот твой промпт из пяти строк и сайт!', 'Here’s your five-line prompt and your site!'), k: 'own' },
      { text: L3("«Ko'rinishi?» — uslub, ranglar, burchaklar, soyalar va shrift. Birinchi rang — asosiy.", '«Как выглядит?» — стиль, цвета, углы, тени и шрифт. Первый цвет — главный.', '“Look?”: style, colours, corners, shadows and font. The first colour is the main one.'), k: 'look' },
      { text: L3("Uyga: promptni haqiqiy sun'iy intellektga yuboring. Keyingi dars — sayt qanday ishlaydi?",
             'Дома отправь промпт настоящему ИИ. На следующем уроке — как сайт работает?',
             'At home, send the prompt to a real AI. Next lesson: how does the site work?') }
    ],
    roles: { what: L3("aniq narsa: turnir, klub, do'kon", 'конкретная вещь: турнир, клуб, магазин', 'a specific thing: tournament, club, shop'), why: L3('maqsad: sayt nima qilsin', 'цель: что сделает сайт', 'the goal: what the site should do'),
      who: L3("auditoriya: yoshi, kimligi, nimani yaxshi ko'radi", 'аудитория: возраст, кто они, что любят', 'the audience: age, who they are, what they love'),
      in: L3("bloklar: qaysi, qanday tartibda, haqiqiy ma'lumot bilan", 'блоки: какие, в каком порядке, с настоящими данными', 'blocks: which, in what order, with real details'),
      look: L3("uslub, ranglar, burchaklar, soyalar, shrift", 'стиль, цвета, углы, тени, шрифт', 'style, colours, corners, shadows, font') },
    hw: L3("Promptingizni haqiqiy sun'iy intellektga yuboring va saytingizni yarating.", 'Отправь свой промпт настоящему ИИ и сделай свой сайт.', 'Send your prompt to a real AI and make your site.'),
    ask: L3('Promptingiz va saytingizga qarang', 'Посмотри на свой промпт и сайт', 'Look at your prompt and your site')
  },
  qz: {
    eyebrow: L3("Tezkor tekshiruv", 'Быстрая проверка', 'Quick check'),
    say: L3("Tezkor tekshiruv! Qaysi qator aniqroq va qaysi uslub saytga mos?",
             'Быстрая проверка! Какая строка точнее и какой стиль подходит сайту?',
             'Quick check! Which line is more exact, and which style suits the site?')
  }
};

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { help: 1, says: 1, magic: 1, msgs: 1, hint1: 1, hint2: 1, why: 1, items: 1, right: 1 });
Object.assign(NOT_SPOKEN_IN, { items: { a: 1, b: 1, c: 1, look: 1, right: 1, opts: 1, type: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:../ai1/ai1-engine.jsx@*/

/*@FILE:../ai1/ai1-kit.jsx@*/

/*@FILE:../ai1/ai-common.jsx@*/

/*@FILE:ai4-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../css17/c17.css@*/
/*@FILE:../ai1/ai1.css@*/
/*@FILE:ai4.css@*/
`;
