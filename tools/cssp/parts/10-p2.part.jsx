// Практика 10 «Планеты в ряд», ЧАСТЬ 2: оси и своя вселенная (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 2 урока 10: главная и поперечная оси (поперёк главной дети растягиваются сами), flex-direction работает
// только во flex-коробке, поломки (flexbox, colum), своя полка. Хук — второе «обновление» с новым поворотом: Коди
// не ошибается, а проверяет догадку — что сделают карточки, если дать высоту самой полке. Остатки правил в заданиях
// (flex у полки, черновик с одним направлением, поломанный черновик) — «старая папка» Коди, названа в хуке и в say.
// Задания: т1 НОВОЕ — высота полки, карточки вытягиваются по поперечной оси (рамка в строке), т2 НОВОЕ — в черновике
// есть направление, но нет display: flex (направление без flex не работает), т3 две поломки — flexbox и colum
// (прежнее Т4), т4 своя вселенная (прежнее Т5). Вывод Fin — новый текст: возврат к вопросу хука, четыре умения.

Object.assign(P10, {
  posters: L3("Plakatlar", 'Плакаты', 'Posters'),
  back: L3("Qaytish yo'li", 'Обратный путь', 'The way back'),
  backTab: L3("Qaytish", 'Возвращение', 'Return'),
  ice: L3("Muz gigantlari", 'Ледяные гиганты', 'Ice giants'),
  uran: L3("Uran", 'Уран', 'Uranus'),
  nept: L3("Neptun", 'Нептун', 'Neptune'),
  lift: L3("Kosmik lift", 'Космический лифт', 'Space elevator'),
  fl1: L3("1-qavat", '1-й этаж', 'Floor 1'),
  fl2: L3("2-qavat", '2-й этаж', 'Floor 2'),
  fl3: L3("3-qavat", '3-й этаж', 'Floor 3')
});

// Полка высокая и идёт в ряд (row или row-reverse): карточки растягиваются по поперечной оси. Считаем по стилям,
// не по раскладке: на телефоне окно браузера бывает спрятано, а у скрытой рамки раскладки нет.
const p10Tall = (D, sel, n) => {
  const h = D.cs(sel, 'height');
  // n — высота из строки задания (т1: 150px, аудит 30.11.2026); без n — «высокая» (от 80px, дополнительная задача).
  const ok = /px$/.test(h) && (n ? Math.abs(parseFloat(h) - n) < 0.6 : parseFloat(h) >= 80);
  return ok && p10D(D, sel) === 'flex' && /^row/.test(p10Dir(D, sel));
};

