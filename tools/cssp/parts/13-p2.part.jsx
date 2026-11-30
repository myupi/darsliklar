// Практика 13 «Музыкальный сайт Коди», ЧАСТЬ 2: hover вместе с transform и cursor (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 2 урока 13: transform внутри правила с :hover (scale, rotate, translate), cursor: pointer, поломки (пробел перед
// :hover, translate без запятой), своя кнопка. Все четыре задания прежние (Т2–Т5 целой практики, теперь т1–т4): они и есть
// «вместе» и cursor. Хук — второе «обновление» с настоящим вопросом: гость принял обложки за картинки; хватит ли одного
// знака «на меня можно нажать» (ответ — в выводе, там уже три знака в кнопке ученика). Откуда готовые правила: в части 1 —
// старый черновик, здесь — запасная копия оформления в отдельном файле (в ней и сломанное правило т3). Вывод Fin — новый текст.

// Четыре страницы части 2: альбомы, любимое, очередь и своя кнопка (прежние вкладки 2–5).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'palette', c: '#7C5CFA', name: P13.albums, file: 'albomlar.html' },
  { ico: 'heart', c: '#E44D8A', name: P13.fav, file: 'yoqtirgan.html' },
  { ico: 'rocket', c: '#0FA38E', name: P13.next, file: 'navbat.html' },
  { ico: 'star', c: '#F59E0B', name: P13.mine, file: 'my.html' }
);
// Хук открыт на первой вкладке части 2 — «Альбомы»: под мышкой обложка растёт.
PR.hook = {
  page: p13Albums,
  css: ['  .albom {', '    background-color: khaki;', '  }', '  .albom:hover {', '    transform: scale(1.5);', '  }']
};

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · прежнее Т2: вписать свойство и значение в пустое hover-правило — обложка растёт в полтора раза (рамка на строке).
  (pk) => cpTask(1, {
    kind: 'write-declaration', code0: '.albom:hover {\n  \n}', answer: '.albom:hover {\n  transform: scale(1.5);\n}',
    page: p13Albums, given: ['.albom { background-color: khaki; }'],
    goal: (D) => {
      const v = p13Decl(D, '.albom:hover', 'transform');
      if (!v) return C.t1.no;
      const m = p13Mx(D, v);
      if (p13Is(m, { s: 1.5 })) return null;
      if (!m || Math.abs(m.deg) > 0.5 || Math.abs(m.x) > 0.5 || Math.abs(m.y) > 0.5) return C.t1.notScale;
      return C.t1.amount;
    },
    sample: ['.rasm:hover {', '  transform: scale(1.2);', '}'],
    drill: { code0: '.albom:hover {\n  \n}', answer: '.albom:hover {\n  transform: scale(2);\n}',
      goal: (D) => (p13Is(p13Mx(D, p13Decl(D, '.albom:hover', 'transform')), { s: 2 }) ? null : C.t1.drillNo) }
  }),
  // Т2 · прежнее Т3: правило целиком — под мышкой сердечко поворачивается на 10deg.
  (pk) => cpTask(2, {
    kind: 'write-rule', code0: '', answer: '.yurak:hover {\n  transform: rotate(10deg);\n}',
    page: p13Fav, given: ['.yurak { background-color: pink; padding: 10px; }'],
    htmlAid: (pick) => ['<button class="yurak">' + pick(P13.like) + '</button>'],
    goal: (D) => {
      const v = p13Decl(D, '.yurak:hover', 'transform');
      if (!v) {
        if (p13Space(D)) return C.t2.space;
        return p13Decl(D, '.yurak', 'transform') ? C.t2.always : C.t2.no;
      }
      const m = p13Mx(D, v);
      if (p13Is(m, { deg: 10 })) return null;
      if (!m || Math.abs(m.sx - 1) > 0.01 || Math.abs(m.x) > 0.5 || Math.abs(m.y) > 0.5) return C.t2.notRotate;
      return Math.abs(m.deg + 10) < 0.5 ? C.t2.other : C.t2.amount;
    },
    sample: ['.havola:hover {', '  transform: rotate(20deg);', '}'],
    drill: { code0: '', answer: '.tugma:hover {\n  transform: rotate(5deg);\n}', page: p13Player, given: ['.tugma { background-color: lavender; padding: 10px; }'],
      htmlAid: (pick) => ['<button class="tugma">' + pick(P13.listen) + '</button>'],
      goal: (D) => (p13Is(p13Mx(D, p13Decl(D, '.tugma:hover', 'transform')), { deg: 5 }) ? null : C.t2.drillNo) }
  }),
  // Т3 · прежнее Т4: найти и починить две поломки урока — пробел перед :hover и translate без запятой.
  (pk) => cpTask(3, {
    kind: 'fix', code0: '.tugma :hover {\n  transform: translate(20px 0px);\n}', answer: '.tugma:hover {\n  transform: translate(20px, 0px);\n}',
    page: p13Next, given: ['.tugma { background-color: lightblue; padding: 10px; }'],
    goal: (D) => {
      const v = p13Decl(D, '.tugma:hover', 'transform');
      if (!v) return p13Space(D) ? C.t3.space : C.t3.no;
      return p13Is(p13Mx(D, v), { x: 20 }) ? null : C.t3.no;
    },
    sample: ['.havola:hover {', '  transform: translate(0px, 10px);', '}'],
    drill: { single: true, code0: '.tugma:hover { transform: scale(1.2px); }', answer: '.tugma:hover { transform: scale(1.2); }',
      goal: (D) => (p13Is(p13Mx(D, p13Decl(D, '.tugma:hover', 'transform')), { s: 1.2 }) ? null : C.t3.drillNo) }
  }),
  // Т4 · прежнее Т5: своя кнопка — цвет под мышкой (не как обычно), transform под мышкой, cursor: pointer.
  (pk, store) => cpTask(4, {
    kind: 'own-page', big: true, code0: '', answer: '.tugma {\n  cursor: pointer;\n}\n.tugma:hover {\n  background-color: orange;\n  transform: scale(1.2);\n}',
    page: p13Mine, given: ['.tugma { background-color: lavender; padding: 10px; }'],
    list: [
      { t: L3(":hover — fon rangi", ':hover — цвет фона', ':hover — background'),
        ok: (D) => { const v = p13Decl(D, '.tugma:hover', 'background-color'); return !!v && !D.same(v, p13Decl(D, '.tugma', 'background-color')); } },
      { t: L3(":hover — transform", ':hover — transform', ':hover — transform'), ok: (D) => !!p13Mx(D, p13Decl(D, '.tugma:hover', 'transform')) },
      { t: L3("cursor: pointer", 'cursor: pointer', 'cursor: pointer'), ok: (D) => D.cs('.tugma', 'cursor') === 'pointer' || p13Decl(D, '.tugma:hover', 'cursor') === 'pointer' }
    ],
    goal: (D) => {
      const bg = p13Decl(D, '.tugma:hover', 'background-color');
      if (!bg) return p13Space(D) ? P13_SPACE : C.t4.needBg;
      if (D.same(bg, p13Decl(D, '.tugma', 'background-color'))) return C.t4.sameBg;
      if (!p13Mx(D, p13Decl(D, '.tugma:hover', 'transform'))) return C.t4.needTf;
      if (D.cs('.tugma', 'cursor') !== 'pointer' && p13Decl(D, '.tugma:hover', 'cursor') !== 'pointer') return C.t4.needCur;
      return null;
    },
    sample: ['.tugma {', '  cursor: pointer;', '}', '.tugma:hover {', '  background-color: tomato;', '  transform: rotate(-5deg);', '}'],
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
// Задания прежние (Т2–Т5 целой практики, она не меняется), тексты частей написаны заново под четыре страницы.
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining musiqa sayti", 'Музыкальный сайт Коди', 'Kodi’s music site'),
    say: L3("Bir mehmon musiqa saytimga yozibdi: albom muqovalarini oddiy rasm deb o'ylab, bosmay o'tib ketibdi. Shundan keyin men muqovalarni sichqoncha ustida kattalashadigan qildim: mana, sinab ko'ring. Sizningcha, shu yetadimi yoki mehmonga bosish mumkinligini ko'rsatadigan yana bir belgi kerakmi? Javobingizni eslab turing, oxirida solishtirib ko'ramiz. Yangi sahifalarni ulash uchun saytni yangilayman: «Yangilash»ni bosing-chi.",
      'Один гость написал на мой музыкальный сайт: обложки альбомов он принял за обычные картинки и прошёл мимо. После этого я сделал так, чтобы обложки увеличивались под мышкой: наведи и проверь. Как думаешь, этого хватит или гостю нужен ещё один знак, что на обложку можно нажать? Запомни свой ответ, в конце сравним. Чтобы подключить новые страницы, я обновлю сайт: нажми «Обновить».',
      'A visitor wrote to my music site: he took the album covers for plain pictures and walked past them. After that I made the covers grow under the mouse: point at them and see. Do you think that’s enough, or does a visitor need one more sign that a cover can be pressed? Keep your answer in mind, and at the end we’ll compare. To add the new pages I’ll update the site: tap “Refresh”.'),
    broke: L3("Mana sizga yangilanish! Muqovalar jim bo'lib qoldi: sichqonchani olib borsangiz ham, qimir etmaydi. Kod butunlay o'chibdi, varaqlar so'nib qolibdi.",
      'Вот это обновление! Обложки замерли: наводишь мышку, а они не двигаются. Код стёрт целиком, вкладки погасли.',
      'Some update! The covers froze: you point the mouse and they don’t move. The code is wiped out entirely, and the tabs went dark.'),
    done: L3("Yaxshiyamki, bezakning zaxira nusxasi alohida faylda turgan ekan: uni qaytarib qo'ydim. Jonlantiruvchi qoidalar zaxiraga deyarli tushmagan, ularni siz yozasiz. Navbatda muqovalar, yurak, zaxiradagi buzuq qoida va oxirida o'z tugmangiz turibdi. Mehmon tugmaning bosilishini sezadimi, shuni o'sha yerda ko'ramiz.",
      'К счастью, запасная копия оформления лежала в отдельном файле: я вернул её на место. Правил, которые оживляют, в запасе почти нет, их напишешь ты. В очереди обложки, сердечко, сломанное правило из запаса, а в конце твоя кнопка. Заметит ли гость, что её можно нажать, посмотрим там же.',
      'Luckily a backup copy of the styling was in a separate file: I put it back. The rules that make things lively almost didn’t make it into the backup, and you’ll write them. Up next are the covers, the heart, a broken rule from the backup and, at the end, your own button. Whether a visitor notices it can be pressed, we’ll see right there.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Muqova, yurak, buzuq qoida va o'z tugmangiz", 'Обложка, сердечко, сломанное правило и своя кнопка', 'Cover, heart, broken rule and your own button')
  },
  t1: {
    eyebrow: L3("Albomlar", 'Альбомы', 'Albums'),
    say: L3("Albomlardan boshlaymiz, chunki mehmon aynan muqovalarni rasm deb o'ylagan edi. Zaxira fayldan muqovalarning rangi qaytdi, hover qoidasi bo'sh qolgan. Muqova sichqoncha kelganda bir yarim barobar kattalashsin: qoida ichiga xususiyat bilan qiymatni yozing.",
      'Начнём с альбомов, ведь именно обложки гость принял за картинки. Цвет обложек вернулся из запасного файла, а правило с hover пустое. Пусть под мышкой обложка увеличивается в полтора раза: впиши в правило свойство и значение.',
      'Let’s start with the albums, because the visitor took exactly the covers for pictures. The covers’ color came back from the backup file, and the hover rule is empty. Let a cover grow one and a half times under the mouse: write a property and a value in the rule.'),
    ask: L3("Sichqoncha ustida muqova 1.5 barobar kattalashsin", 'Пусть обложка под мышкой увеличивается в 1.5 раза', 'Make a cover grow 1.5 times on hover'),
    ok: L3("Ana, muqova kattalashdi! Qo'shnilari joyida qoldi, muqova ularning ustiga chiqib oldi.",
      'Вот, обложка увеличилась! Соседи остались на месте, а она наползла на них.',
      'There, the cover grew! Its neighbors stayed in place, and it crept over them.'),
    hints: [
      L3("Muqova sichqoncha kelgandagina kattalashishi kerak. Darsda elementni kattalashtirish, burish va surish uchun qaysi xususiyat bor edi?",
        'Под мышкой обложка должна увеличиться. Какое свойство на уроке увеличивало, поворачивало и сдвигало элемент?',
        'The cover should grow under the mouse. Which property in the lesson scaled, turned and moved an element?'),
      L3("Bu transform xususiyati. Kattalashtirishni uning ichidagi scale qiladi, qavs ichiga faqat son yozasiz, birlik kerak emas.",
        'Это transform. Увеличивает scale внутри него, а в скобках пишут только число, без единицы.',
        'It’s transform. scale inside it makes things bigger, and the brackets hold just a number, with no unit.'),
      L3("Bir yarimni CSS kodida qanday yozamiz: vergul bilanmi yoki nuqta bilan? Aniqlab, ramkaga xususiyat bilan qiymatni yozing-da, «Tekshirish»ni bosing.",
        'Как в CSS записать полтора: через запятую или через точку? Определись, впиши в рамку свойство со значением и нажми «Проверить».',
        'How do we write one and a half in CSS: with a comma or with a dot? Decide, write the property and value in the box and tap Check.')
    ],
    no: L3("Hover qoidasida kattalashtirish hali yo'q. Muqova kattalashishi uchun unga transform ichida scale kerak.",
      'В правиле с hover пока нет увеличения. Чтобы обложка увеличивалась, нужен scale внутри transform.',
      'The hover rule doesn’t scale anything yet. For the cover to grow it needs scale inside transform.'),
    amount: L3("Muqova kattalashyapti, lekin bir yarim barobar emas. scale qavslari ichiga bir, nuqta, besh deb yozing.",
      'Обложка увеличивается, но не в полтора раза. Впиши в scale один, точка, пять.',
      'The cover grows, but not one and a half times. Write one, dot, five in scale.'),
    notScale: L3("Muqova burildi yoki surildi, lekin u kattalashishi kerak edi. Kattalashtirishni scale qiladi.",
      'Обложка повернулась или сдвинулась, а должна увеличиться: увеличивает scale.',
      'The cover turned or moved, but it should grow: scale makes things bigger.'),
    drill: L3("endi sichqoncha ustida muqova ikki barobar kattalashsin", 'теперь пусть под мышкой обложка увеличивается вдвое', 'now make a cover grow twice as big on hover'),
    drillNo: L3("Ikki barobar uchun scale ichiga ikki sonining o'zi yetadi: nuqta ham, birlik ham kerak emas.",
      'Для «вдвое» в scale достаточно одного числа два: ни точка, ни единица не нужны.',
      'For twice as big, the number two alone is enough in scale: no dot and no unit.')
  },
  t2: {
    eyebrow: L3("Yoqtirganlar", 'Любимое', 'Favourites'),
    say: L3("Muqovalar jonlandi, endi yurakning navbati. U jim turibdi, shuning uchun mehmon uni bosib ham ko'rmayapti. Yurak sichqoncha kelganda o'n gradusga burilib, quvonib qo'ysin. Yurakning rangi zaxiradan keldi, burish qoidasi esa yo'q: uni boshidan oxirigacha o'zingiz yozasiz. Yurakning class nomi pastdagi HTML kodida bor.",
      'Обложки ожили, теперь очередь сердечка. Оно стоит неподвижно, поэтому гость даже не пробует его нажать. Пусть под мышкой сердечко поворачивается на десять градусов, будто радуется. Цвет сердечка пришёл из запаса, а правила поворота нет: его ты пишешь целиком сам. Имя класса сердечка — в HTML-коде внизу.',
      'The covers came alive, now it’s the heart’s turn. It stands still, so the visitor doesn’t even try pressing it. Let the heart turn ten degrees under the mouse, as if it’s happy. The heart’s color came from the backup, but the turning rule isn’t there: you write it whole yourself. The heart’s class name is in the HTML code below.'),
    ask: L3("Sichqoncha ustida yurak 10 gradusga burilsin", 'Пусть сердечко под мышкой поворачивается на 10 градусов', 'Make the heart turn 10 degrees on hover'),
    ok: L3("Qoyil, butun qoida sizniki! Yurak sichqoncha kelganda quvonib qimirlab qo'yadi.",
      'Класс, всё правило твоё! Под мышкой сердечко радостно поворачивается.',
      'Respect, the whole rule is yours! Under the mouse the heart turns happily.'),
    hints: [
      L3("Qoida uch bo'lakdan yig'iladi: selektor, xususiyat va qiymat. Selektor class nomidan boshlanadi, uni pastdagi HTML kodidan toping.",
        'Правило собирается из трёх частей: селектор, свойство и значение. Селектор начинается с имени класса, найди его в HTML внизу.',
        'The rule is built from three parts: a selector, a property and a value. The selector starts with the class name, so find it in the HTML below.'),
      L3("Qoida sichqoncha kelgandagina ishlashi uchun class nomiga hover qo'shing: ikkalasini bo'sh joysiz yonma-yon yozasiz. Xususiyat transform, qiymati rotate bo'ladi.",
        'Чтобы правило работало только под мышкой, добавь к имени класса hover: они стоят рядом без пробела. Свойство — transform, а значение — rotate.',
        'For the rule to work only under the mouse, add hover to the class name: they stand side by side with no space. The property is transform and the value is rotate.'),
      L3("Jingalak qavslar ichiga bitta qator yozing: oldin transform, ikki nuqtadan keyin rotate. rotate qavsiga o'n deg qo'ying-da, «Tekshirish»ni bosing.",
        'Внутрь фигурных скобок впиши одну строку: сначала transform, после двоеточия rotate. В скобки rotate поставь десять deg и нажми «Проверить».',
        'Write one line inside the curly braces: first transform, then rotate after the colon. Put ten deg in rotate’s brackets and tap Check.')
    ],
    no: L3("Sichqoncha kelsa ham, yurak o'z joyida turibdi. Unga yurak class nomi bilan hover yozilgan selektor, ichida rotate bilan transform kerak.",
      'Мышка пришла, а сердечко стоит на месте. Ему нужен селектор с именем класса и hover, а внутри — transform с rotate.',
      'The mouse arrives and the heart stays put. It needs a selector with the class name and hover, and transform with rotate inside.'),
    always: L3("Yurak endi sichqonchasiz ham doim qiyshayib qolibdi! Selektorning oxiriga hover qo'shing: shunda u faqat sichqoncha kelganda buriladi.",
      'Теперь сердечко повёрнуто и без мышки! Добавь в конец селектора hover: тогда оно будет поворачиваться только под мышкой.',
      'Now the heart is turned even without the mouse! Add hover to the end of the selector: then it turns only under the mouse.'),
    space: L3("Selektorda class nomi bilan hover o'rtasida bo'sh joy bor. Shu sababdan brauzer yurakning ichidan boshqa narsa qidiryapti. Bo'sh joyni o'chiring.",
      'В селекторе между именем класса и hover стоит пробел. Из-за него браузер ищет что-то другое внутри сердечка. Убери пробел.',
      'In the selector there’s a space between the class name and hover. Because of it the browser looks for something else inside the heart. Remove the space.'),
    notRotate: L3("Yurak kattalashdi yoki surildi, lekin burilishi kerak edi. Burishni rotate qiladi.",
      'Сердечко увеличилось или сдвинулось, а должно повернуться: поворачивает rotate.',
      'The heart grew or moved, but it should turn: rotate does the turning.'),
    other: L3("Yurak teskari tomonga burildi, chunki sonning oldida minus bor. Minusni olib tashlab, oddiy o'n deg yozing.",
      'Сердечко повернулось в другую сторону. Напиши просто десять deg, без минуса.',
      'The heart turned the other way. Write just ten deg, without the minus.'),
    amount: L3("Yurak burildi-yu, lekin o'n gradusga emas. rotate qavslari ichida o'n soni bilan deg tursin.",
      'Сердечко повернулось, но не на десять градусов. Впиши в rotate десять deg.',
      'The heart turned, but not ten degrees. Put ten deg in rotate.'),
    drill: L3("endi sichqoncha ustida «Tinglash» tugmasi 5 gradusga burilsin", 'теперь пусть под мышкой кнопка «Слушать» поворачивается на 5 градусов', 'now make the Listen button turn 5 degrees on hover'),
    drillNo: L3("Tugma qaysi class nomini olgan edi? Selektor shu nomdan va hover so'zidan yasaladi, rotate ichida besh deg bo'lsin.",
      'Какое имя класса у кнопки? Селектор собирается из этого имени и hover, а в rotate стоит пять deg.',
      'Which class name does the button have? The selector is built from that name and hover, and rotate holds five deg.')
  },
  t3: {
    eyebrow: L3("Navbatda", 'Очередь', 'Up next'),
    say: L3("Navbat sahifasida nega hech narsa bo'lmayapti? Zaxirada bu tugmaning qoidasi buzilgan holda qolgan ekan. «Keyingi» tugmasi sichqoncha kelganda yigirma piksel o'ngga surilishi kerak edi. Brauzer qoidani tushunmay o'tkazib yuboryapti, sabab ikki joyda. Topib, tuzating-chi.",
      'Почему на странице очереди ничего не происходит? В запасе правило этой кнопки сохранилось сломанным. Кнопка «Дальше» под мышкой должна сдвигаться на двадцать пикселей вправо. Браузер не понимает правило и пропускает его, причина в двух местах. Найди и почини.',
      'Why is nothing happening on the queue page? The rule for this button was saved broken in the backup. Under the mouse the Next button should move twenty pixels to the right. The browser doesn’t understand the rule and skips it, and the cause is in two places. Find and fix them.'),
    ask: L3("Ikkita buzilgan joyni toping va tuzating", 'Найди и почини две поломки', 'Find and fix the two broken spots'),
    ok: L3("Tuzaldi-ku! «Keyingi» tugmasi sichqoncha kelganda o'ngga surilib, sizni navbatdagi qo'shiqqa chorlayapti.",
      'Починилось! Кнопка «Дальше» под мышкой сдвигается вправо и зовёт на следующую песню.',
      'Fixed! Under the mouse the Next button slides right and calls you to the next song.'),
    hints: [
      L3("Selektorga bir qarang-chi: class nomi bilan hover o'rtasida nima turibdi? translate ichidagi ikki son o'rtasida-chi?",
        'Посмотри на селектор: что стоит между именем класса и hover? А между двумя числами в translate?',
        'Look at the selector: what’s between the class name and hover? And between the two numbers in translate?'),
      L3("Buzilgan joylar ikkita: biri selektorda, ikkinchisi translate qavslarida. Birida ortiqcha belgi bor, ikkinchisida bitta belgi tushib qolgan.",
        'Поломки две: одна в селекторе, другая в скобках translate. В одном месте лишний знак, в другом не хватает одного.',
        'There are two problems: one in the selector, the other in translate’s brackets. In one place there’s an extra sign, in the other one is missing.'),
      L3("Qisqa qoida: hover class nomiga yopishgan bo'ladi, translate ichidagi sonlarni vergul ajratadi. Ikkala joyni tuzatib, «Tekshirish»ni bosing.",
        'Коротко: hover пишут вплотную к имени класса, а числа в translate разделяет запятая. Исправь оба места и нажми «Проверить».',
        'In short: hover is written right next to the class name, and the numbers in translate are separated by a comma. Fix both places and tap Check.')
    ],
    no: L3("Tugma sichqoncha ustida yigirma piksel o'ngga surilmayapti. translate ichiga yigirma piksel bilan nol piksel yozing, ularning o'rtasida vergul bo'lsin.",
      'Под мышкой кнопка не сдвигается на двадцать пикселей вправо. В translate нужны двадцать пикселей и ноль пикселей, а между ними запятая.',
      'The button doesn’t move twenty pixels to the right under the mouse. translate needs twenty pixels and zero pixels, with a comma between them.'),
    space: L3("Selektorda class nomi bilan hover o'rtasida bo'sh joy bor, shu sababli brauzer tugmaning ichidan boshqa narsa qidiryapti. Bo'sh joyni o'chiring.",
      'В селекторе между именем класса и hover стоит пробел, поэтому браузер ищет что-то другое внутри кнопки. Убери пробел.',
      'In the selector there’s a space between the class name and hover, so the browser looks for something else inside the button. Remove the space.'),
    drill: L3("yana bitta qoidani tuzating: sichqoncha ustida tugma biroz kattalashsin", 'почини ещё одно правило: под мышкой кнопка должна чуть-чуть увеличиться', 'fix one more rule: the button should grow a little on hover'),
    drillNo: L3("Qavs ichiga qarang-chi: sonning yoniga o'lchov birligi qo'shilib qolgan. scale faqat sonni tushunadi, shuning uchun birlikni olib tashlang: bir, nuqta, ikki qolsin.",
      'Посмотри в скобки: рядом с числом приписана единица измерения. scale понимает только число, поэтому убери единицу: пусть останется один, точка, два.',
      'Look inside the brackets: a unit has been added next to the number. scale understands only a number, so remove the unit: leave one, dot, two.')
  },
  t4: {
    eyebrow: L3("Mening pleyerim", 'Мой плеер', 'My player'),
    say: L3("Mana, oxirgi sahifa va o'z tugmangiz! Mehmon tugmaning bosilishini darrov sezsin, deb uni o'zingiz jonlantirasiz: sichqoncha kelganda rangi o'zgarsin, transform bilan qimirlasin, ko'rsatkich esa qo'lga aylansin. Qiymatlarni o'zingiz tanlang. Oyna tagidagi ro'yxatda nima tayyor ekani ko'rinib turadi.",
      'Вот, последняя страница и твоя собственная кнопка! Оживи её сам, чтобы гость сразу понял, что её можно нажать: пусть под мышкой меняется цвет, работает transform, а указатель превращается в руку. Значения выбирай сам. В списке под окном видно, что уже готово.',
      'Here’s the last page and your own button! Bring it to life yourself so that a visitor understands right away it can be pressed: let the color change under the mouse, add a transform, and turn the pointer into a hand. Pick the values yourself. The list under the window shows what’s done.'),
    ask: L3("Tugmangizni jonlantiring: uchta shart", 'Оживи свою кнопку: три условия', 'Bring your button to life: three conditions'),
    ok: L3("Ura, tugmangiz tirik! Sichqonchani «Boshlash» tugmasiga olib boring: rang almashadi, tugma qimirlaydi, ko'rsatkich qo'lga aylanadi.",
      'Ура, твоя кнопка живая! Наведи мышку на «Старт»: цвет меняется, кнопка двигается, а указатель становится рукой.',
      'Hooray, your button is alive! Point the mouse at Start: the color changes, the button moves and the pointer turns into a hand.'),
    hints: [
      L3("Ikkita qoida kerak: biri tugmaning o'zi uchun, ikkinchisi sichqoncha kelgan payt uchun, uning selektori hover bilan tugaydi.",
        'Нужны два правила: одно для самой кнопки, второе для момента, когда пришла мышка, — его селектор заканчивается на hover.',
        'You need two rules: one for the button itself, and one for the moment the mouse arrives, whose selector ends with hover.'),
      L3("Ko'rsatkichni qo'lga cursor pointer aylantiradi, uni tugmaning oddiy qoidasiga yozing. hover qoidasiga fon rangi bilan transform qo'shasiz.",
        'Указатель в руку превращает cursor pointer, впиши его в обычное правило кнопки. А в правило с hover добавь цвет фона и transform.',
        'cursor pointer turns the pointer into a hand, so write it in the button’s plain rule. And add the background color and transform to the hover rule.'),
      L3("Kod tagidagi namunada ikkita qoida bor: birida cursor, ikkinchisida hover bilan fon rangi va transform. Sizning qoidalaringiz ham shu tartibda bo'ladi, faqat qiymatlarni o'zingiz tanlaysiz. Tayyor bo'lgach, «Tekshirish»ni bosing.",
        'В образце под кодом два правила: в одном cursor, в другом hover с цветом фона и transform. Твои правила будут в таком же порядке, а значения выберешь сам. Когда будет готово, нажми «Проверить».',
        'The example under the code has two rules: one with cursor, the other with hover, a background color and transform. Your rules go in the same order, and you pick the values yourself. When it’s ready, tap Check.')
    ],
    needBg: L3("Sichqoncha ustida tugmaning rangi hali o'zgarmayapti. Buning uchun hover qoidasida background-color bo'lishi kerak.",
      'Под мышкой цвет кнопки не меняется. Напиши в правило с hover background-color.',
      'The button’s color doesn’t change on hover. Write background-color in the hover rule.'),
    sameBg: L3("Sichqoncha ustidagi rang oddiy rangning xuddi o'zi bo'lib qoldi, farqini hech kim sezmaydi. Boshqaroq rang tanlang.",
      'Цвет под мышкой такой же, как обычный, — разницы не видно. Выбери другой цвет.',
      'The hover color is the same as the normal one, so there’s no difference. Pick another color.'),
    needTf: L3("Tugma sichqoncha kelganda joyidan qimirlamayapti. hover qoidasiga transform qo'shing: kattalashtirish uchun scale, burish uchun rotate, surish uchun translate.",
      'Под мышкой кнопка стоит на месте. Напиши в правило с hover transform: scale, rotate или translate.',
      'The button stays still on hover. Write a transform in the hover rule: scale, rotate or translate.'),
    needCur: L3("Ko'rsatkich hali ham oddiy strelka bo'lib qolyapti. Tugmaga cursor pointer yozing, shunda u qo'lga aylanadi.",
      'Указатель пока стрелка. Напиши для кнопки cursor pointer.',
      'The pointer is still an arrow. Write cursor pointer for the button.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Esingizdami, mehmon muqovalarni oddiy rasm deb o'ylagan edi? Mening javobim shunday: bitta belgi kam bo'lishi mumkin, uchtasi birga bo'lsa, mehmon sezmay qolmaydi. Sizning tugmangiz uchta ish qiladi: rangi o'zgaradi, qimirlaydi, ko'rsatkichni esa qo'lga aylantiradi.",
        'Помнишь, гость принял обложки за обычные картинки? Мой ответ такой: одного знака может не хватить, а когда их три вместе, гость не пройдёт мимо. Твоя кнопка делает три дела: меняет цвет, двигается, а указатель превращает в руку.',
        'Remember, the visitor took the covers for plain pictures? My answer is this: one sign may not be enough, and when there are three together, a visitor won’t walk past. Your button does three things: it changes color, it moves, and it turns the pointer into a hand.') },
      { k: 'a', text: L3("Albomlarda muqova sichqoncha kelganda kattalashdi: hover qoidasiga scale yozdingiz, qo'shnilar esa joyida qoldi.",
        'В альбомах обложка увеличилась под мышкой: в правило с hover вписан scale, а соседи остались на месте.',
        'In the albums the cover grew under the mouse: scale went into the hover rule, and the neighbors stayed put.') },
      { k: 'b', text: L3("Yurak sichqoncha kelganda o'n gradusga buriladi, chunki qoidaga rotate yozdingiz.",
        'Сердечко под мышкой поворачивается на десять градусов, потому что в правило вписан rotate.',
        'The heart turns ten degrees under the mouse, because rotate is written in the rule.') },
      { k: 'c', text: L3("Navbat sahifasida ikkita buzuq joy topildi: hover oldidagi bo'sh joy va translate sonlari o'rtasidagi tushib qolgan vergul.",
        'На странице очереди нашлись две поломки: пробел перед hover и пропавшая запятая между числами translate.',
        'On the queue page two broken spots turned up: a space before hover and a missing comma between translate’s numbers.') },
      { k: 'd', text: L3("O'z tugmangizda hover qoidasi rang bilan transformni berdi, cursor pointer esa ko'rsatkichni qo'lga aylantirdi.",
        'В твоей кнопке правило с hover дало цвет и transform, а cursor pointer превратил указатель в руку.',
        'In your button the hover rule gave the color and transform, and cursor pointer turned the pointer into a hand.') },
      { k: null, text: L3("Faqat bir narsa ko'zga tashlanadi: hamma o'zgarishlar bir zumda bo'lyapti. Keyingi darsda ularni silliq qilamiz, o'zgarish asta-sekin bo'ladi.",
        'Остаётся одно: все перемены происходят мгновенно. На следующем уроке сделаем их плавными, и изменение будет идти постепенно.',
        'One thing is left: all the changes happen instantly. In the next lesson we’ll make them smooth, and the change will go gradually.') }
    ],
    roles: {
      a: L3("hover va scale: kattalashtirish", 'hover и scale: увеличение', 'hover and scale: growing'),
      b: L3("hover va rotate: burish", 'hover и rotate: поворот', 'hover and rotate: turning'),
      c: L3("tuzatish: bo'sh joy va vergul", 'починка: пробел и запятая', 'fixing: space and comma'),
      d: L3("cursor: pointer — qo'l", 'cursor: pointer — рука', 'cursor: pointer — a hand')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});
