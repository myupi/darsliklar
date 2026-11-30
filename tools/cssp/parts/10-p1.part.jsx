// Практика 10 «Планеты в ряд», ЧАСТЬ 1: flex и направление (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 1 урока 10: display: flex пишут коробке-родителю (не детям) и flex-direction (row, column и обратные).
// Главной и поперечной осей, высоты полки и поломок здесь нет — это часть 2. Хук — первое «обновление»: перед
// прямым эфиром со стартом ракеты у сайта стёрся CSS, карточки выпали из ряда; тексты — на четыре страницы.
// Задания: т1 заменить block на flex у полки (прежнее Т1), т2 вписать flex-direction в готовое правило — обратный
// отсчёт (прежнее Т2), т3 правило целиком — меню ссылок, flex пишут родителю nav (прежнее Т3), т4 НОВОЕ — ракета:
// одно правило из двух свойств, display: flex и column-reverse (первая ступень внизу). Остатки правил в заданиях
// (block у полки, flex на странице старта, block у ссылок) объяснены в say: «старая копия», «скопировал»,
// «старое правило». Вывод E1 — страница ракеты с правилом ученика и умения; дальше — часть 2.

Object.assign(P10, {
  rocket: L3("Raketa", 'Ракета', 'The rocket'),
  stage1: L3("1. Dvigatel", '1. Двигатель', '1. Engine'),
  stage2: L3("2. Yoqilg'i baki", '2. Топливный бак', '2. Fuel tank'),
  stage3: L3("3. Kapsula", '3. Капсула', '3. Capsule')
});
const p10Rocket = p10Page(P10.rocket, [P10.stage1, P10.stage2, P10.stage3]);

// Четыре страницы части 1: Солнечная система, старт, путешествие (прежние) и ракета (новая).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'sun', c: '#F59E0B', name: P10.sys, file: 'quyosh.html' },
  { ico: 'rocket', c: '#FA4F28', name: P10.start, file: 'start.html' },
  { ico: 'pin', c: '#0FA38E', name: P10.trip, file: 'sayohat.html' },
  { ico: 'star', c: '#7C5CFA', name: P10.rocket, file: 'raketa.html' }
);
// Хук открыт на первой вкладке части 1 — «Солнечная система»: планеты в ряд, flex у полки (осей и высоты ещё нет).
PR.hook = {
  page: p10Page(P10.sys, [P10.merc, P10.venus, P10.earth, P10.mars]),
  css: ['  .javon { display: flex; }', '  .karta { border-radius: 12px; }', '  h1 { color: navy; }']
};
// «Своя» страница части 1 — ракета: код из т4 попадает в вывод и в артефакт.
PR.ownPage = p10Rocket;
PR.ownDefault = '.javon {\n  display: flex;\n  flex-direction: column-reverse;\n}';

