// =============================================================================
// МОДУЛЬ «ИИ» · Урок 7 — «Как улучшить результат ИИ?»
// (облик «промпт в поле ИИ-приложения» поверх рамки CoddyCamp; 12.11.2026). Дети 11–14, проходят сами.
// Один самодостаточный JSX: канон курса (до пометки «УРОК») + урок.
// Сборка: node tools/ai7/build.mjs → lessons/ai/07-uluchshit-rezultat.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 7 · «Как улучшить результат ИИ?» · модуль ai-m1-sayt =====
//
// ЗАМЫСЕЛ (план заказчика: темы урока — анализ результата, второй и третий промпт, «не меняй остальное»). Сайт
// магазина сладостей почти готов: клиенту не хватает цен, и кнопка заказа мелкая. Коди пишет второй промпт «yaxshiroq
// qil», и ИИ пишет сайт заново: другой цвет, другое название, блоки в другом порядке, а цен всё нет. Урок учит
// улучшать результат: сверить сайт с заказом по пунктам, назвать точно, что и как поменять, дописать «qolganini
// o'zgartirma» и идти шагами — второй, третий промпт, после каждого проверка.
// Загадка (без имён): Коди думает, что ИИ сам знает, что плохо, — достаточно «сделай лучше». Разгадка: ИИ не знает,
// что тебе не понравилось; «лучше» он понимает по-своему и переписывает всё.
//
// ДУГА (18 экранов):
//   s1 крючок (первый сайт готов; второй промпт Коди «yaxshiroq qil» → всё другое, цен нет; загадка)
//   анализ: s2 показ (заказ по пунктам ✓/✗) · s3 сам (найди невыполненные пункты) · s4 что точнее (раунды)
//   не меняй остальное: s5 показ (без «qolganini o'zgartirma» → всё поменялось; с ним — только цены) · s6 сам (отзывы) ·
//                s7 какой промпт меняет только нужное (раунды)
//   что и как: s8 показ («yaxshiroq qil» → «tugmani o'zgartir» → «tugmani kattaroq va qizil qil») · s9 сам (заголовок)
//   шагами: s10 показ (второй промпт — телефон, третий — чат) · s11 сам (второй промпт) · s12 сам (третий промпт)
//   думать промптом: g1 «rangini o'zgartir» Коди (ИИ угадал цвет) · det детектив (какой второй промпт дал сайт) ·
//                s13 почини «yaxshiroq qil» Коди (магазин сладостей) · s14 улучши сайт сам
//   итог: q1 верно или нет · fin вывод с разгадкой, цепочка промптов и сайт, домашка.
//
// ОСОБЫЕ ПРАВИЛА УРОКА
//   · ИИ — симулятор (tools/ai1/ai1-kit.jsx, aiSite) и правки поверх него (ai7-fix.jsx: fixOf, fixSite, fixPins):
//     правка меняет только названное; без «qolganini o'zgartirma» ИИ пишет сайт заново (метки «O'zi o'zgartirdi»);
//     «что» без «как» — догадка («Taxmin»); «yaxshiroq qil» — ИИ не знает, что улучшать. Метки «N-prompt» — у того,
//     что изменила правка.
//   · Первый промпт (семь строк) — одна строка «1-prompt» в поле; правки — строки «2-prompt», «3-prompt».
//   · Узбекский — по /uzbekcha; в речи нет цифр и символов (номера только на экране).
//
// СИСТЕМА СЛОВ: natija — результат; tahlil — анализ (ya'ni natijani buyurtma bilan solishtirish); band — пункт;
// ikkinchi prompt — второй промпт; qolganini o'zgartirma — остальное не меняй; aniq tuzatish — точная правка.
//
// ОБРАЩЕНИЕ: UZ — Siz, RU — «ты» без рода, EN — «you».
// =============================================================================
const META = {
  lessonId: 'ai-07-uluchshit-rezultat',
  module: 'ai-m1-sayt',
  lessonTitle: {
    uz: '7-dars. Natijani qanday yaxshilaymiz?',
    ru: 'Урок 7. Как улучшить результат ИИ?',
    en: 'Lesson 7. How to improve the AI’s result?'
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
  next: L3('Yakuniy loyiha', 'Финальный ИИ-проект', 'The final AI project'),
  hintN: L3('Yordam', 'Подсказка', 'Hint')
};
const BUY = L3('Mijoz', 'Клиент', 'Client');
const ORDER = L3('Mijoz buyurtmasi', 'Заказ клиента', 'The client’s order');
const KEEP_T = L3("qolganini o'zgartirma", 'остальное не меняй', 'don’t change anything else');
// Общие строки первого промпта: «Qanday ishlaydi?» и «Qoidalar?» без лишнего (окно, скидка, чат).
const BEH_C = L3("tugma ustiga kelganda rangi o'zgarsin", 'кнопка меняет цвет при наведении', 'the button changes colour on hover');
const NOX = L3("reklama oynasi, chegirma va chat bo'lmasin", 'без рекламного окна, скидок и чата', 'no pop-up window, discount or chat');
const ruleTel = (tel) => fillL(L3("{n}, majburiy: telefon {t}", '{n}, обязательно: телефон {t}', '{n}, must: phone {t}'), { n: NOX, t: tel });
// Свой CSS первого сайта: то, что ученик будет чинить.
const CSS_SMALL_BTN = ['.cta { font-size: 12px; padding: 6px 12px; border-radius: 8px; }'];
const CSS_SMALL_TITLE = ['.title { font-size: 22px; }', '@media (max-width: 600px) { .title { font-size: 18px; } }'];
// Общие ответы проверки второго промпта.
const M7 = {
  empty: L3("Qator hali bo'm-bo'sh. Yozing-chi: nimani va qanday o'zgartiramiz?", 'Напиши промпт: что и как изменить?', 'Write the prompt: what to change and how?'),
  vague: L3("«Yaxshiroq» deganda nimani nazarda tutganingizni sun'iy intellekt bilmaydi. Aniqroq yozing: nimani va qanday o'zgartirish kerak?", 'Что значит «лучше», ИИ не знает. Напиши точно: что и как изменить.', 'The AI doesn’t know what “better” means. Be precise: what to change and how.'),
  none: L3("Bu so'zlardan sun'iy intellekt nimani tuzatishni tushunmadi. Masalan, shunday yozsa bo'ladi: «tugmani kattaroq qil».", 'ИИ не понял, что исправить. Например: сделай кнопку больше.', 'The AI didn’t understand what to fix. For example: make the button bigger.'),
  guess: L3("Nimani o'zgartirish yozilgan-u, qanday qilish yozilmagan. Shuning uchun sun'iy intellekt o'zicha taxmin qildi. U qanday bo'lishi kerak?", 'Что изменить — написано, а как — нет. ИИ угадал сам. Каким это должно стать?', 'You said what to change, but not how. The AI guessed. How should it be?'),
  keep: L3("Qarang, sun'iy intellekt boshqa narsalarga ham tegib ketibdi: rang, sarlavha, tartib o'zgaribdi! Oxiriga «qolganini o'zgartirma» deb qo'shing.", 'Смотри, ИИ поменял и другое: цвет, заголовок, порядок! Допиши в конце «остальное не меняй».', 'Look, the AI changed other things too: the colour, the title, the order! Add “don’t change anything else” at the end.')
};
// Сайты экранов: первый промпт из семи строк (+ свой CSS первого сайта).
const PR = {
  sweets: { what: L3("Shirinliklar do'koni sayti", 'Магазин сладостей', 'Sweets shop'), why: L3('odamlar tort buyurtma qilsin', 'чтобы люди заказывали торты', 'get people to order cakes'),
    who: L3('bayramga tayyorlanayotgan oilalar', 'семьи, которые готовятся к празднику', 'families getting ready for a celebration'), inside: L3('rasmlar, sharhlar, aloqa', 'фото, отзывы, контакты', 'photos, reviews, contact'),
    look: L3("iliq, to'q sariq va oq", 'тёплый, оранжевый и белый', 'warm, orange and white'), beh: BEH_C, rules: ruleTel('+998 99 404 50 60'), css: CSS_SMALL_BTN },
  book: { what: L3('Kitob klubi sayti', 'Книжный клуб', 'Book club'), why: L3("o'quvchilar klubga yozilsin", 'чтобы школьники записывались в клуб', 'get students to sign up for the club'),
    who: L3("kitobni yaxshi ko'radigan 12–14 yoshli o'quvchilar", 'школьники 12–14 лет, которые любят книги', 'students aged 12–14 who love books'), inside: L3('rasmlar, jadval, aloqa', 'фото, расписание, контакты', 'photos, schedule, contact'),
    look: L3('sokin, yashil va oq', 'спокойный, зелёный и белый', 'calm, green and white'), beh: BEH_C, rules: ruleTel('+998 90 515 25 35') },
  art: { what: L3("Rasm to'garagi sayti", 'Кружок рисования', 'Art club'), why: L3("bolalar to'garakka yozilsin", 'чтобы дети записывались в кружок', 'get kids to sign up for the club'),
    who: L3("rasm chizishni yaxshi ko'radigan 8–12 yoshli bolalar", 'дети 8–12 лет, которые любят рисовать', 'kids aged 8–12 who love drawing'), inside: L3('rasmlar, jadval, aloqa', 'фото, расписание, контакты', 'photos, schedule, contact'),
    look: L3('quvnoq, pushti va oq', 'весёлый, розовый и белый', 'playful, pink and white'), beh: BEH_C,
    rules: L3("reklama oynasi, chegirma va chat bo'lmasin, majburiy: telefon raqami", 'без рекламного окна, скидок и чата, обязательно: номер телефона', 'no pop-up window, discount or chat, must: phone number') },
  foot: { what: L3('Futbol klubi sayti', 'Футбольный клуб', 'Football club'), why: L3('bolalar klubga yozilsin', 'чтобы дети записывались в клуб', 'get kids to sign up for the club'),
    who: L3("futbolni yaxshi ko'radigan 9–12 yoshli bolalar", 'дети 9–12 лет, которые любят футбол', 'kids aged 9–12 who love football'), inside: L3('rasmlar, jadval, aloqa', 'фото, расписание, контакты', 'photos, schedule, contact'),
    look: L3('zamonaviy, yashil va oq', 'современный, зелёный и белый', 'modern, green and white'), beh: L3('tugma ustiga kelganda kattalashsin', 'кнопка увеличивается при наведении', 'the button grows on hover'), rules: ruleTel('+998 97 616 17 18') },
  dance: { what: L3("Raqs to'garagi sayti", 'Танцевальный кружок', 'Dance club'), why: L3("bolalar to'garakka yozilsin", 'чтобы дети записывались в кружок', 'get kids to sign up for the club'),
    who: L3("raqsga qiziqadigan 10–14 yoshli bolalar", 'дети 10–14 лет, которые любят танцы', 'kids aged 10–14 who love dancing'), inside: L3('rasmlar, narxlar, aloqa', 'фото, цены, контакты', 'photos, prices, contact'),
    look: L3('quvnoq, binafsha va oq', 'весёлый, фиолетовый и белый', 'playful, purple and white'), beh: BEH_C, rules: ruleTel('+998 94 700 80 90') },
  ice: { what: L3("Muzqaymoq do'koni sayti", 'Магазин мороженого', 'Ice cream shop'), why: L3('odamlar muzqaymoq buyurtma qilsin', 'чтобы люди заказывали мороженое', 'get people to order ice cream'),
    who: L3("shirinlikni yaxshi ko'radigan bolalar va oilalar", 'дети и семьи, которые любят сладкое', 'kids and families who love sweets'), inside: L3('rasmlar, narxlar, aloqa', 'фото, цены, контакты', 'photos, prices, contact'),
    look: L3('sokin, pushti va oq', 'спокойный, розовый и белый', 'calm, pink and white'), beh: BEH_C, rules: ruleTel('+998 91 818 28 38'), css: CSS_SMALL_BTN },
  bike: { what: L3("Velosiped do'koni sayti", 'Магазин велосипедов', 'Bike shop'), why: L3('odamlar velosiped buyurtma qilsin', 'чтобы люди заказывали велосипеды', 'get people to order bikes'),
    who: L3("dam olish kunlari sayr qiladigan yoshlar", 'молодёжь, которая катается по выходным', 'young people who ride at weekends'), inside: L3('rasmlar, narxlar, aloqa', 'фото, цены, контакты', 'photos, prices, contact'),
    look: L3("zamonaviy, ko'k va oq", 'современный, синий и белый', 'modern, blue and white'), beh: BEH_C, rules: ruleTel('+998 93 707 70 07'), css: CSS_SMALL_TITLE },
  ball: { what: L3('Basketbol klubi sayti', 'Баскетбольный клуб', 'Basketball club'), why: L3('bolalar klubga yozilsin', 'чтобы дети записывались в клуб', 'get kids to sign up for the club'),
    who: L3("basketbolni yaxshi ko'radigan 11–14 yoshli bolalar", 'дети 11–14 лет, которые любят баскетбол', 'kids aged 11–14 who love basketball'), inside: L3('rasmlar, jadval, aloqa', 'фото, расписание, контакты', 'photos, schedule, contact'),
    look: L3("zamonaviy, to'q sariq va oq", 'современный, оранжевый и белый', 'modern, orange and white'), beh: BEH_C,
    rules: L3("reklama oynasi va chegirma bo'lmasin, majburiy: telefon raqami", 'без рекламного окна и скидок, обязательно: номер телефона', 'no pop-up window or discount, must: phone number') },
  pizza: { what: L3('Pitsa kafesi sayti', 'Пиццерия', 'Pizza cafe'), why: L3('odamlar pitsa buyurtma qilsin', 'чтобы люди заказывали пиццу', 'get people to order pizza'),
    who: L3("pitsani yaxshi ko'radigan o'smirlar va oilalar", 'подростки и семьи, которые любят пиццу', 'teens and families who love pizza'), inside: L3('menyu, sharhlar, aloqa', 'меню, отзывы, контакты', 'menu, reviews, contact'),
    look: L3('iliq, qizil va oq', 'тёплый, красный и белый', 'warm, red and white'), beh: BEH_C, rules: ruleTel('+998 95 123 40 50'), css: CSS_SMALL_BTN },
  gym: { what: L3('Sport klubi sayti', 'Спортивный клуб', 'Sports club'), why: L3('odamlar klubga yozilsin', 'чтобы люди записывались в клуб', 'get people to sign up for the club'),
    who: L3("sport bilan shug'ullanadigan kattalar", 'взрослые, которые занимаются спортом', 'adults who do sports'), inside: L3('jadval, narxlar, aloqa', 'расписание, цены, контакты', 'schedule, prices, contact'),
    look: L3("jiddiy, ko'k va oq", 'строгий, синий и белый', 'serious, blue and white'), beh: BEH_C, rules: ruleTel('+998 99 600 60 60') },
  game: { what: L3('Roblox klubimiz sayti', 'Наш Roblox-клуб', 'Our Roblox club'), why: L3("o'yinchilar klubga yozilsin", 'чтобы игроки записывались в клуб', 'get players to sign up for the club'),
    who: L3("12–14 yoshli o'quvchilar", 'школьники 12–14 лет', 'students aged 12–14'), inside: L3('rasmlar, qoidalar, aloqa', 'фото, правила, контакты', 'photos, rules, contact'),
    look: L3("qorong'i, neon, binafsha", 'тёмный, неон, фиолетовый', 'dark, neon, purple'), beh: L3('tugma ustiga kelganda kattalashsin', 'кнопка увеличивается при наведении', 'the button grows on hover'),
    rules: L3("majburiy: telefon +998 90 123 00 11, chegirma va chat bo'lmasin", 'обязательно: телефон +998 90 123 00 11, без скидок и чата', 'must: phone +998 90 123 00 11, no discount or chat'), css: CSS_SMALL_TITLE }
};

// ─────────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, says, magic, done, ok, msgs, hints, help, why, hint1, hint2 …; печатаются: eyebrow, ask, card,
// пункты заказа, строки промптов.
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  s1: {
    eyebrow: L3('Natijani yaxshilash', 'Улучшаем результат', 'Improving the result'),
    card: { h: BUY, t: L3("«Sayt yoqdi! Faqat narxlar yo'q, buyurtma tugmasi ham juda kichkina.»", '«Сайт понравился! Только цен нет, и кнопка заказа совсем маленькая».', '“We like the site! Only there are no prices, and the order button is tiny.”') },
    bad: L3('yaxshiroq qil', 'сделай лучше', 'make it better'),
    say: L3("Salom! Shirinliklar do'koni sayti tayyor, faqat narxlar yo'q. Mening hiylam: «yaxshiroq qil» — va tamom! «Yuborish»ni bosing.",
           'Привет! Сайт кондитерской готов, только цен нет. Моя хитрость: «сделай лучше» — и всё! Нажми «Отправить».',
           'Hi! The sweet shop site is ready, only the prices are missing. My trick: “make it better”, and done! Tap “Send”.'),
    magic: L3("Voy, sayt boshqacha bo'lib qoldi: rang, sarlavha, tartib... Narxlar esa hali ham yo'q!",
           'Ой, сайт стал другим: цвет, заголовок, порядок... А цен всё ещё нет!',
           'Whoa, the site changed: colour, title, order... And there are still no prices!'),
    done: L3("Baribir «yaxshiroq qil» desam, nima yomonligini o'zi tushunishi kerak-ku! Siz-chi?",
           'Всё равно: скажу «сделай лучше» — он сам должен понять, что плохо! А ты как думаешь?',
           'Still, if I say “make it better”, it should figure out what’s wrong itself! What do you think?'),
    seen: { h: BUY, t: L3("«Hammasi o'zgarib ketdi! Rangimiz qani? Avvalgisi yoqqan edi. Narxlar esa hali ham yo'q!»", '«Всё стало другим! Где наш цвет? Прежний нам нравился. А цен так и нет!»', '“Everything is different! Where’s our colour? We liked the old one. And there are still no prices!”') },
    ask: L3('«Yuborish»ni bosing', 'Нажми «Отправить»', 'Tap “Send”'),
    askDone: L3("«Yaxshiroq qil» ishlamadi", '«Сделай лучше» не сработало', '“Make it better” didn’t work')
  },
  s2: {
    eyebrow: L3('Natijani tekshirish', 'Проверяем результат', 'Checking the result'),
    help: [
      L3("Buyurtma bilan saytga navbatma-navbat qarang-chi: buyurtmadagi har bir band saytda bormi?", 'Посмотри на пункты заказа и на сайт: каждый пункт есть на сайте?', 'Look at the order’s points and at the site: is each point on the site?'),
      L3("Bunday tekshiruvni tahlil deyishadi: natijani buyurtma bilan band-band solishtirib chiqasiz. Shunda nimani tuzatish kerakligi o'zi ko'rinib qoladi.", 'Анализ — это сравнить результат с заказом по пунктам. Тогда ясно, что именно исправлять.', 'Analysis means comparing the result with the order point by point. Then it’s clear exactly what to fix.'),
      L3("Do'kondan qaytganingizda ham shunday qilasiz-ku: ro'yxatga qarab xaltani tekshirasiz. Non bor, sut esa yo'q, demak, sutga yana borasiz. Tahlil ham xuddi shunday, faqat ro'yxatning o'rnida buyurtma turadi.", 'Вернулся из магазина — сверяешь покупки со списком: хлеб есть, молока нет. За молоком идёшь снова.', 'Back from the shop, you check the bags against the list: bread is there, milk isn’t. So you go back for milk.')
    ],
    say: L3("Birinchi qadam — natijani tekshirish. Kitob klubining sayti chiroyli, lekin buyurtmaga mosmi?",
             'Первый шаг — проверить результат. Сайт книжного клуба красивый, но совпадает ли с заказом?',
             'Step one: check the result. The book club site is pretty, but does it match the order?'),
    items: [
      { t: L3('Klub nomi', 'Название клуба', 'The club’s name'), ok: true, sel: '.title' },
      { t: L3('Uchrashuvlar jadvali', 'Расписание встреч', 'The meeting schedule'), ok: true, sel: '.bh1' },
      { t: L3("Asosiy rang ko'k", 'Основной цвет — синий', 'The main colour is blue'), ok: false, sel: '.badge' },
      { t: L3('Narxlar', 'Цены', 'Prices'), ok: false, sel: null }
    ],
    says: [
      L3("Buyurtmani band-band solishtiramiz: nom bor, jadval bor...", 'Сверяем заказ по пунктам: название есть, расписание есть...', 'We compare the order point by point: name’s there, schedule’s there...'),
      L3("Rang esa boshqa, narxlar yo'q — ikkita kamchilik.", 'А цвет другой и цен нет — два недочёта.', 'But the colour is different and there are no prices: two gaps.')
    ],
    done: L3("Endi «yoqmadi» demaymiz — nimani tuzatishni aniq bilamiz.", 'Теперь не говорим «не понравилось» — точно знаем, что исправить.', 'Now we don’t say “I don’t like it”: we know exactly what to fix.'),
    asks: [L3('Qarang: buyurtma va sayt', 'Смотри: заказ и сайт', 'Watch: the order and the site'), L3('Qarang: nomi', 'Смотри: название', 'Watch: the name'), L3('Qarang: jadval', 'Смотри: расписание', 'Watch: the schedule'),
      L3('Qarang: rang', 'Смотри: цвет', 'Watch: the colour'), L3('Qarang: narxlar', 'Смотри: цены', 'Watch: the prices')],
    askDone: L3('Natija buyurtma bilan solishtirildi', 'Результат сверен с заказом', 'The result is checked against the order')
  },
  s3: {
    eyebrow: L3('Natijani tekshirish', 'Проверяем результат', 'Checking the result'),
    say: L3("Endi tekshiruvchi — siz. Rasm to'garagi buyurtmasini sayt bilan solishtiring: nima yetishmayapti?",
         'Теперь проверяешь ты. Сравни заказ кружка рисования с сайтом: чего не хватает?',
         'Now you’re the checker. Compare the art club order with the site: what’s missing?'),
    items: [
      { t: L3('Bolalar rasmlari galereyasi', 'Галерея детских рисунков', 'A gallery of kids’ drawings'), ok: true,
        why: L3("Galereyaga bir qarang-chi: bolalarning rasmlari o'z joyida turibdi. Bu band bajarilgan-ku.", 'Рисунки на сайте есть: галерея на месте. Этот пункт выполнен.', 'The pictures are on the site: the gallery is there. This point is done.') },
      { t: L3('Narxlar', 'Цены', 'Prices'), ok: false,
        why: L3("Narxlar-chi? Saytni oxirigacha aylantirib ko'ring: narxlar bloki hech qayerda yo'q.", 'Блока цен на сайте нет. Посмотри сайт до конца.', 'There’s no prices block on the site. Look through to the end.') },
      { t: L3('Telefon: +998 90 222 33 44', 'Телефон: +998 90 222 33 44', 'Phone: +998 90 222 33 44'), ok: false,
        why: L3("Telefon raqamiga diqqat qiling: saytdagisi buyurtmadagidan boshqacha. Raqamlarni bittalab solishtirib ko'ring.", 'Номер на сайте не тот, что в заказе. Сравни цифры.', 'The number on the site isn’t the one in the order. Compare the digits.') },
      { t: L3("Ro'yxatdan o'tish tugmasi", 'Кнопка «Записаться»', 'A “Sign up” button'), ok: true,
        why: L3("Ro'yxatdan o'tish tugmasi bor-ku, banner o'rtasida turibdi. Bu band bajarilgan.", 'Кнопка «Записаться» есть: в середине баннера. Этот пункт выполнен.', 'The “Sign up” button is there: in the middle of the banner. This point is done.') }
    ],
    msgs: {
      none: L3("Hali hech qaysi band tanlanmabdi. Saytda nima yetishmasa, o'sha bandni belgilang. Keyin «Tekshirish»ni bosing.", 'Нажми пункты, которых нет на сайте, потом «Проверить».', 'Tap the points the site hasn’t done, then “Check”.'),
      more: L3("Yana bitta band bajarilmay qolgan.", 'Ещё один пункт не выполнен.', 'One more point isn’t done.')
    },
    hints: [
      L3("Bandlarni bittalab o'qing-da, har birini saytdan qidirib ko'ring.", 'Ищи каждый пункт на сайте.', 'Look for each point on the site.'),
      L3("Narxlarga va telefon raqamiga yaxshilab qarang-chi.", 'Присмотрись к ценам и к номеру телефона.', 'Look closely at the prices and the phone number.'),
      L3("«Narxlar» bilan «Telefon» bandlarini tanlang-da, «Tekshirish»ni bosing.", 'Нажми пункты «Цены» и «Телефон».', 'Tap the “Prices” and “Phone” points.')
    ],
    ok: L3("Ko'zingiz o'tkir ekan! Narxlar yo'q, telefon raqami ham boshqa. Endi nimani tuzatishni aniq bilamiz!", 'Огонь! Цен нет, а телефон не тот. Теперь точно знаем, что исправлять!', 'Awesome! No prices, and the phone is wrong. Now we know exactly what to fix!'),
    ask: L3('Bajarilmagan bandlarni bosing', 'Нажми невыполненные пункты', 'Tap the points not done')
  },
  s4: {
    eyebrow: L3('Qaysi biri aniqroq?', 'Что точнее?', 'Which is clearer?'),
    say: L3("Muammoni topdingiz, endi uni aniq aytish ham kerak. Chunki «yoqmadi» desangiz, nimani tuzatish kerakligini hech kim bilmaydi. Har safar ikkita gap chiqadi: qaysi biri muammoni aniqroq aytadi?", 'Проблему тоже надо назвать точно. Какая из двух фраз называет её точнее?', 'A problem has to be named precisely too. Which of the two sentences names it more precisely?'),
    card: L3('Savol', 'Вопрос', 'Question'),
    q: L3('Qaysi kuzatuv aniqroq?', 'Какое наблюдение точнее?', 'Which observation is clearer?'),
    ask: L3('Aniqroq javobni tanlang', 'Выбери более точный вариант', 'Pick the clearer one'),
    hint1: L3("Qaysi gapda aniq bir narsaning nomi bor: blokmi, raqammi yoki rangmi?", 'Где названа конкретная вещь: блок, номер или цвет?', 'Which one names a real thing: a block, a number or a colour?'),
    hint2: L3("«Yoqmadi», «noto'g'ri», «chiroyli emas» kabi so'zlar nimani tuzatish kerakligini aytmaydi.", '«Не нравится», «неправильно», «некрасиво» не говорят, что исправлять.', '“Don’t like it”, “wrong” and “not pretty” don’t say what to fix.'),
    items: [
      { a: L3('Sayt yoqmadi.', 'Сайт не понравился.', 'I don’t like the site.'), b: L3("Narxlar bloki yo'q.", 'Нет блока цен.', 'There’s no prices block.'), right: 'b',
        why: L3("Ikkinchi gapda muammo aniq aytilgan: narxlar yo'q. «Yoqmadi» degan gapdan esa nimani tuzatishni bilib bo'lmaydi.", 'Во втором есть точная проблема — нет цен. Из «не понравился» не понять, что исправлять.', 'The second names the exact problem: no prices. “I don’t like it” doesn’t say what to fix.') },
      { a: L3('Telefon raqami mijozniki emas.', 'Номер телефона не клиента.', 'The phone number isn’t the client’s.'), b: L3("Nimadir noto'g'ri.", 'Что-то не так.', 'Something’s wrong.'), right: 'a',
        why: L3("Birinchi gap aniqroq, chunki unda qaysi narsa joyida emasligi aytilgan: telefon raqami. «Nimadir noto'g'ri» desangiz, nima ekanini hech kim bilmaydi.", 'Первое точное: говорит, что именно не так.', 'The first is precise: it says exactly what’s wrong.') },
      { a: L3('Rangi chiroyli emas.', 'Цвет некрасивый.', 'The colour isn’t pretty.'), b: L3("Sayt yashil, mijoz esa ko'k so'ragan.", 'Сайт зелёный, а клиент просил синий.', 'The site is green, but the client asked for blue.'), right: 'b',
        why: L3("Ikkinchi gap nimani va qanday tuzatishni ham aytadi: yashil rangni ko'kka almashtirish kerak.", 'Второе говорит, что и как исправить: зелёный на синий.', 'The second says what to fix and how: green to blue.') }
    ],
    right: L3("To'ppa-to'g'ri!", 'Точно!', 'Exactly!'),
    ok: L3("Hammasini topdingiz! Endi muammoni «yoqmadi» demasdan, aniq nomlaysiz.", 'Всё верно! Ты называешь проблему точно.', 'All correct! You name the problem precisely.')
  },
  s5: {
    eyebrow: L3("Qolganini o'zgartirma", 'Остальное не меняй', 'Don’t change the rest'),
    card: { h: BUY, t: L3("«Narxlarni qo'shing. Qolgani zo'r, hech narsani o'zgartirmang!»", '«Добавьте цены. Остальное отлично, ничего не меняйте!»', '“Add the prices. The rest is great, don’t change anything!”') },
    help: [
      L3("Ikkinchi promptni o'qing, keyin saytning rangi, sarlavhasi va bloklariga bir qarang-chi: nimalar o'zgardi?", 'Посмотри на второй промпт и на цвет, заголовок и блоки сайта.', 'Look at the second prompt and at the site’s colour, title and blocks.'),
      L3("Sun'iy intellekt har bir yangi promptdan keyin saytni boshqatdan yozib yuborishi mumkin. «Qolganini o'zgartirma» degan so'zlar unga «Faqat aytilganini o'zgartir, boshqasiga tegma», deb aytadi.", 'ИИ может на каждый новый промпт писать сайт заново. «Остальное не меняй» — значит, меняй только сказанное, другого не трогай.', 'The AI may rewrite the site on every new prompt. “Don’t change anything else” means change only what was asked, leave the rest alone.'),
      L3("Sartaroshga borganingizda «Faqat uchini qisqartiring», deysiz-ku. Aytmasangiz, u butun soch turmagingizni o'zgartirib yuborishi mumkin. Promptdagi «qolganini o'zgartirma» ham xuddi shu ishni qiladi.", 'Парикмахеру говоришь: «только подровняйте кончики». Не скажешь — может поменять всю стрижку.', 'You tell a hairdresser “just trim the ends”. If you don’t, they might change the whole haircut.')
    ],
    say: L3("Ikkinchi qadam — ikkinchi prompt. Futbol klubi faqat narxlarni so'radi, qolgani yoqqan.",
             'Второй шаг — второй промпт. Футбольный клуб попросил только цены, остальное понравилось.',
             'Step two: the second prompt. The football club only asked for prices; they liked the rest.'),
    f1: L3("narxlar blokini qo'sh", 'добавь блок цен', 'add a prices block'),
    f2: L3("narxlar blokini qo'sh, qolganini o'zgartirma", 'добавь блок цен, остальное не меняй', 'add a prices block, don’t change anything else'),
    says: [
      L3("«Narxlarni qo'sh» — narxlar chiqdi, lekin rang va tartib ham o'zgardi!", '«Добавь цены» — цены появились, но поменялись и цвет, и порядок!', '“Add prices”: prices appeared, but the colour and order changed too!'),
      L3("«Qolganini o'zgartirma» qo'shdik — faqat narxlar qo'shildi.", 'Дописали «остальное не меняй» — добавились только цены.', 'We added “don’t change the rest”, and only the prices were added.')
    ],
    done: L3("Oldin nimani o'zgartirishni yozamiz, oxirida — «qolganini o'zgartirma».", 'Сначала пишем, что поменять, в конце — «остальное не меняй».', 'First write what to change, and at the end, “don’t change the rest”.'),
    asks: [L3('Qarang: birinchi natija', 'Смотри: первый результат', 'Watch: the first result'), L3("Qarang: hammasi o'zgardi", 'Смотри: поменялось всё', 'Watch: everything changed'), L3('Qarang: faqat narxlar', 'Смотри: только цены', 'Watch: only the prices')],
    askDone: L3("«Qolganini o'zgartirma» yoqqanini saqlaydi", '«Остальное не меняй» сохраняет хорошее', '“Don’t change anything else” keeps the good parts')
  },
  s6: {
    eyebrow: L3("Qolganini o'zgartirma", 'Остальное не меняй', 'Don’t change the rest'),
    card: { h: BUY, t: L3("«Sharhlar blokini qo'shing. Qolgani menga juda yoqdi, hech narsani o'zgartirmang!»", '«Добавьте блок отзывов. Остальное нам очень нравится, ничего не меняйте!»', '“Add a reviews block. We really like the rest, don’t change anything!”') },
    say: L3("Raqs to'garagi sharhlar blokini so'rayapti. Ikkinchi promptni yozing: nima qo'shilsin va qolgani o'zgarmasin.",
         'Танцевальный кружок просит блок отзывов. Напиши второй промпт: что добавить, а остальное не трогать.',
         'The dance club wants a reviews block. Write the second prompt: what to add, and keep the rest the same.'),
    ph: L3("nimani o'zgartiramiz?", 'что изменить?', 'what to change?'),
    msgs: { add: L3("Sharhlar qo'shilmay qoldi-ku. Mijoz aynan sharhlar blokini so'ragan edi.", 'Отзывы не добавились. Клиент просил блок отзывов.', 'The reviews weren’t added. The client asked for a reviews block.') },
    hints: [
      L3("Mijozning xabarini qayta o'qing: unda ikki narsa bor. Biri nimani qo'shish, ikkinchisi qolganiga tegmaslik.", 'Клиент сказал две вещи: что добавить и что остальное не трогать.', 'The client said two things: what to add, and to leave the rest alone.'),
      L3("Oldin «sharhlar blokini qo'sh» deb yozing, keyin vergul qo'yib, «qolganini o'zgartirma» deng.", 'Добавь блок отзывов, потом запятая и «остальное не меняй».', 'Add a reviews block, then a comma and “don’t change anything else”.'),
      L3("Promptning tagida namuna paydo bo'ldi. Shu qatorni o'zingiz yozib chiqing-da, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3("sharhlar blokini qo'sh, qolganini o'zgartirma", 'добавь блок отзывов, остальное не меняй', 'add a reviews block, don’t change anything else'),
    ok: L3("Ajoyib! Sharhlar qo'shildi, qolgani esa qanday bo'lsa, shundayligicha turibdi. Raqs to'garagi xursand!", 'Класс! Отзывы добавились, остальное как было. Клиент доволен!', 'Great! The reviews were added, and the rest is as before. The client is happy!'),
    ask: L3('Ikkinchi promptni yozing', 'Напиши второй промпт', 'Write the second prompt')
  },
  s7: {
    eyebrow: L3('Qaysi biri yaxshiroq?', 'Какой лучше?', 'Which is better?'),
    say: L3("Qani, bu qoidani qanchalik yaxshi tushunganingizni bir sinab ko'raylik. Har safar ikkita prompt chiqadi: qaysi biri faqat kerakli narsani o'zgartiradi?", 'Теперь проверим. Какой из двух промптов меняет только нужное?', 'Now let’s check. Which of the two prompts changes only what’s needed?'),
    card: L3('Savol', 'Вопрос', 'Question'),
    q: L3("Qaysi biri faqat kerakli narsani o'zgartiradi?", 'Какой меняет только нужное?', 'Which one changes only what’s needed?'),
    ask: L3('Tanlang', 'Выбери', 'Choose'),
    hint1: L3("Qaysi promptda «qolganini o'zgartirma» degan so'zlar bor?", 'Где есть «остальное не меняй»?', 'Which one has “don’t change anything else”?'),
    hint2: L3("«Qaytadan yarat» deb yozsangiz yoki o'sha so'zlarni unutsangiz, sun'iy intellekt boshqa narsalarni ham o'zgartirib yuboradi.", 'После «сделай заново» или без этих слов ИИ меняет и другое.', 'After “redo it” or without those words, the AI changes other things too.'),
    items: [
      { a: L3("Telegram tugmasini qo'sh", 'добавь кнопку Telegram', 'add a Telegram button'), b: L3("Telegram tugmasini qo'sh, qolganini o'zgartirma", 'добавь кнопку Telegram, остальное не меняй', 'add a Telegram button, don’t change anything else'), right: 'b',
        why: L3("Ikkinchi prompt qolganini saqlab qoladi. Birinchisidan keyin esa sun'iy intellekt saytni boshqatdan yozib yuborishi mumkin.", 'Второй сохраняет остальное. После первого ИИ может написать сайт заново.', 'The second keeps the rest. After the first, the AI may rewrite the site.') },
      { a: L3("chatni olib tashla, qolganini o'zgartirma", 'убери чат, остальное не меняй', 'remove the chat, don’t change anything else'), b: L3('hammasini qaytadan yarat', 'сделай всё заново', 'redo everything from scratch'), right: 'a',
        why: L3("«Hammasini qaytadan yarat» deyilsa, butun sayt o'zgaradi. Birinchi prompt esa faqat chatni olib tashlaydi.", '«Сделай заново» меняет всё. Первый убирает только чат.', '“Redo everything” changes it all. The first only removes the chat.') },
      { a: L3("sarlavhani kattaroq qil, boshqa hech narsani o'zgartirma", 'сделай заголовок больше, больше ничего не меняй', 'make the title bigger, don’t change anything else'), b: L3('sarlavhani kattaroq qil', 'сделай заголовок больше', 'make the title bigger'), right: 'a',
        why: L3("Birinchi promptda «boshqa hech narsani o'zgartirma» degan so'zlar bor, shuning uchun faqat sarlavha o'zgaradi.", 'В первом есть «больше ничего не меняй». Тогда изменится только заголовок.', 'The first says “don’t change anything else”. Then only the title changes.') }
    ],
    right: L3("Xuddi shunday!", 'Точно!', 'Exactly!'),
    ok: L3("Qoyil! Yoqqan narsalarni asrab qoladigan promptni darrov taniyapsiz.", 'Класс! Ты выбираешь промпт, который бережёт хорошее.', 'Great! You pick the prompt that keeps the good parts.')
  },
  s8: {
    eyebrow: L3('Nima va qanday', 'Что и как', 'What and how'),
    card: { h: BUY, t: L3("«Buyurtma tugmasi ko'rinmayapti! Uni kattaroq va qizil qiling.»", '«Кнопку заказа не видно! Сделайте её больше и красной».', '“You can’t see the order button! Make it bigger and red.”') },
    help: [
      L3("Ikkinchi promptni o'qib, saytdagi tugmaga qarang: u qanday o'zgardi?", 'Посмотри на второй промпт и на кнопку сайта.', 'Look at the second prompt and at the site’s button.'),
      L3("Agar tuzatishda «nima» ham, «qanday» ham yozilgan bo'lsa, uni aniq tuzatish deyishadi. Bittasi tushib qolsa, yetishmaganini sun'iy intellekt o'zicha taxmin qiladi.", 'Точная правка — это сказать, что и как изменить. Не хватает одного — ИИ угадывает сам.', 'A precise fix says what to change and how. If one is missing, the AI guesses.'),
      L3("Yana o'sha sartaroshni eslaylik: unga «Sochimni o'zgartiring» desangiz, nima chiqishini oldindan bilmaysiz. «Ikki santimetr qisqartiring» desangiz, hammasi tushunarli bo'ladi. Promptda ham «nima» bilan «qanday» birga kelsa, natija aniq chiqadi.", 'Скажешь парикмахеру «измените мне причёску» — не знаешь, что получится. Скажешь «короче на два сантиметра» — ясно.', 'Tell a hairdresser “change my hair” and you don’t know what you’ll get. Say “two centimetres shorter”, and it’s clear.')
    ],
    say: L3("Uchinchi qadam — nima va qanday. Muzqaymoq do'konida tugma juda kichkina.",
             'Третий шаг — что и как. У магазина мороженого кнопка слишком маленькая.',
             'Step three: what and how. The ice cream shop’s button is way too small.'),
    f1: L3("yaxshiroq qil, qolganini o'zgartirma", 'сделай лучше, остальное не меняй', 'make it better, don’t change anything else'),
    f2: L3("tugmani o'zgartir, qolganini o'zgartirma", 'измени кнопку, остальное не меняй', 'change the button, don’t change anything else'),
    f3: L3("tugmani kattaroq va qizil qil, qolganini o'zgartirma", 'сделай кнопку больше и красной, остальное не меняй', 'make the button bigger and red, don’t change anything else'),
    says: [
      L3("Faqat «tugmani o'zgartir» — sun'iy intellekt taxmin qildi, tugma baribir kichkina.", 'Только «поменяй кнопку» — ИИ угадывал, кнопка всё равно маленькая.', 'Just “change the button”: the AI guessed, and the button is still small.'),
      L3("«Kattaroq va qizil qil» — endi aniq!", '«Сделай больше и красной» — теперь точно!', '“Make it bigger and red”: now it’s exact!'),
      L3("Ikkinchi promptdan keyin yana tekshiramiz — yana bitta kamchilik topildi.", 'После второго промпта снова проверяем — нашёлся ещё один недочёт.', 'After the second prompt we check again, and there’s one more gap.'),
      L3("Uchinchi prompt — endi hammasi joyida.", 'Третий промпт — теперь всё на месте.', 'A third prompt, and now everything’s in place.')
    ],
    done: L3("Tekshiramiz, aniq tuzatamiz, yana tekshiramiz.", 'Проверяем, точно исправляем, снова проверяем.', 'Check, fix it exactly, check again.'),
    asks: [L3('Qarang: tugma kichkina', 'Смотри: кнопка маленькая', 'Watch: the button is tiny'), L3('Qarang: «yaxshiroq qil»', 'Смотри: «сделай лучше»', 'Watch: “make it better”'),
      L3("Qarang: «tugmani o'zgartir»", 'Смотри: «измени кнопку»', 'Watch: “change the button”'), L3('Qarang: aniq tuzatish', 'Смотри: точная правка', 'Watch: a precise fix')],
    askDone: L3('Nima va qanday: aniq tuzatish', 'Что и как — точная правка', 'What and how: a precise fix')
  },
  s10: {
    eyebrow: L3('Ikkinchi va uchinchi prompt', 'Второй и третий промпт', 'The second and third prompt'),
    card: { h: BUY, t: L3("«Telefonimiz +998 93 100 20 30. Chat kerak emas, javob berishga vaqtimiz yo'q.»", '«Наш телефон +998 93 100 20 30. Чат не нужен, нам некогда отвечать».', '“Our phone is +998 93 100 20 30. We don’t need a chat, we have no time to answer.”') },
    help: [
      L3("Prompt qatorlarini bittalab ko'zdan kechiring: birinchi, ikkinchi, keyin uchinchi.", 'Посмотри на строки промптов: первый, второй, третий.', 'Look at the prompt lines: first, second, third.'),
      L3("Ikkinchi va uchinchi prompt natijani ko'rib bo'lgandan keyin yoziladi, ular qisqa tuzatishlar bo'ladi. Har biridan keyin saytni yana bir bor tekshiramiz.", 'Второй и третий промпт — короткие правки, которые пишут, посмотрев на результат. После каждой сайт проверяют снова.', 'The second and third prompts are short fixes you write after looking at the result. After each one, you check the site again.'),
      L3("Uy vazifasini ham shunday tekshirasiz-ku: kamchilikni topasiz, tuzatasiz, keyin yana bir o'qib chiqasiz. Ikkinchi va uchinchi prompt ham saytni xuddi shunday, qadam-baqadam to'g'rilaydi.", 'Так же проверяешь домашку: находишь ошибку, исправляешь, перечитываешь снова.', 'It’s like checking homework: you find a mistake, fix it, and read it through again.')
    ],
    say: L3("To'rtinchi qadam eng qizig'i: ikkinchi va uchinchi prompt. Basketbol klubining saytida ikkita muammo bor. Telefon raqamini sun'iy intellekt to'qib chiqaribdi, ustiga-ustak keraksiz chat ham qo'yibdi. Ularni birma-bir tuzatamiz.",
      'Четвёртая часть — второй и третий промпт. На сайте баскетбольного клуба две проблемы: номер выдуман, и есть ненужный чат. Исправляем шаг за шагом.',
      'The fourth part: the second and third prompt. The basketball club site has two problems: a made-up number and an unwanted chat. Let’s fix them step by step.'),
    f2: L3("telefon raqamini +998 93 100 20 30 qil, qolganini o'zgartirma", 'поставь номер +998 93 100 20 30, остальное не меняй', 'set the phone number to +998 93 100 20 30, don’t change anything else'),
    f3: L3("chatni olib tashla, qolganini o'zgartirma", 'убери чат, остальное не меняй', 'remove the chat, don’t change anything else'),
    says: [
      L3("Ikkinchi promptda telefon raqamini to'g'irlaymiz va qolganiga tegmaymiz. Mana, banner ostida endi to'g'ri raqam turibdi. Natijani yana tekshiramiz-u, chat hali ham o'z joyida-ku!",
        'Второй промпт: исправляем номер, остальное не меняем. Смотри, под баннером правильный номер. Снова проверяем результат: чат всё ещё на месте!',
        'The second prompt: we fix the phone number and change nothing else. Look, the right number is under the banner. We check the result again: the chat is still there!'),
      L3("Shuning uchun uchinchi prompt yozamiz: «chatni olib tashla, qolganini o'zgartirma». Chat g'oyib bo'ldi, raqam esa joyida qoldi. Endi hammasi buyurtmadagidek!",
        'Третий промпт: убери чат, остальное не меняй. Чат пропал, номер на месте. Теперь всё как в заказе!',
        'The third prompt: remove the chat, don’t change anything else. The chat is gone, the number stays. Now everything matches the order!')
    ],
    done: L3("Shunday qilib, ish tartibi bunday: natijani tekshiramiz, aniq tuzatamiz va yana tekshiramiz. Kerak bo'lsa, ikkinchidan keyin uchinchi, hatto to'rtinchi prompt ham yozamiz.", 'Значит, порядок такой: проверяем результат, точно исправляем и снова проверяем. Второй, третий, а если нужно — и четвёртый промпт.', 'So the order is: check the result, fix precisely, and check again. A second, a third, and a fourth prompt if needed.'),
    asks: [L3('Qarang: ikkita muammo', 'Смотри: две проблемы', 'Watch: two problems'), L3('Qarang: ikkinchi prompt', 'Смотри: второй промпт', 'Watch: the second prompt'), L3('Qarang: uchinchi prompt', 'Смотри: третий промпт', 'Watch: the third prompt')],
    askDone: L3('Tekshiring, tuzating, yana tekshiring', 'Проверь, исправь, проверь снова', 'Check, fix, check again')
  },
  det: {
    eyebrow: L3('Detektiv', 'Детектив', 'Detective'),
    say: L3("Detektiv o'yini! Saytga va belgilarga qarang: qaysi ikkinchi prompt yuborilgan?",
         'Игра в детектива! Посмотри на сайт и метки: какой второй промпт отправили?',
         'Detective game! Look at the site and the labels: which second prompt was sent?'),
    ask: L3('Saytga qarab toping', 'Найди по сайту', 'Work it out from the site'),
    qWhich: L3('Qaysi ikkinchi prompt shu saytni berdi?', 'Какой второй промпт дал этот сайт?', 'Which second prompt gave this site?'),
    before: L3('Oldin: yashil sayt, bloklar: Rasmlar, Jadval, Aloqa', 'Было: зелёный сайт, блоки: Фото, Расписание, Контакты', 'Before: a green site, blocks: Photos, Schedule, Contact'),
    hint1: L3("Saytdagi belgilarga qarang: «2-prompt» deyilganmi yoki «O'zi o'zgartirdi»?", 'Посмотри на метки: «Промпт 2» или «Сам поменял».', 'Look at the labels: “Prompt 2” or “Changed by itself”.'),
    hint2: L3("Agar sun'iy intellekt o'zicha o'zgartirgan bo'lsa, «qolganini o'zgartirma» yozilmagan. Narxlar umuman bo'lmasa, prompt noaniq yozilgan.", 'Если ИИ поменял сам — «остальное не меняй» не написали. Если цен нет — промпт неточный.', 'If the AI changed things itself, “don’t change anything else” wasn’t written. If there are no prices, the prompt was vague.'),
    items: [
      { fix: C_FOOT_F1(), a: C_FOOT_F2(), b: C_FOOT_F1(), c: L3('yaxshiroq qil', 'сделай лучше', 'make it better'), right: 'b',
        why: L3("Narxlar bor, lekin rang bilan sarlavha ham o'zgarib ketgan: «qolganini o'zgartirma» yozilmagan ekan.", 'Цены есть, но поменялись и цвет, и заголовок: «остальное не меняй» не написали.', 'The prices are there, but the colour and title changed too: “don’t change anything else” wasn’t written.') },
      { fix: C_FOOT_F2(), a: C_FOOT_F2(), b: L3('yaxshiroq qil', 'сделай лучше', 'make it better'), c: C_FOOT_F1(), right: 'a',
        why: L3("Faqat narxlar qo'shilgan, qolgani esa avvalgidek turibdi.", 'Добавились только цены, остальное как было.', 'Only the prices were added, the rest is as before.') },
      { fix: L3('yaxshiroq qil', 'сделай лучше', 'make it better'), a: C_FOOT_F1(), b: C_FOOT_F2(), c: L3('yaxshiroq qil', 'сделай лучше', 'make it better'), right: 'c',
        why: L3("Hamma narsa o'zgarib ketgan-u, narxlar yo'q: bunisi «yaxshiroq qil» promptining ishi.", 'Поменялось всё, а цен нет: это «сделай лучше».', 'Everything changed, and there are no prices: that’s “make it better”.') }
    ],
    right: L3("Topdingiz!", 'Точно!', 'Exactly!'),
    ok: L3("Haqiqiy izquvar ekansiz! Saytga bir qarab, qaysi prompt yozilganini aytib beryapsiz.", 'Класс! По сайту ты находишь, какой промпт написали.', 'Great! You can tell from a site which prompt was written.')
  },
  s13: {
    eyebrow: L3('Kodining xatosi', 'Ошибка Коди', 'Kodi’s mistake'),
    card: { h: BUY, t: L3("«Narxlarni qo'shing va buyurtma tugmasini kattaroq qiling. Qolgani bizga yoqqan edi, o'zgartirmang!»", '«Добавьте цены и сделайте кнопку заказа больше. Остальное нам нравилось, не меняйте!»', '“Add the prices and make the order button bigger. We liked the rest, don’t change it!”') },
    say: L3("Shirinliklar do'koni hali ham narx kutyapti! «Yaxshiroq qil» o'rniga aniq ikkinchi prompt yozing.",
         'Кондитерская всё ещё ждёт цены! Вместо «сделай лучше» напиши точный второй промпт.',
         'The sweet shop is still waiting for prices! Instead of “make it better”, write an exact second prompt.'),
    ph: L3('nima va qanday?', 'что и как?', 'what and how?'),
    msgs: {
      vague: L3("«Yaxshiroq qil» hali ham turibdi-ku. Uning o'rniga mijoz so'ragan ikkita narsani aniq yozing.", '«Сделай лучше» ещё на месте. Вместо него точно напиши две вещи, которые просил клиент.', '“Make it better” is still there. Instead, write precisely the two things the client asked for.'),
      prices: L3("Narxlar hali ham ko'rinmayapti, mijoz esa ularni birinchi bo'lib so'ragan edi.", 'Цен всё ещё нет. Клиент просил цены.', 'There are still no prices. The client asked for them.'),
      big: L3("Tugma o'zgarmabdi, haliyam mitti. Uni kattaroq qilish ham kerak edi.", 'Кнопка всё ещё маленькая. Клиент просил больше.', 'The button is still tiny. The client asked for it bigger.')
    },
    hints: [
      L3("Mijoz birinchi bo'lib narxlarni so'ragan.", 'Клиент первым делом просил цены.', 'The client asked for prices first.'),
      L3("«Narxlar blokini qo'sh» deb yozing, oxiriga «qolganini o'zgartirma»ni qo'shing.", 'Напиши «добавь блок цен» и в конце — «остальное не меняй».', 'Write “add a prices block” and add “don’t change the rest” at the end.'),
      L3("Namunani yozing-da, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3("narxlar blokini qo'sh, qolganini o'zgartirma", 'добавь блок цен, остальное не меняй', 'add a prices block, don’t change anything else'),
    ok: L3("Narxlar chiqdi, qolgani joyida! Endi natijani yana tekshiramiz.", 'Цены появились, остальное на месте! Теперь снова проверим результат.', 'The prices are there and the rest is untouched! Now let’s check the result again.'),
    ask: L3("«Yaxshiroq qil»ni tuzating", 'Исправь «сделай лучше»', 'Fix “make it better”'),
    mid: L3("Narxlar chiqdi! Endi yana tekshiring: tugmaga qarang. Uchinchi promptni yozing.",
         'Цены появились! Теперь снова проверь: посмотри на кнопку. Напиши третий промпт.',
         'The prices are there! Now check again: look at the button. Write a third prompt.'),
    // Шаг 2 (11.12.2026): после второго промпта — снова проверка, третий промпт про кнопку.
    step2: {
      eyebrow: L3('Uchinchi prompt', 'Третий промпт', 'Third prompt'),
      hints: [
        L3("Tugmaga qarang: u hali ham mitti.", 'Посмотри на кнопку: она всё ещё крошечная.', 'Look at the button: it’s still tiny.'),
        L3("«Tugmani kattaroq qil» deb yozing, oxiriga «qolganini o'zgartirma»ni qo'shing.", 'Напиши «сделай кнопку больше» и в конце — «остальное не меняй».', 'Write “make the button bigger” and add “don’t change the rest” at the end.'),
        L3("Namunani yozing-da, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
      ],
      sample: L3("tugmani kattaroq qil, qolganini o'zgartirma", 'сделай кнопку больше, остальное не меняй', 'make the button bigger, don’t change anything else'),
      ok: L3("Ana endi boshqa gap! Narxlar bor, tugma katta, qolgani joy-joyida. Mijoz nihoyat xursand!", 'Вот теперь другое дело! Цены есть, кнопка большая, остальное на месте. Клиент наконец доволен!', 'Now that’s more like it! Prices, a big button, and the rest untouched. The client is finally happy!'),
      ask: L3('Uchinchi promptni yozing', 'Напиши третий промпт', 'Write the third prompt')
    }
  },
  s14: {
    eyebrow: L3("O'zingiz yaxshilang", 'Улучши сам', 'Improve it yourself'),
    card: { h: L3('Sizning tanlovingiz', 'Твой выбор', 'Your choice'), t: L3("Saytga qarang. Sizga nima yoqmadi? Bitta-ikkita narsani tanlab, aniq tuzating.", 'Посмотри на сайт. Что тебе не нравится? Выбери одну-две вещи и исправь их точно.', 'Look at the site. What don’t you like? Pick one or two things and fix them precisely.') },
    say: L3("Endi siz! Roblox klubi saytiga qarang: nimasi yoqmadi? Nimani va qanday o'zgartirishni yozing.",
         'Теперь ты! Посмотри на сайт Roblox-клуба: что не нравится? Напиши, что и как поменять.',
         'Your turn! Look at the Roblox club site: what don’t you like? Write what to change and how.'),
    ph: L3('nima va qanday?', 'что и как?', 'what and how?'),
    hints: [
      L3("Saytdan bitta narsani tanlab oling: rangmi, tugmami, sarlavhami, blokmi yoki reklama oynasimi.", 'Выбери на сайте одну вещь: цвет, кнопку, заголовок, блок или рекламное окно.', 'Pick one thing on the site: the colour, the button, the title, a block or the pop-up window.'),
      L3("Oldin «nima» va «qanday» yozilsin, eng oxirida esa «qolganini o'zgartirma» tursin.", 'Напиши что и как, в конце — «остальное не меняй».', 'Write what and how, and at the end “don’t change anything else”.'),
      L3("Bitta misolni pastga qo'ydim, unda ikkita tuzatish bor. Shunga o'xshatib o'zingiznikini yozing-da, «Yuborish»ni bosing.", 'Напиши как в образце и нажми «Отправить».', 'Write it like the example and tap Send.')
    ],
    sample: L3("reklama oynasini olib tashla, sarlavhani kattaroq qil, qolganini o'zgartirma", 'убери рекламное окно, сделай заголовок больше, остальное не меняй', 'remove the pop-up window, make the title bigger, don’t change anything else'),
    ok: L3("Zo'r chiqdi! Bu sizning o'zingiz yozgan aniq ikkinchi promptingiz. Uyda haqiqiy sun'iy intellekt bilan ham xuddi shunday qilasiz.", 'Ого, классно! Это твой точный второй промпт. Дома сделаешь так же с настоящим ИИ.', 'Wow, great! That’s your own precise second prompt. At home you’ll do the same with a real AI.'),
    ask: L3("Saytni o'zingiz yaxshilang", 'Улучши сайт сам', 'Improve the site yourself')
  },
  fin: {
    eyebrow: L3('Xulosa', 'Вывод', 'Summary'),
    say: [
      { text: L3("Hiylam ishlamadi: «yaxshiroq qil» desam, u nima yomonligini bilmaydi. Nimani va qanday — biz aytamiz!",
             'Моя хитрость не сработала: на «сделай лучше» он не знает, что плохо. Что и как — говорим мы!',
             'My trick didn’t work: with “make it better”, it doesn’t know what’s wrong. We say what and how!'), k: 'riddle' },
      { text: L3("Mana ikkinchi promptingiz va yangi sayt!", 'Вот твой второй промпт и новый сайт!', 'Here’s your second prompt and the new site!'), k: 'own' },
      { text: L3("Ish tartibi: tekshiramiz, aniq tuzatamiz, «qolganini o'zgartirma», yana tekshiramiz.", 'Порядок работы: проверяем, точно исправляем, «остальное не меняй», снова проверяем.', 'The routine: check, fix exactly, “don’t change the rest”, check again.'), k: 'loop' },
      { text: L3("Uyga: haqiqiy sun'iy intellektga ikkinchi prompt yozing. Keyingi dars — yakuniy loyiha!",
             'Дома напиши настоящему ИИ второй промпт. На следующем уроке — финальный проект!',
             'At home, write a second prompt to a real AI. Next lesson: the final project!') }
    ],
    roles: {
      look: L3('tahlil: buyurtma bilan band-band solishtirish', 'анализ: сверить с заказом по пунктам', 'analysis: compare with the order point by point'),
      fix: L3("aniq tuzatish: nimani va qanday", 'точная правка: что и как', 'a precise fix: what and how'),
      keep: L3("qolganini o'zgartirma: yoqqani saqlanadi", 'остальное не меняй: хорошее остаётся', 'don’t change anything else: the good parts stay'),
      loop: L3('yana tekshirish: ikkinchi, uchinchi prompt', 'проверить снова: второй, третий промпт', 'check again: a second, a third prompt')
    },
    roleH: { look: L3('Tekshiring', 'Проверь', 'Check'), fix: L3('Nima va qanday', 'Что и как', 'What and how'), keep: L3('Qolgani', 'Остальное', 'The rest'), loop: L3('Yana', 'Снова', 'Again') },
    hw: L3("Haqiqiy sun'iy intellektda saytingizni yarating, natijani tekshiring va ikkinchi prompt yozing.", 'Сделай свой сайт с настоящим ИИ, проверь результат и напиши второй промпт.', 'Make your site with a real AI, check the result and write a second prompt.'),
    ask: L3('Promptlaringiz va saytga qarang', 'Посмотри на свои промпты и сайт', 'Look at your prompts and the site')
  },
  qz: {
    eyebrow: L3("Tezkor tekshiruv", 'Быстрая проверка', 'Quick check'),
    say: L3("Tezkor tekshiruv! Qaysi gap aniqroq va qaysi prompt faqat keraklisini o'zgartiradi?",
             'Быстрая проверка! Какая фраза точнее и какой промпт меняет только нужное?',
             'Quick check! Which sentence is more exact, and which prompt changes only what’s needed?')
  }
};
// Детектив: два вторых промпта футбольного клуба (как в показе s5).
function C_FOOT_F1() { return L3("narxlar blokini qo'sh", 'добавь блок цен', 'add a prices block'); }
function C_FOOT_F2() { return L3("narxlar blokini qo'sh, qolganini o'zgartirma", 'добавь блок цен, остальное не меняй', 'add a prices block, don’t change anything else'); }

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { help: 1, says: 1, magic: 1, msgs: 1, hint1: 1, hint2: 1, why: 1, items: 1, right: 1 });
Object.assign(NOT_SPOKEN_IN, { items: { a: 1, b: 1, c: 1, fix: 1, right: 1, ok: 1, sel: 1, opts: 1, type: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:../ai1/ai1-engine.jsx@*/

/*@FILE:../ai1/ai1-kit.jsx@*/

/*@FILE:../ai1/ai-common.jsx@*/

/*@FILE:ai7-fix.jsx@*/

/*@FILE:ai7-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../css17/c17.css@*/
/*@FILE:../ai1/ai1.css@*/
/*@FILE:../ai4/ai4.css@*/
/*@FILE:../ai5/ai5.css@*/
/*@FILE:ai7.css@*/
`;