// Четыре страницы части 2: плакаты, возвращение (новые), звёзды, своя вселенная (прежние).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'film', c: '#E44D8A', name: P10.posters, file: 'plakat.html' },
  { ico: 'rocket', c: '#FA4F28', name: P10.backTab, file: 'qaytish.html' },
  { ico: 'star', c: '#7C5CFA', name: P10.stars, file: 'yulduzlar.html' },
  { ico: 'palette', c: '#0FA38E', name: P10.mine, file: 'mening.html' }
);
// Хук открыт на первой вкладке части 2 — «Плакаты»: карточки низкие (высоты у полки нет), flex у полки уже есть.
PR.hook = {
  page: p10Page(P10.posters, [P10.mars, P10.jup, P10.sat]),
  css: ['  .javon { display: flex; }', '  .karta { border-radius: 12px; }', '  h1 { color: navy; }']
};

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · НОВОЕ: вписать height в готовое правило полки — карточки сами вытянутся по поперечной оси (рамка в строке).
  // flex у полки — «из старой папки» (given). Высота у самих карточек не подходит: цель — понять, что тянет их полка.
  (pk) => cpTask(1, {
    kind: 'write-declaration', given: ['.javon { display: flex; }'], code0: '.javon {\n  \n}', answer: '.javon {\n  height: 150px;\n}',
    page: p10Page(P10.posters, [P10.mars, P10.jup, P10.sat]),
    goal: (D) => {
      if (p10Tall(D, '.javon', 150)) return null;
      if (D.val('.karta', 'height') && !D.val('.javon', 'height')) return C.t1.child;
      return D.val('.javon', 'height') ? C.t1.small : C.t1.no;
    },
    sample: ['.stend {', '  height: 200px;', '}'],
    drill: { page: p10Page(P10.ice, [P10.uran, P10.nept]), code0: '.javon {\n  \n}', answer: '.javon {\n  height: 120px;\n}',
      goal: (D) => (p10Tall(D, '.javon') ? null : C.t1.drillNo) }
  }),
  // Т2 · НОВОЕ: в черновике есть flex-direction, но нет display: flex — направление не работает, планеты стоят друг под другом.
  // Найти, чего не хватает, и дописать (обычный редактор: правка в нескольких строках). Дополнительная — то же с column-reverse.
  (pk) => cpTask(2, {
    kind: 'fix', code0: '.javon {\n  flex-direction: row-reverse;\n}', answer: '.javon {\n  display: flex;\n  flex-direction: row-reverse;\n}',
    page: p10Page(P10.back, [P10.earth, P10.moon, P10.mars]),
    goal: (D) => {
      if (p10D(D, '.javon') !== 'flex') return C.t2.no;
      const d = p10Dir(D, '.javon');
      return d === 'row-reverse' ? null : d === 'row' ? C.t2.row : C.t2.col;
    },
    sample: ['.kema {', '  display: flex;', '  flex-direction: column-reverse;', '}'],
    drill: { single: true, slot: false, page: p10Page(P10.lift, [P10.fl1, P10.fl2, P10.fl3]), code0: '.javon { flex-direction: column-reverse; }',
      answer: '.javon { display: flex; flex-direction: column-reverse; }',
      goal: (D) => (p10D(D, '.javon') === 'flex' && p10Dir(D, '.javon') === 'column-reverse' ? null : C.t2.drillNo) }
  }),
  // Т3 · найти и починить две поломки урока: flexbox вместо flex и colum (прежнее Т4). Звёзды — span: пока полка не flex,
  // они стоят в строку; после починки — столбиком (разница видна). Дополнительная — flex у карточек-детей.
  (pk) => cpTask(3, {
    kind: 'fix', code0: '.javon {\n  display: flexbox;\n  flex-direction: colum;\n}',
    answer: '.javon {\n  display: flex;\n  flex-direction: column;\n}',
    page: p10Chips(P10.bright, [P10.s1, P10.s2, P10.s3]),
    goal: (D) => (p10D(D, '.javon') !== 'flex' ? C.t3.no : p10Dir(D, '.javon') === 'column' ? null : C.t3.dir),
    sample: ['.ustun {', '  display: flex;', '  flex-direction: column;', '}'],
    drill: { single: true, page: p10Page(P10.planets, [P10.jup, P10.sat], 'qator'), code0: '.karta { display: flex; }', answer: '.qator { display: flex; }',
      htmlAid: (pk2) => ['<div class="qator">', '  <div class="karta">' + pk2(P10.jup) + '</div>', '  <div class="karta">' + pk2(P10.sat) + '</div>', '</div>'],
      goal: (D) => (p10D(D, '.qator') === 'flex' ? null : C.t3.drillNo) }
  }),
  // Т4 · своя вселенная: полка flex, своё направление, цвет карточек (прежнее Т5).
  (pk, store) => cpTask(4, {
    kind: 'own-page', big: true, code0: '',
    answer: '.javon {\n  display: flex;\n  flex-direction: row-reverse;\n}\n.karta { background-color: gold; }',
    page: p10Page(P10.mine, [P10.earth, P10.mars, P10.sat]),
    list: [
      { t: L3(".javon: display flex", '.javon: display flex', '.javon: display flex'), ok: (D) => p10D(D, '.javon') === 'flex' },
      { t: L3(".javon: yo'nalish", '.javon: направление', '.javon: direction'), ok: (D) => p10Has(D, '.javon', 'flex-direction') },
      { t: L3(".karta: fon rangi", '.karta: цвет фона', '.karta: background color'), ok: (D) => p10Has(D, '.karta', 'background-color') }
    ],
    goal: (D) => {
      if (p10D(D, '.javon') !== 'flex') return p10D(D, '.karta') === 'flex' ? C.t4.child : C.t4.needFlex;
      if (!p10Has(D, '.javon', 'flex-direction')) return C.t4.needDir;
      if (!p10Has(D, '.karta', 'background-color')) return C.t4.needBg;
      return null;
    },
    sample: ['.javon {', '  display: flex;', '  flex-direction: column-reverse;', '}', '.karta { background-color: pink; }'],
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Yangi sahifalar", 'Новые страницы', 'New pages'),
    say: L3("Yangi sahifalar uchun sayyoralar plakatini yasamoqchiman: kartochkalar baland bo'lsin. Hozir esa ular kalta turibdi, ko'ryapsizmi? Bir narsani bilgim kelyapti: javonning o'ziga height berib qo'ysam, ichidagi kartochkalar nima qiladi, joyida qoladimi yoki cho'ziladimi? Sizningcha-chi? Shu orada saytni yangilash vaqti ham keldi. «Yangilash»ni bosing!",
      'Для новых страниц я хочу сделать плакаты с планетами: пусть карточки будут высокими. Сейчас они низкие, видишь? Мне интересно: если дать height самой полке, что сделают карточки внутри, останутся на месте или вытянутся? Как думаешь? А тем временем пора обновить сайт. Нажми «Обновить»!',
      'I want to make planet posters for the new pages: the cards should be tall. Right now they’re short, see? I’m curious: if I give height to the shelf itself, what will the cards inside do, stay as they are or stretch? What do you think? Meanwhile, it’s time to update the site. Tap “Refresh”!'),
    broke: L3("CSS yana o'chdi: kartochkalar ustma-ust yig'ilib, yorliqlar ham so'ngan. Lekin bu safar men tayyorman.",
      'CSS снова стёрся: карточки сложились стопкой, вкладки погасли. Но на этот раз я готов.',
      'The CSS is gone again: the cards piled up and the tabs went dark. But this time I’m ready.'),
    done: L3("Eski papkamda qoralamalar saqlanib qolgan: ba'zilari to'liq emas, ba'zilarida nimadir buzilgan. Ularni bittalab tuzatamiz. Oldin savolimga javob topamiz: javonga height beramiz-da, kartochkalar nima qilishini ko'ramiz. Eng oxirgi sahifa esa butunlay sizniki.",
      'В старой папке остались черновики: какие-то неполные, а в каких-то что-то сломано. Исправим их по одному. Сначала найдём ответ на мой вопрос: дадим полке height и посмотрим, что сделают карточки. А последняя страница целиком твоя.',
      'The old folder still has drafts: some are incomplete, and some have something broken. We’ll fix them one by one. First the answer to my question: we’ll give the shelf height and see what the cards do. And the last page is all yours.'),
    ask: L3("Saytni yangilang", 'Обнови сайт', 'Refresh the site'),
    askDone: L3("Qoralamalarni tuzatamiz, o'z koinotingizni yig'amiz", 'Починим черновики и соберём твою вселенную', 'Let’s fix the drafts and build your universe')
  },
  t1: {
    eyebrow: L3("Plakatlar", 'Плакаты', 'Posters'),
    say: L3("Mana, savolimning javobini topadigan payt keldi. Plakatlar sahifasida javon allaqachon flex: eski papkadan shu qoida saqlanib qolgan. Kartochkalarga tegmaymiz, javonning o'ziga height beramiz: yuz ellik piksel. Buni qoida ichiga yozing-da, kartochkalar nima qilishini kuzating.",
      'Вот и время найти ответ на мой вопрос. На странице плакатов полка уже flex: это правило уцелело в старой папке. Карточек не трогаем, даём height самой полке: сто пятьдесят пикселей. Впиши это в правило и смотри, что сделают карточки.',
      'Now it’s time to find the answer to my question. On the posters page the shelf is already flex: that rule survived in the old folder. We won’t touch the cards, we give height to the shelf itself: one hundred fifty pixels. Write this in the rule and watch what the cards do.'),
    ask: L3("Plakatlar baland bo'lsin: javon balandligi 150px", 'Сделай плакаты высокими: высота полки 150px', 'Make the posters tall: the shelf’s height is 150px'),
    ok: L3("Savolimga javob topildi: kartochkalar javonning bo'yiga o'zlari cho'zildi! Buni ko'ndalang o'q qildi, ularga alohida hech narsa yozmadik.",
      'Ответ на мой вопрос нашёлся: карточки сами вытянулись на всю высоту полки! Это сделала поперечная ось, а им мы ничего отдельно не писали.',
      'The answer to my question is in: the cards stretched to the shelf’s height by themselves! The cross axis did it, and we wrote nothing for the cards separately.'),
    hints: [
      L3("Kartochkalar nega kalta? Ularni cho'zadigan joy yo'q. Ular qaysi quti ichida turibdi? O'sha qutini baland qilsak-chi?",
        'Почему карточки низкие? Их некому растянуть. В какой коробке они лежат? А если сделать высокой её?',
        'Why are the cards short? There’s nothing to stretch them. Which box do they sit in? What if we make that box tall?'),
      L3("Javon qoidasining ichiga height yozing, qiymati yuz ellik piksel bo'ladi. Kartochkalarni cho'zishni flex o'zi bajaradi.",
        'Впиши в правило полки height, значение — сто пятьдесят пикселей. Растянуть карточки flex сделает сам.',
        'Write height in the shelf rule, the value is one hundred fifty pixels. Flex will stretch the cards by itself.'),
      L3("Balandlik cho'ziladigan narsaga emas, uni o'rab turgan qutiga beriladi. Pastdagi qoida shunday yozilgan, javon uchun ham xuddi shunday yozing-da, «Tekshirish»ni bosing.",
        'Высоту дают не тому, что растягивается, а коробке вокруг него. Правило под кодом записано так же, напиши такое для полки и нажми «Проверить».',
        'Height goes not to the thing that stretches but to the box around it. The rule under the code is written the same way, write one for the shelf and tap Check.')
    ],
    no: L3("Hechqisi yo'q, kartochkalar hali kalta turibdi. Ularni cho'zish uchun javonning o'ziga height kerak.",
      'Ничего страшного, карточки пока низкие. Чтобы их вытянуть, нужен height у самой полки.',
      'No worries, the cards are still short. To stretch them the shelf itself needs height.'),
    small: L3("height yozildi, lekin balandlik boshqacha chiqdi. Vazifada javon balandligi yuz ellik piksel bo'lishi kerak.",
      'height написан, но высота получилась другой. В задании высота полки — сто пятьдесят пикселей.',
      'height is written, but the height came out different. In the task the shelf’s height is one hundred fifty pixels.'),
    child: L3("height kartochkalarning o'ziga yozilibdi. Bu safar uni javonga bering: kartochkalarni flex o'zi cho'zadi.",
      'height написан самим карточкам. На этот раз дай его полке: карточки растянет сам flex.',
      'height went on the cards themselves. This time give it to the shelf: flex will stretch the cards.'),
    drill: L3("endi muz gigantlari plakati ham baland bo'lsin", 'теперь пусть и плакат ледяных гигантов будет высоким', 'now make the ice giants poster tall too'),
    drillNo: L3("Muz gigantlari hali kalta. Ularni cho'zish kerak bo'lsa, qaysi qutiga height beramiz, esingizdami?",
      'Ледяные гиганты пока низкие. Если их нужно вытянуть, какой коробке мы даём height, помнишь?',
      'The ice giants are still short. To stretch them, which box do we give height to, remember?')
  },
  t2: {
    eyebrow: L3("Qaytish", 'Возвращение', 'Return'),
    say: L3("Qaytish sahifasida sayyoralar Yerdan Marsga ketgan tartibda yozilgan, qaytishda esa tartib teskari bo'lishi kerak. Shuning uchun eski papkada qoralama yozib qo'ygandim: unda yo'nalish bor. Lekin sayyoralar baribir biri ostida biri turibdi, nega, tushunmayapman! Qoralamani tuzatib bering: yo'l Marsdan Yergacha tizilsin.",
      'На странице возвращения планеты записаны в порядке пути от Земли к Марсу, а на обратном пути порядок должен быть обратным. Для этого я написал в старой папке черновик, и в нём есть направление. Но планеты всё равно стоят друг под другом, и я не понимаю почему! Исправь черновик: пусть путь идёт от Марса к Земле.',
      'On the return page the planets are written in the order of the trip from Earth to Mars, and on the way back the order must be reversed. For that I wrote a draft in the old folder, and it has a direction. But the planets still stand one under another, and I don’t understand why! Fix the draft: let the way go from Mars to Earth.'),
    ask: L3("Qaytish yo'li Marsdan boshlansin", 'Пусть обратный путь начинается с Марса', 'Let the way back start from Mars'),
    ok: L3("Topdingiz-ku! Qoralamada display flex yo'q ekan, yo'nalish esa usiz ishlamaydi. Endi qaytish yo'li Marsdan boshlandi.",
      'Нашлось! В черновике не было display flex, а направление без него не работает. Теперь путь домой начинается с Марса.',
      'You found it! The draft had no display flex, and the direction doesn’t work without it. Now the way home starts from Mars.'),
    hints: [
      L3("Qoidada yo'nalish bor, sahifada esa hech narsa o'zgarmagan. Yo'nalish qaysi qutida ishlay oladi, esingizdami?",
        'В правиле есть направление, а на странице ничего не изменилось. В какой коробке направление вообще работает, помнишь?',
        'The rule has a direction, but nothing changed on the page. In which box does a direction work at all, remember?'),
      L3("flex-direction faqat flex qutida ishlaydi. Javon esa hali oddiy quti: unga display flex yetishmayapti.",
        'flex-direction работает только во flex-коробке. А полка пока обычная коробка: ей не хватает display flex.',
        'flex-direction only works in a flex box. And the shelf is still an ordinary box: it lacks display flex.'),
      L3("Qoida ichida flex-direction qatorining ustiga yangi qator oching-da, unga display flex yozing. Keyin «Tekshirish»ni bosing.",
        'Открой в правиле новую строку над flex-direction и впиши в неё display flex. Потом нажми «Проверить».',
        'Open a new line in the rule above flex-direction and write display flex in it. Then tap Check.')
    ],
    row: L3("Endi sayyoralar qatorda, lekin Yer hali eng chapda. Qatorni teskari qilsangiz, Mars birinchi bo'ladi.",
      'Теперь планеты в ряд, но Земля пока крайняя слева. Если перевернуть ряд, первым будет Марс.',
      'Now the planets are in a row, but Earth is still at the far left. Reverse the row and Mars comes first.'),
    col: L3("Sayyoralar ustunga tizildi, yo'lni esa qatorda ko'rsatamiz, faqat teskari tomonga.",
      'Планеты встали столбиком, а путь мы показываем в ряд, только в обратную сторону.',
      'The planets formed a column, but we show the way in a row, just the other way round.'),
    no: L3("Qarang: sayyoralar hali ustma-ust turibdi. Qoidada javonni flex qutiga aylantiradigan qator bormi?",
      'Смотри: планеты пока друг на друге. Есть ли в правиле строка, которая превращает полку во flex-коробку?',
      'Look: the planets are still stacked. Is there a line in the rule that turns the shelf into a flex box?'),
    drill: L3("endi liftda qavatlar pastdan tepaga tizilsin: qoralamani tuzating", 'теперь пусть этажи лифта идут снизу вверх: исправь черновик', 'now let the elevator floors go from the bottom up: fix the draft'),
    drillNo: L3("Qavatlar hali pastdan boshlanmadi. Yo'nalish yozilgan, unga qaysi qator yetishmayotganini o'ylab ko'ring-chi.",
      'Этажи пока не идут снизу. Направление написано, а какой строки ему не хватает, подумай.',
      'The floors don’t start from the bottom yet. The direction is written, and think about which line it lacks.')
  },
  t3: {
    eyebrow: L3("Yulduzlar", 'Звёзды', 'Stars'),
    say: L3("Endi eng yorqin yulduzlarga o'tamiz. Telefonda ular o'rinlari tartibida ustun bo'lib turishi kerak, chunki birinchi o'rin eng tepada bo'ladi. Bu qoralamani yulduzlarga tikilib turib yozgandim, shoshib, ikki joyni buzib qo'yibman. Shuning uchun yulduzlar yonma-yon turibdi. Ikkalasini ham topib, tuzatib bering.",
      'Теперь самые яркие звёзды. На телефоне они должны стоять столбиком по местам, потому что первое место — самое верхнее. Этот черновик я писал, засмотревшись на звёзды, и в спешке сломал два места. Поэтому звёзды стоят рядом. Найди обе поломки и исправь.',
      'Now the brightest stars. On a phone they should stand in a column in order of their places, because first place is the topmost. I wrote this draft staring at the stars, and in a hurry I broke two spots. That’s why the stars sit side by side. Find both and fix them.'),
    ask: L3("Ikkita buzilgan joyni toping va tuzating", 'Найди и почини две поломки', 'Find and fix the two broken spots'),
    ok: L3("Yulduzlar saf tortdi! Birinchi o'rin eng tepada, qolganlari uning ostida.",
      'Звёзды выстроились! Первое место наверху, остальные под ним.',
      'The stars lined up! First place is on top, the rest under it.'),
    hints: [
      L3("Ikkala qiymatni darsdagi so'zlar bilan solishtiring: hammasi aynan o'shandaymi?",
        'Сравни оба значения со словами из урока: всё ли совпадает?',
        'Compare both values with the words from the lesson: does everything match?'),
      L3("display uchun flexbox degan qiymat yo'q, bor-yo'g'i flex. column so'zida esa oxirgi harf tushib qolgan.",
        'У display нет значения flexbox, есть просто flex. А в слове column пропала последняя буква.',
        'display has no value flexbox, just flex. And the word column is missing its last letter.'),
      L3("Pastdagi qoida to'g'ri yozilgan: flex va column so'zlariga qarang. O'zingizdagi ikki so'zni ular bilan solishtirib tuzating-da, «Tekshirish»ni bosing.",
        'Правило под кодом записано верно: посмотри на слова flex и column. Сверь с ними два своих слова, исправь и нажми «Проверить».',
        'The rule under the code is written correctly: look at the words flex and column. Compare your two words with them, fix them and tap Check.')
    ],
    no: L3("Javon hali flex emas, yo'nalish esa faqat flex qutida ishlaydi. display qatoridagi so'zni qayta o'qib chiqing.",
      'Полка пока не flex, а направление работает только во flex-коробке. Прочитай ещё раз слово в строке display.',
      'The shelf isn’t flex yet, and the direction only works in a flex box. Read the word in the display line once more.'),
    dir: L3("Flex yozildi, yulduzlar esa hali tepadan pastga o'rin tartibida turmayapti. Bunday ustunni column beradi.",
      'Flex написан, а звёзды пока не стоят сверху вниз по местам. Такой столбик даёт column.',
      'Flex is written, but the stars don’t stand top to bottom in order of places yet. Such a column comes from column.'),
    drill: L3("endi ulkan sayyoralar qoidasini tuzating", 'теперь почини правило для планет-гигантов', 'now fix the rule for the giant planets'),
    drillNo: L3("Sayyoralar qatorga tizilmadi: flex bolalarga yozilgan-ku. Uni bolalarni o'rab turgan qutiga yozing, uning klassi pastdagi HTML kodida turibdi.",
      'Планеты не встали в ряд: flex написан детям. Напиши его коробке, которая их окружает, её класс виден в HTML внизу.',
      'The planets didn’t line up in a row: flex went on the children. Write it on the box that wraps them, its class is in the HTML below.')
  },
  t4: {
    eyebrow: L3("Mening koinotim", 'Моя вселенная', 'My universe'),
    say: L3("Plakatlar, qaytish yo'li va yulduzlar orqada qoldi. Endi o'zingizning koinotingiz qanday bo'ladi? Javonni flex qiling, sayyoralar qaysi tomonga tizilishini o'zingiz tanlang, kartochkalarga esa fon rangini bering. Klasslarning nomi oyna ostidagi ro'yxatda yozilgan, tayyor bo'lgan narsalar esa o'sha yerda yonib boradi.",
      'Плакаты, обратный путь и звёзды остались позади. А какой будет твоя вселенная? Сделай полку flex, выбери, в какую сторону выстроятся планеты, и дай карточкам цвет фона. Названия классов написаны в списке под окном, и там же загорается всё, что уже готово.',
      'The posters, the way back and the stars are behind you. And what will your universe be like? Make the shelf flex, choose which way the planets line up, and give the cards a background color. The class names are written in the list under the window, and that’s where everything that’s ready lights up.'),
    ask: L3("Javonni flex qiling, yo'nalish va rang tanlang", 'Сделай полку flex, выбери направление и цвет', 'Make the shelf flex, pick a direction and a color'),
    ok: L3("Mana sizning koinotingiz! Sayyoralar o'zingiz tanlagan tomonga tizilib, o'zingiz bergan rangga kirdi.",
      'Вот твоя вселенная! Планеты выстроились в выбранную тобой сторону и окрасились в цвет, который ты дал.',
      'Here’s your universe! The planets lined up the way you chose and took the color you gave.'),
    hints: [
      L3("Koinotingizga ikkita qoida kerak: biri javon uchun, biri kartochkalar uchun.",
        'Нужны два правила: одно для полки, другое для карточек.',
        'You need two rules: one for the shelf, one for the cards.'),
      L3("Javonga display flex bilan flex-direction yozasiz: row, column yoki ularning teskarisi. Kartochkalarga esa background-color kerak.",
        'Полке — display flex и flex-direction: row, column или обратные. А карточкам — background-color.',
        'The shelf gets display flex and flex-direction: row, column or their reverses. The cards get background-color.'),
      L3("Kod ostida boshqa koinotning qoidalari turibdi. O'zingizniki qanday bo'lsin: sayyoralar qaysi tomonga tizilsin va qaysi rang yoqadi? Tanlab yozing-da, «Tekshirish»ni bosing.",
        'Под кодом правила чужой вселенной. А какой будет твоя: в какую сторону выстроятся планеты и какой цвет тебе нравится? Выбери, напиши и нажми «Проверить».',
        'Under the code are the rules of another universe. What will yours be like: which way do the planets line up and which color do you like? Pick, write and tap Check.')
    ],
    needFlex: L3("Hozircha tizilish yo'q: javon klassiga display flex yozing.", 'Пока ничего не выстраивается: напиши для класса javon display flex.', 'Nothing lines up yet: write display flex for the javon class.'),
    child: L3("flex kartochkalarga yozilibdi, uning joyi esa ota qutida, javonda.", 'flex написан карточкам, а его пишут родителю — полке.', 'flex went on the cards, but it goes on the parent: the shelf.'),
    needDir: L3("Sayyoralar qaysi tomonga ketadi? Yo'nalishni tanlang: javonga flex-direction yozing.", 'Выбери направление: напиши полке flex-direction.', 'Pick a direction: write flex-direction for the shelf.'),
    needBg: L3("Endi kartochkalarni bo'yang: karta klassiga background-color yozing.", 'Дай карточкам цвет: напиши для класса karta background-color.', 'Give the cards a color: write background-color for the karta class.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Koinot yana joyida! Esingizdami, javonga height berib qo'ysam, kartochkalar nima qiladi, deb so'ragandim? Javob mana bu: ular javonning bo'yiga o'zlari cho'zildi.",
        'Вселенная снова в порядке! Помнишь, я спрашивал: что сделают карточки, если дать полке height? Ответ вот он: они сами вытянулись на высоту полки.',
        'The universe is in order again! Remember, I asked what the cards would do if the shelf got height? Here’s the answer: they stretched to the shelf’s height by themselves.') },
      { k: 'a', text: L3("Plakatlarda balandlikni faqat javonga berdingiz, kartochkalarni esa ko'ndalang o'q cho'zdi.",
        'У плакатов высота дана только полке, а карточки вытянула поперечная ось.',
        'On the posters only the shelf got the height, and the cross axis stretched the cards.') },
      { k: 'b', text: L3("Qaytish sahifasida yo'nalish ishlamay turgan edi, chunki javonga display flex yetishmasdi. Flex bo'lmasa, yo'nalish ham bo'lmaydi.",
        'На обратном пути направление не работало: полке не хватало display flex. Нет flex — нет и направления.',
        'On the way back the direction wasn’t working: the shelf lacked display flex. No flex, no direction.') },
      { k: 'c', text: L3("Yulduzlarda flexbox so'zidagi ortiqcha box ketdi, column so'ziga esa tushib qolgan harf qaytdi.",
        'У звёзд лишнее box из flexbox ушло, а в слове column вернулась потерянная буква.',
        'On the stars the extra box left flexbox, and the lost letter came back to column.') },
      { k: 'd', text: L3("Oxirgi sahifada koinotni boshidan oxirigacha o'zingiz yig'dingiz: javon, yo'nalish va ranglar sizniki.",
        'На последней странице вселенная целиком твоя: полка, направление и цвета выбраны тобой.',
        'On the last page the universe is all yours: the shelf, the direction and the colors were your choice.') },
      { k: null, text: L3("Keyingi darsda kartochkalarni o'qlar bo'ylab tekislashni o'rganamiz: o'rtaga yig'amiz, chetlarga yoyamiz. Kosmik saytim endi sizning qo'lingizda!",
        'На следующем уроке научимся выравнивать карточки вдоль осей: собирать по центру и разводить к краям. Мой космический сайт теперь в твоих руках!',
        'In the next lesson we’ll learn to align the cards along the axes: gather them in the middle and spread them to the edges. My space site is in your hands now!') }
    ],
    roles: {
      a: L3("balandlik: ko'ndalang o'q", 'высота: поперечная ось', 'height: the cross axis'),
      b: L3("flex bo'lmasa, yo'nalish yo'q", 'нет flex — нет направления', 'no flex, no direction'),
      c: L3("tuzatish: flex va column", 'починка: flex и column', 'fixing: flex and column'),
      d: L3("o'z koinotingiz", 'своя вселенная', 'your own universe')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});