PR.tasks.splice(3, 2,
  // Т4 · НОВОЕ: правило целиком из двух свойств — ракета стоит столбиком, первая ступень (двигатель) внизу.
  // Без flex-direction карточки встают в ряд, с column — двигатель остаётся наверху: видна разница на странице.
  (pk, store) => cpTask(4, {
    kind: 'write-rule', code0: '', answer: '.javon {\n  display: flex;\n  flex-direction: column-reverse;\n}',
    page: p10Rocket,
    htmlAid: (pk2) => ['<div class="javon">', '  <div class="karta">' + pk2(P10.stage1) + '</div>', '  <div class="karta">' + pk2(P10.stage2) + '</div>', '  <div class="karta">' + pk2(P10.stage3) + '</div>', '</div>'],
    goal: (D) => {
      if (p10D(D, '.javon') !== 'flex') return p10D(D, '.karta') === 'flex' ? C.t4.child : C.t4.noFlex;
      const d = p10Dir(D, '.javon');
      return d === 'column-reverse' ? null : d === 'column' ? C.t4.col : C.t4.no;
    },
    sample: ['.zond {', '  display: flex;', '  flex-direction: column;', '}'],
    drill: { code0: '', answer: '.javon { flex-direction: row-reverse; }', goal: (D) => (p10Dir(D, '.javon') === 'row-reverse' ? null : C.t4.drillNo) },
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: o'qlar va o'z koinotingiz", 'Следующий урок: оси и своя вселенная', 'Next lesson: axes and your own universe')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
// Все задания — те же, что в целой практике (она не меняется), тексты частей написаны заново под четыре страницы.
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kosmik sayt", 'Космический сайт', 'Space site'),
    say: L3("Bugun kechqurun kosmik saytimda raketa uchishini jonli efirda ko'rsataman! To'rtta sahifa tayyor: Quyosh tizimi, start, sayohat va raketaning o'zi. Mana, sayyoralar javonda xuddi koinot xaritasidagidek bir qatorda turibdi. Efirdan oldin saytni oxirgi marta yangilab olaman. «Yangilash»ni bosing, javonga nima bo'larkin?",
      'Сегодня вечером на моём космическом сайте будет прямой эфир со стартом ракеты! Вот четыре готовые страницы: Солнечная система, старт, путешествие и сама ракета. Смотри, планеты на полке стоят в ряд, как на карте космоса. Перед эфиром я в последний раз обновлю сайт. Нажми «Обновить»: что будет с полкой?',
      'Tonight my space site will broadcast a rocket launch live! Here are four finished pages: the solar system, the launch, the journey and the rocket itself. Look, the planets stand in a row on the shelf, like on a space map. Before the broadcast I’ll update the site one last time. Tap “Refresh”: what will happen to the shelf?'),
    broke: L3("Efirga o'n daqiqa qoldi, javon esa tarqab ketdi: sayyoralar biri ostida biri turibdi, yorliqlar ham so'ndi. CSS kodi butunlay o'chibdi!",
      'До эфира десять минут, а полка рассыпалась: планеты стоят друг под другом, вкладки погасли. CSS-код стёрся целиком!',
      'Ten minutes to the broadcast, and the shelf has fallen apart: the planets are stacked, the tabs went dark. The CSS code is gone completely!'),
    done: L3("Hali ulguramiz! HTML joyida: javon ham, sayyoralar ham turibdi, faqat ularni qatorga teradigan qoidalar yo'q. Darsda Flexbox bilan tanishgan edik: display flex ota qutiga yoziladi, flex-direction esa tizilish tomonini aytadi. Eski qoralamamdan ba'zi qoidalar saqlanib qolgan, qolganini o'zingiz yozasiz. Birinchi navbat Quyosh tizimiga.",
      'Ещё успеем! HTML на месте: и полка, и планеты в ней, пропали только правила, которые ставят их в ряд. На уроке мы познакомились с Flexbox: display flex пишут коробке-родителю, а flex-direction задаёт сторону, в которую выстраиваются карточки. Из моего старого черновика уцелели некоторые правила, остальное ты пишешь сам. Первая очередь — Солнечная система.',
      'We still have time! The HTML is fine: the shelf and the planets in it are there, only the rules that line them up are gone. In the lesson we met Flexbox: display flex goes on the parent box, and flex-direction sets the side the cards line up toward. Some rules survived from my old draft, and you write the rest. The solar system is first.'),
    ask: L3("Saytni efirdan oldin yangilang", 'Обнови сайт перед эфиром', 'Refresh the site before the broadcast'),
    askDone: L3("Efirgacha to'rtta sahifani qaytaramiz", 'Вернём четыре страницы до эфира', 'Let’s bring back four pages before the broadcast')
  },
  t1: {
    eyebrow: L3("Quyosh tizimi", 'Солнечная система', 'Solar system'),
    say: L3("Birinchi sahifa Quyosh tizimi. Eski qoralamadan javonning qoidasi topildi, lekin unda block turibdi, shuning uchun sayyoralar biri ostida biri tushib qolibdi. Ular yonma-yon tizilsin: qoidadagi qiymatni almashtiring.",
      'Первая страница — Солнечная система. В старом черновике нашлось правило полки, но в нём стоит block, поэтому планеты стоят друг под другом. Пусть выстроятся рядом: замени значение в правиле.',
      'The first page is the solar system. The old draft has the shelf rule, but it says block, so the planets are stacked. Let them line up side by side: change the value in the rule.'),
    ask: L3("Sayyoralarni bir qatorga tering", 'Поставь планеты в ряд', 'Line the planets up in a row'),
    ok: L3("Qarang, sayyoralar qatorga tizildi! Bitta so'z almashdi, javon esa butunlay boshqacha ko'rindi.",
      'Смотри, планеты выстроились в ряд! Поменялось одно слово, а полка выглядит совсем по-другому.',
      'Look, the planets lined up in a row! One word changed, and the shelf looks completely different.'),
    hints: [
      L3("Ota qutini moslashuvchan qilib, bolalarini bir qatorga teradigan qiymat qaysi edi? Darsdagi birinchi sehrli so'z esingizdami?",
        'Какое значение делает коробку-родителя гибкой и ставит детей в ряд? Вспомни первое волшебное слово с урока.',
        'Which value makes the parent box flexible and lines the children up in a row? Remember the first magic word from the lesson.'),
      L3("U Flexbox so'zining boshida turibdi: flex. Ramkadagi block so'zini o'chirib, o'rniga flex yozing.",
        'Оно стоит в начале слова Flexbox: flex. Сотри в рамке block и напиши flex.',
        'It’s the start of the word Flexbox: flex. Erase block in the box and write flex.'),
      L3("Kod ostidagi qoida boshqa qutini qatorga teryapti. U qaysi qiymatni olgan? Javonga ham shu so'zni yozing-da, «Tekshirish»ni bosing.",
        'Правило под кодом ставит в ряд другую коробку. Какое значение у него? Напиши то же слово для полки и нажми «Проверить».',
        'The rule under the code lines up another box in a row. What value does it have? Write the same word for the shelf and tap Check.')
    ],
    no: L3("Hechqisi yo'q: javon hali flex emas, shuning uchun sayyoralar qatorga tizilmadi.",
      'Ничего страшного: полка пока не flex, поэтому планеты не встали в ряд.',
      'No worries: the shelf isn’t flex yet, so the planets haven’t lined up in a row.'),
    drill: L3("endi Mars yo'ldoshlarini ham qatorga tering", 'теперь поставь в ряд и спутники Марса', 'now line up the moons of Mars too'),
    drillNo: L3("Oz qoldi, yo'ldoshlar hali ustma-ust turibdi. Flex ularni o'rab turgan qutiga yoziladi.",
      'Почти: спутники пока друг на друге. Flex пишут коробке, которая их окружает.',
      'Almost: the moons are still stacked. Flex goes on the box that wraps them.')
  },
  t2: {
    eyebrow: L3("Start", 'Старт', 'Launch'),
    say: L3("Quyosh tizimi tayyor, endi start sahifasi! Efirda teskari sanoq bo'ladi: uch, ikki, bir. Kartochkalar esa bir, ikki, uch tartibida turibdi. Quyosh tizimidagi flex qoidasini bu yerga ham ko'chirib qo'ydim, HTML kodiga tegmaymiz. Sanoqni teskari aylantirish uchun qoida ichiga yo'nalishni yozing.",
      'Солнечная система готова, теперь страница старта! В эфире будет обратный отсчёт: три, два, один. А карточки стоят по порядку: один, два, три. Правило flex со страницы Солнечной системы я скопировал и сюда, HTML трогать не будем. Чтобы развернуть отсчёт, впиши в правило направление.',
      'The solar system is done, now the launch page! The broadcast will have a countdown: three, two, one. But the cards stand in order: one, two, three. I copied the flex rule from the solar system page here too, and we won’t touch the HTML. To flip the countdown, write the direction inside the rule.'),
    ask: L3("Qatorda teskari sanoq bo'lsin: 3, 2, 1", 'Сделай обратный отсчёт в ряд: 3, 2, 1', 'Make a countdown in a row: 3, 2, 1'),
    ok: L3("Uch, ikki, bir, start! Teskari sanoq ishga tushdi, tomoshabinlar esa hayajonda.",
      'Три, два, один, пуск! Обратный отсчёт пошёл, зрители в восторге.',
      'Three, two, one, liftoff! The countdown is running and the viewers are thrilled.'),
    hints: [
      L3("Yo'nalishni qaysi xususiyat hal qiladi, esingizdami? Qatorni teskari aylantiradigan so'z-chi?",
        'Какое свойство задаёт направление? А какое слово разворачивает ряд?',
        'Which property sets the direction? And which word reverses a row?'),
      L3("Xususiyat flex-direction bo'ladi. Qator inglizchada row, teskarisi esa reverse: ikkalasini chiziqcha bilan ulab yozasiz.",
        'Свойство — flex-direction. Ряд — row, наоборот — reverse: два слова соединяются чёрточкой.',
        'The property is flex-direction. A row is row, reversed is reverse: join the two words with a dash.'),
      L3("Pastdagi qoidada ham teskari qator bor, faqat u boshqa quti uchun yozilgan. Xuddi shu qiymatni javonga ham yozing-da, «Tekshirish»ni bosing.",
        'В правиле под кодом тоже обратный ряд, только оно написано для другой коробки. Такое же значение запиши для полки и нажми «Проверить».',
        'The rule under the code has a reversed row too, only it’s written for another box. Write the same value for the shelf and tap Check.')
    ],
    no: L3("Sanoq o'sha-o'sha: bir, ikki, uch. Demak, qator hali teskari aylanmagan.",
      'Отсчёт прежний: один, два, три. Значит, ряд пока не развёрнут.',
      'The countdown is the same: one, two, three. So the row hasn’t been reversed yet.'),
    col: L3("Kartochkalar ustun bo'lib tizildi. Efirda esa sanoq qatorda ketadi, faqat teskari tartibda.",
      'Карточки встали столбиком. А отсчёт в эфире идёт в ряд, только в обратном порядке.',
      'The cards became a column. But the countdown on air goes in a row, just in reverse order.'),
    colRev: L3("Sanoq tartibi to'g'ri chiqdi-yu, lekin ustun bo'lib turibdi. Qator kerak: column o'rniga row bo'lsin.",
      'Порядок отсчёта верный, но столбиком. Нужен ряд: не column, а row.',
      'The countdown order is right, but it’s a column. We need a row: row, not column.'),
    drill: L3("endi kartochkalarni ustun qilib qo'ying", 'теперь поставь карточки столбиком', 'now put the cards in a column'),
    drillNo: L3("Ustun uchun qaysi so'z kerak edi? Tepadan pastga yuradigan yo'nalishni column beradi.",
      'Какое слово нужно для столбика? Направление сверху вниз даёт column.',
      'Which word do you need for a column? The top-to-bottom direction comes from column.')
  },
  t3: {
    eyebrow: L3("Sayohat", 'Путешествие', 'Journey'),
    say: L3("Sayohat sahifasida menyu bor, lekin eski qoralamadagi qoida havolalarni block qilib qo'ygan, shuning uchun ular biri ostida biri turibdi. Ularni bir qatorga tizing. Qoidani boshidan o'zingiz yozasiz, faqat oldin o'ylab ko'ring: flex kimga yoziladi, havolalargami yoki ularni o'rab turgan qutigami?",
      'На странице путешествия есть меню, но правило из старого черновика сделало ссылки block, поэтому они стоят друг под другом. Выстрой их в ряд. Правило пишешь сам с нуля, только сначала подумай: кому пишут flex, самим ссылкам или коробке, в которой они лежат?',
      'The journey page has a menu, but the rule from the old draft made the links block, so they’re stacked. Line them up in a row. You write the rule from scratch, but first think: who gets flex, the links themselves or the box they sit in?'),
    ask: L3("Menyu havolalarini bir qatorga tering", 'Поставь ссылки меню в ряд', 'Line up the menu links in a row'),
    ok: L3("Bo'ldi, menyu bir qatorga yig'ildi! Havolalar ota qutining gapiga kirdi.",
      'Готово, меню собралось в одну строку! Ссылки послушались коробку-родителя.',
      'Done, the menu gathered into one row! The links followed their parent box.'),
    hints: [
      L3("Brauzer ostidagi HTML kodiga bir qarang: havolalar qaysi tegning ichida yashaydi? O'sha teg ota quti bo'ladi.",
        'Посмотри в HTML под браузером: внутри какого тега лежат ссылки? Этот тег и есть коробка-родитель.',
        'Look at the HTML under the browser: which tag are the links inside? That tag is the parent box.'),
      L3("Havolalar nav tegining ichida turibdi. Demak, selektor nav bo'ladi, xususiyat display, qiymati esa flex.",
        'Ссылки лежат в nav. Значит, селектор — nav, свойство — display, значение — flex.',
        'The links are inside nav. So the selector is nav, the property is display, the value is flex.'),
      L3("Qisqa qoida: flex ota qutiga yoziladi, bolalarga emas. Pastdagi qoidada ro'yxat tegi shunday qatorga tizilyapti. Menyu uchun ham shunday yozing-da, «Tekshirish»ni bosing.",
        'Правило короткое: flex пишут родителю, а не детям. В правиле под кодом так в ряд встаёт список. Для меню напиши так же и нажми «Проверить».',
        'The rule is short: flex goes on the parent, not on the children. In the rule under the code a list lines up this way. Write the same for the menu and tap Check.')
    ],
    no: L3("Havolalar baribir ustma-ust turibdi. Ularni o'rab turgan quti qaysi teg ekan? Flex o'shaning o'ziga yoziladi.",
      'Ссылки всё равно друг под другом. Какой тег их окружает? Flex пишут именно ему.',
      'The links are still stacked. Which tag wraps them? Flex goes on exactly that one.'),
    child: L3("flex havolalarning o'ziga yozilibdi, ular esa bolalar-ku. Uni havolalarni o'rab turgan nav tegiga yozing.",
      'flex написан самим ссылкам, а они — дети. Напиши его тегу nav, в котором лежат ссылки.',
      'flex went on the links themselves, and they’re the children. Write it on the nav tag that holds the links.'),
    old: L3("Havolalar yonma-yon turibdi, lekin bu o'tgan darsning usuli. Bugun Flexbox bilan ishlaymiz: ota qutiga flex bering.",
      'Ссылки встали рядом, но это способ прошлого урока. Сегодня Flexbox: дай родителю flex.',
      'The links are side by side, but that’s last lesson’s way. Today it’s Flexbox: give the parent flex.'),
    col: L3("nav flex bo'ldi, lekin yo'nalish ustunga qaragan. Menyu esa qatorga tizilishi kerak.",
      'nav стал flex, но направление смотрит в столбик. А меню должно идти в ряд.',
      'nav is flex now, but the direction points to a column. The menu should go in a row.'),
    rev: L3("Menyu teskari tizilib qolibdi: oxirgi havola boshida turibdi. Oddiy qator uchun reverse kerak emas.",
      'Меню выстроилось наоборот: последняя ссылка стоит первой. Для обычного ряда reverse не нужен.',
      'The menu came out reversed: the last link stands first. A normal row doesn’t need reverse.'),
    drill: L3("endi pastdagi havolalarni ham qatorga tering", 'теперь поставь в ряд и ссылки внизу', 'now line up the links at the bottom too'),
    drillNo: L3("Pastdagi havolalar ham o'z qutisida turibdi, flex esa uni o'rab turgan footer tegiga yoziladi.",
      'Ссылки внизу тоже лежат в своей коробке: flex нужно написать тегу footer, который их окружает.',
      'The links at the bottom sit in their own box too: flex goes on the footer tag that wraps them.')
  },
  t4: {
    eyebrow: L3("Raketa", 'Ракета', 'The rocket'),
    say: L3("Efirga oz qoldi, eng qiziq joyi keldi: raketaning o'zi! Pastda dvigatel, o'rtada yoqilg'i baki, tepada kapsula turishi kerak. HTML kodida esa tartib teskari: dvigatel birinchi yozilgan. Bu safar javon qoidasi butunlay bo'sh, uni boshidan yozasiz. HTML kodi brauzer ostida turibdi.",
      'До эфира совсем чуть-чуть, и пришло самое интересное: сама ракета! Внизу должен быть двигатель, посередине топливный бак, сверху капсула. А в HTML порядок обратный: двигатель записан первым. На этот раз правило полки пустое, пишешь его с нуля. HTML — под браузером.',
      'Only a moment until the broadcast, and here’s the best part: the rocket itself! The engine should be at the bottom, the fuel tank in the middle, the capsule on top. But the HTML has the reverse order: the engine is written first. This time the shelf rule is empty, and you write it from scratch. The HTML is under the browser.'),
    ask: L3("Raketani yig'ing: dvigatel pastda, kapsula tepada", 'Собери ракету: двигатель внизу, капсула наверху', 'Build the rocket: the engine at the bottom, the capsule on top'),
    ok: L3("To'ppa-to'g'ri! Dvigatel pastga tushdi, kapsula tepaga chiqdi: raketa uchishga tayyor.",
      'В точку! Двигатель опустился вниз, капсула поднялась наверх: ракета готова к старту.',
      'Spot on! The engine went down, the capsule went up: the rocket is ready to launch.'),
    hints: [
      L3("Kodda dvigatel birinchi yozilgan, ekranda esa u eng pastda turishi kerak. Qaysi yo'nalishda birinchi kartochka pastdan boshlanadi?",
        'В коде двигатель записан первым, а на экране он должен быть самым нижним. В каком направлении первая карточка начинается снизу?',
        'In the code the engine is written first, and on the screen it must be the lowest. In which direction does the first card start from the bottom?'),
      L3("Ustun kerak, lekin teskari tartibda: column bilan reverse chiziqcha orqali ulanadi. Yo'nalish faqat flex qutida ishlaydi, shuning uchun javonga display flex ham kerak.",
        'Нужен столбик, но в обратном порядке: column и reverse соединяются чёрточкой. Направление работает только во flex-коробке, поэтому полке нужен ещё и display flex.',
        'You need a column in reverse order: column and reverse are joined with a dash. Direction only works in a flex box, so the shelf needs display flex too.'),
      L3("Qoida ichiga ikkita qator yozing: oldin display qatori, uning ostida flex-direction qatori. Keyin «Tekshirish»ni bosing.",
        'Впиши в правило две строки: сначала строку display, под ней строку flex-direction. Потом нажми «Проверить».',
        'Write two lines inside the rule: first the display line, under it the flex-direction line. Then tap Check.')
    ],
    noFlex: L3("Bosqichlar oddiy tartibda turibdi: javon hali flex qutiga aylanmagan.",
      'Ступени стоят в обычном порядке: полка ещё не стала flex-коробкой.',
      'The stages stand in the usual order: the shelf hasn’t become a flex box yet.'),
    no: L3("Bosqichlar yonma-yon turibdi: javon flex bo'ldi, lekin raketa tepaga o'sishi kerak. Yo'nalishni ham yozing.",
      'Ступени стоят рядом: полка стала flex, но ракета должна расти вверх. Напиши ещё и направление.',
      'The stages stand side by side: the shelf is flex now, but a rocket must grow upward. Write the direction too.'),
    col: L3("Dvigatel hali tepada: ustun bor, lekin tartib teskari emas. Pastdan boshlash uchun yana bir so'z qo'shing.",
      'Двигатель пока наверху: столбик есть, но порядок не обратный. Чтобы начать снизу, добавь ещё одно слово.',
      'The engine is still on top: there’s a column, but the order isn’t reversed. To start from the bottom, add one more word.'),
    child: L3("flex bosqichlarning o'ziga tushib qolibdi. Uni bosqichlarni o'rab turgan javonga ko'chiring.",
      'flex попал самим ступеням. Перенеси его полке, которая их окружает.',
      'flex landed on the stages themselves. Move it to the shelf that wraps them.'),
    drill: L3("endi raketani yotqizing: dvigatel o'ngda, kapsula chapda", 'теперь уложи ракету набок: двигатель справа, капсула слева', 'now lay the rocket on its side: the engine on the right, the capsule on the left'),
    drillNo: L3("Yotgan raketada bosqichlar qatorga tizilgan, dvigatel esa o'ng chetda turadi. Hozirgi yo'nalish bunga to'g'ri kelmayapti.",
      'У лежащей ракеты ступени идут в ряд, а двигатель стоит у правого края. Нынешнее направление этому не подходит.',
      'A lying rocket has its stages in a row, with the engine at the right edge. The current direction doesn’t fit that.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, raketa tik turibdi, efir esa boshlanishga tayyor! To'rtta sahifaning hammasida sayyoralar bilan bosqichlarni sizning qoidalaringiz joyiga qo'ydi.",
        'Вот ракета стоит прямо, и эфир готов начаться! На всех четырёх страницах планеты и ступени расставили твои правила.',
        'Here the rocket stands upright, and the broadcast is ready to start! On all four pages your rules put the planets and the stages in place.') },
      { k: 'a', text: L3("Quyosh tizimida block o'rniga flex yozdingiz, sayyoralar esa darrov bir qatorga tizildi.",
        'В Солнечной системе вместо block встал flex, и планеты сразу выстроились в ряд.',
        'In the solar system flex replaced block, and the planets lined up in a row at once.') },
      { k: 'b', text: L3("Startda sanoq teskari yurdi, chunki flex-direction ichiga row-reverse yozdingiz.",
        'На старте отсчёт пошёл в обратную сторону, потому что в flex-direction стоит row-reverse.',
        'At the launch the countdown ran backwards, because flex-direction holds row-reverse.') },
      { k: 'c', text: L3("Menyuda flex havolalarning o'ziga emas, ularni o'rab turgan nav tegiga tushdi. Flex doim ota qutiga yoziladi.",
        'В меню flex достался не самим ссылкам, а тегу nav, в котором они лежат. Flex всегда пишут родителю.',
        'In the menu flex went not on the links themselves but on the nav tag that holds them. Flex always goes on the parent.') },
      { k: 'd', text: L3("Raketada bitta qoida ichiga ikkita xususiyat yozdingiz: display va flex-direction. column-reverse bosqichlarni pastdan tepaga terdi.",
        'У ракеты в одном правиле два свойства: display и flex-direction. Значение column-reverse выстроило ступени снизу вверх.',
        'The rocket has two properties in one rule: display and flex-direction. The column-reverse value lined the stages up from the bottom.') },
      { k: null, text: L3("Efir boshlandi, tomoshabinlar sayyoralarni qatorda ko'ryapti! Sizsiz bunga ulgurmasdim. Eski papkamdan yana qoralamalar chiqdi, ularni keyingi darsda birga tuzatamiz.",
        'Эфир начался, зрители видят планеты в ряд! Без тебя я бы не успел. В старой папке нашлись ещё черновики, исправим их вместе на следующем уроке.',
        'The broadcast has started, and viewers see the planets in a row! I wouldn’t have made it without you. The old folder turned up more drafts, and we’ll fix them together in the next lesson.') }
    ],
    roles: {
      a: L3("block o'rniga flex", 'flex вместо block', 'flex instead of block'),
      b: L3("flex-direction: row-reverse", 'flex-direction: row-reverse', 'flex-direction: row-reverse'),
      c: L3("flex — ota qutiga", 'flex — родителю', 'flex on the parent'),
      d: L3("ikkita xususiyat: column-reverse", 'два свойства: column-reverse', 'two properties: column-reverse')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — ракета ученика и его правило; плашки загораются за речью.
// ─────────────────────────────────────────────────────────────────────────────
function E1({ p }) {
  const pick = usePick();
  const store = useStore();
  const c = C.e1;
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === c.say.length - 1 ? 'curious' : i === 0 ? 'celebrate' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  const tabs = useCpTabs(true);
  const own = store.get('myCss') || PR.ownDefault;
  const keys = Object.keys(c.roles);
  const COLS = ['#FA4F28', '#7C5CFA', '#0FA38E', '#F59E0B'];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finishP1} /></>}>
      <Sheet cls="cp-sheet cp-fin">
        <KzAsk text={c.ask} />
        <div className="cp-work">
          <div className="cp-side">
            <CpBrowser tabs={tabs} cur={3}><CpPage html={PR.ownPage(pick)} css={own} base={PR.base} vw={PR.ownVw} /></CpBrowser>
            <div className="cp-ready"><Icon name="check" size={16} />{pick(UI.workReady)}</div>
          </div>
          <div className="cp-main">
            <CpCode lines={['<style>'].concat(String(own).split('\n'), ['</style>'])} />
            <div className="kz-roles cp-roles">
              {keys.map((k, i) => (
                <span key={k} className={'kz-role' + (curK === k ? ' is-on' : '')} style={{ '--c': COLS[i % COLS.length] }}>
                  <i aria-hidden="true" />{pick(c.roles[k])}
                </span>
              ))}
            </div>
            <div className="kz-next"><Icon name="doc" size={18} /><span><b>{pick(UI.nextPart)}</b></span></div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}
