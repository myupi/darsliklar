// Практика 5 «Карточки роботов», ЧАСТЬ 1: card и card-body (tools/bsp/build-parts.mjs, 29.11.2026).
// Тема — часть 1 урока 5 (tools/qism/conf-bootstrap/05.mjs): из чего карточка (card, card-img-top, card-body), пример с
// сайта, своё фото, текст и кнопка. Цвет карточки (theme-*, card-subtle) и ряд карточек — часть 2.
// Хук — прежний (у тегов пропали слова card). Задания: т1 НОВОЕ — рамка: card в пустой class у section; т2 прежнее —
// card-body в пустой class; т3 прежнее — карточка с сайта: src, имя, описание, кнопка (доп. задача — новое: фото robot2.jpg
// вместо «...»; прежняя доп. про theme-warning — это часть 2); т4 НОВОЕ — две поломки сверкой с примером сайта и списком
// файлов: robot1.png вместо robot1.jpg (фото не грузится), у внутреннего div card-text вместо card-body (текст у краёв). Вывод E1 — карточка т4.

Object.assign(P5, {
  t4p1: L3("Kichkintoy", 'Малыш', 'Tiny'),
  n4: L3("Kichkintoy", 'Малыш', 'Tiny'), d4: L3("Musiqaga raqs tushadi.", 'Танцует под музыку.', 'Dances to music.')
});

// Четыре страницы части 1: три робота (прежние) и новичок кружка.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'leaf', c: '#0FA38E', name: P5.t1, file: 'chaqqon.html' },
  { ico: 'star', c: '#7C5CFA', name: P5.t2, file: 'aqlli.html' },
  { ico: 'rocket', c: '#FA4F28', name: P5.t3, file: 'kuchli.html' },
  { ico: 'music', c: '#F59E0B', name: P5.t4p1, file: 'kichkintoy.html' }
);
// Страница вывода части 1 — карточка Kichkintoy из т4 (без цвета и ряда: это часть 2).
PR.ownVw = 600;
PR.ownDefault = (pk) => P5_PRE.concat([p5Ind(p5Card(pk, P5.n4, P5.d4, { src: 'robot1.jpg' }), '  '), '</body>']).join('\n');
const P5A_DOCS_FIX = { page: L3("Components · Card", 'Components · Card', 'Components · Card'), items: [
  { k: 'card', title: 'Card · HTML', code: P5_SITE }, P5_FILES_CHIPS
] };
const T2_P5 = PR.tasks[1];
PR.tasks.splice(0, PR.tasks.length,
  // Т1 · НОВОЕ: у карточки нет рамки — card в пустой class тега section.
  (pk) => bpTask(1, {
    kind: 'write-class', vw: 600, pre: P5_PRE, post: P5_POST,
    code0: p5Ind(p5Card(pk, P5.n1, P5.d1, { card: '' }), '  '), answer: p5Ind(p5Card(pk, P5.n1, P5.d1, {}), '  '),
    goal: (D) => (D.q('section.card') ? null : C.t1.no),
    sample: ['<img src="robot2.jpg" class="card-img-top" alt="Robot">'],
    drill: { code0: p5Ind(p5Card(pk, P5.n3, P5.d3, { src: 'robot3.jpg', card: '' }), '  '), answer: p5Ind(p5Card(pk, P5.n3, P5.d3, { src: 'robot3.jpg' }), '  '),
      goal: (D) => (D.q('section.card') ? null : C.t1.drillNo) }
  }),
  // Т2 · прежнее: card-body в пустой class внутреннего div.
  T2_P5,
  // Т3 · прежнее: карточка с сайта — фото robot3.jpg, имя, описание, надпись кнопки. Доп. задача — фото robot2.jpg вместо «...».
  (pk) => bpTask(3, {
    kind: 'copy-adapt', vw: 600, pre: P5_PRE, post: P5_POST, docs: () => P5_DOCS_CARD,
    code0: '', answer: p5Card(pk, P5.n3, P5.d3, { src: 'robot3.jpg' }).replace('max-width: 240px', 'max-width: 320px'),
    goal: (D) => {
      const c = D.q('.card');
      if (!c) return C.t3.noCard;
      if (p5Broken(c.querySelector('img'))) return C.t3.src;
      if (c.textContent.indexOf(P5_T) >= 0) return C.t3.title;
      if (c.textContent.indexOf('Some quick example') >= 0) return C.t3.text;
      if (c.textContent.indexOf(P5_B) >= 0) return C.t3.btn;
      return null;
    },
    sample: ['<img src="robot1.jpg" class="card-img-top" alt="Robot">', '<h4 class="card-title">…</h4>'],
    drill: { code0: p5Card(pk, P5.n2, P5.d2, { src: '...' }), answer: p5Card(pk, P5.n2, P5.d2, { src: 'robot2.jpg' }),
      goal: (D) => { const im = D.q('.card img'); return im && !p5Broken(im) && /robot2\.jpg/.test(im.getAttribute('src') || '') ? null : C.t3.drillNo; } }
  }),
  // Т4 · НОВОЕ: две поломки — robot1.png вместо robot1.jpg (фото не грузится), у внутреннего div card-text вместо card-body.
  (pk, store) => bpTask(4, {
    kind: 'fix', vw: 600, pre: P5_PRE, post: P5_POST, docs: () => P5A_DOCS_FIX,
    code0: p5Ind(p5Card(pk, P5.n4, P5.d4, { src: 'robot1.png', body: 'card-text' }), '  '),
    answer: p5Ind(p5Card(pk, P5.n4, P5.d4, { src: 'robot1.jpg' }), '  '),
    goal: (D) => {
      const c = D.q('.card');
      if (!c) return C.t4.noCard;
      if (p5Broken(c.querySelector('img'))) return C.t4.img;
      return D.q('.card > .card-body') ? null : C.t4.body;
    },
    sample: ['<img src="robot3.jpg" class="card-img-top" alt="Robot">', '<div class="card-body">'],
    drill: { code0: p5Ind(p5Card(pk, P5.n1, P5.d1, { src: 'robot1.jpg', card: 'cards' }), '  '), answer: p5Ind(p5Card(pk, P5.n1, P5.d1, { src: 'robot1.jpg' }), '  '),
      goal: (D) => (D.q('section.card') ? null : C.t4.drillNo) },
    onSolved: (st) => store.set('myDoc', P5_PRE.concat([st.code.replace(/\s+$/, ''), '</body>']).join('\n'))
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: kartochka rangi va qatori", 'Следующий урок: цвет и ряд карточек', 'Next lesson: card color and a row of cards')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, фразы целей, drillNo, e1.say; печатаются: eyebrow, ask, roles. ──
Object.assign(C.s1, {
  say: L3("Salom! Bu sahifada to'garagimiz robotlari yashaydi. Har bir robotning o'z kartochkasi bor: rasm, ism, qisqa ta'rif va tugma. Saytda to'rtta sahifa bor, har birida bitta robot. Hozir saytni yangilayman, qani, nima bo'larkin? «Yangilash»ni bosing-chi!",
    'Привет! На этой странице живут роботы нашего кружка. У каждого робота своя карточка: фото, имя, короткое описание и кнопка. На сайте четыре страницы, на каждой по роботу. Сейчас я обновлю сайт, посмотрим, что будет. Нажми «Обновить».',
    'Hi! Our club’s robots live on this page. Each robot has its own card: a photo, a name, a short description and a button. The site has four pages, one robot on each. I’m about to update the site, let’s see what happens. Tap “Refresh”.'),
  done: L3("Kodga qarang: section, img va div teglarida class yo'q. Kartochkani uchta so'z yig'adi: card ramka beradi, card-img-top rasmni tepaga qo'yadi, card-body esa ichki bo'sh joyni beradi. To'rtta sahifani bittalab tiklaymiz, kodni siz yozasiz.",
    'Посмотри на код: у тегов section, img и div нет class. Карточку собирают три слова: card даёт рамку, card-img-top ставит фото наверх, а card-body даёт отступы внутри. Восстановим четыре страницы по одной, код пишешь ты.',
    'Look at the code: the section, img and div tags have no class. Three words build a card: card gives the frame, card-img-top puts the photo on top, and card-body adds the inner space. Let’s restore four pages one by one, and you write the code.'),
  askDone: L3("To'rtta sahifadagi kartochkalarni tiklaymiz", 'Восстановим карточки на четырёх страницах', 'Let’s restore the cards on four pages')
});
C.t1 = {
  eyebrow: L3("Chaqqon", 'Шустрик', 'Speedy'),
  say: L3("Birinchi sahifa: Yashil chaqqon. Qarang-chi, rasm ham, matn ham joyida turibdi, lekin atrofida ramka yo'q: kartochkaga emas, sahifada sochilgan bo'laklarga o'xshaydi. Ramkani qaysi so'z berardi? Butun kartochkani o'rab turgan section tegining class qiymati bo'm-bo'sh, o'sha so'zni shu yerga yozing.",
    'Первая страница: Зелёный шустрик. Смотри, фото и текст на месте, но вокруг нет рамки: не карточка, а кусочки, рассыпанные по странице. Какое слово давало рамку? У тега section, который обнимает всю карточку, пустой class — впиши туда это слово.',
    'The first page is Green Speedy. Look, the photo and the text are in place, but there’s no frame around them: it looks like pieces scattered on the page, not a card. Which word gave the frame? The section tag around the whole card has an empty class, write that word there.'),
  ask: L3("Kartochkaga ramka bering", 'Дай карточке рамку', 'Give the card a frame'),
  ok: L3("Zo'r! Ramka paydo bo'ldi: rasm va matn bitta kartochkaga yig'ildi.", 'Здорово! Появилась рамка: фото и текст собрались в одну карточку.', 'Great! The frame appeared: the photo and the text came together in one card.'),
  hints: [
    L3("Kartochkani o'rab turgan eng tashqi tegga qarang: section tegining class qiymati bo'm-bo'sh. Darsda ramkani qaysi so'z berardi?", 'Посмотри на самый внешний тег карточки: у section пустой class. Какое слово на уроке давало рамку?', 'Look at the outermost tag of the card: the section tag’s class is empty. Which word gave the frame in the lesson?'),
    L3("Ramkani card so'zining o'zi beradi. Bo'sh class ichiga card deb yozing.", 'Рамку даёт само слово card. Впиши card в пустой class.', 'The word card itself gives the frame. Write card in the empty class.'),
    L3("Kod ostidagi namunada img tegining class qiymatiga card-img-top yozilgan. Ramka so'zi ham xuddi shunday qo'shtirnoq ichiga yoziladi, faqat section tegiga.", 'В образце под кодом у тега img в class написано card-img-top. Слово рамки пишется так же, в кавычки, только тегу section.', 'In the example under the code, the img tag’s class says card-img-top. The frame word goes inside the quotes the same way, only on the section tag.')
  ],
  no: L3("Oz qoldi! Ramka hali chiqmadi: section tegiga card so'zi kerak.", 'Почти! Рамки ещё нет: тегу section нужно слово card.', 'Almost! There’s no frame yet: the section tag needs the word card.'),
  drill: L3("endi Kuchli kartochkasiga ham ramka bering", 'теперь дай рамку и карточке Силача', 'now give Strongman’s card a frame too'),
  drillNo: L3("Kuchli kartochkasida ham section tegining class qiymati bo'sh qolibdi. Unga card so'zini yozing.", 'У карточки Силача у section тоже пустой class. Впиши туда card.', 'Strongman’s card also has an empty class on the section tag. Write card there.')
};
C.t2.say = L3("Ramka qaytdi! Endi ikkinchi sahifa: Binafsha aqlli. Bu kartochkada matn chetlarga yopishib qolibdi. Darsdagi topishmoq esingizdami? Kartochkani ikkita so'z ushlab turadi: biri tashqi ramka, ikkinchisi ichki bo'sh joy. Ism, ta'rif va tugmani o'rab turgan div tegiga kerakli so'zni yozing.",
  'Рамка вернулась! Теперь вторая страница: Фиолетовый умник. Здесь текст в карточке прилип к краям. Помнишь загадку урока? Карточку держат два слова: одно — внешняя рамка, второе — отступы внутри. Впиши нужное слово тегу div, который обнимает имя, описание и кнопку.',
  'The frame is back! Now the second page: Purple Brain. Here the card’s text is stuck to the edges. Remember the lesson’s riddle? Two words hold a card: one is the outer frame, the other is the inner space. Give the right word to the div around the name, the description and the button.');
C.t2.hints = [C.t2.hints[0], C.t2.hints[1],
  L3("Pastdagi namunada card-body o'z div tegida turibdi va kartochka ichidagi hamma narsani o'rab olgan. Sizning ichki div tegingizga ham xuddi shu so'z kerak.", 'В образце внизу card-body стоит у своего div и обнимает всё, что внутри карточки. Твоему внутреннему div нужно то же слово.', 'In the example below, card-body sits on its own div and wraps everything inside the card. Your inner div needs the same word.')];
Object.assign(C.t3, {
  say: L3("Uchinchi sahifa: To'q sariq kuchli. Bu yerda kartochka umuman yo'q. Bootstrap saytidagi Card sahifasidan misolni nusxalang va qo'ying. Keyin uni moslang: rasm o'rnida uch nuqta turibdi, u yerga robot3.jpg faylini yozing. Ism, ta'rif va tugma yozuvi ham bizning robotimizniki bo'lsin.",
    C.t3.say.ru, C.t3.say.en),
  drill: L3("endi Binafsha aqlli kartochkasiga rasm qo'ying: fayli robot2.jpg", 'теперь поставь фото в карточку Фиолетового умника: файл robot2.jpg', 'now put a photo in Purple Brain’s card: the file is robot2.jpg'),
  drillNo: L3("src atributida hali uch nuqta turibdi. Ularning o'rniga robot2.jpg faylini yozing.", 'Фото ещё не появилось: в src стоят три точки. Вместо них напиши файл robot2.jpg.', 'The photo isn’t showing yet: src has three dots. Write the file robot2.jpg instead of them.')
});
C.t3.hints = [C.t3.hints[0], C.t3.hints[1],
  L3("Namunaga bir qarang-chi: src atributida robot1.jpg, sarlavhada esa robotning ismi turibdi. Siz ham uch nuqta va inglizcha so'zlar o'rniga bizning robotimiznikini yozing.", 'В образце под кодом в src стоит robot1.jpg, а в заголовке — имя робота. Напиши и ты вместо трёх точек и английских слов наше.', 'In the example under the code, src says robot1.jpg and the heading has the robot’s name. Write ours too, instead of the three dots and the English words.')];
C.t4 = {
  eyebrow: L3("Kichkintoy", 'Малыш', 'Tiny'),
  say: L3("To'rtinchi sahifa: Kichkintoy, to'garakdagi eng yangi robot. Uning kartochkasini kecha shoshib yozgandim, endi qarasam, ikki joyi buzilibdi: rasm chiqmayapti, matn esa chetlarga yopishib qolgan. Pastda saytdagi misol va fayllar ro'yxati turibdi. Ularni kodingiz bilan solishtiring-da, ikkala joyni tuzating.",
    'Четвёртая страница: Малыш, самый новый робот кружка. Его карточку я вчера написал в спешке, и в ней две поломки: фото не показывается, а текст прилип к краям. Внизу пример с сайта и список файлов. Сравни их со своим кодом и почини оба места.',
    'The fourth page is Tiny, the newest robot in the club. I wrote its card in a hurry yesterday, and now it has two broken spots: the photo doesn’t show, and the text is stuck to the edges. The site’s example and the file list are below. Compare them with your code and fix both spots.'),
  ask: L3("Rasm chiqsin, matn chetdan uzoqlashsin", 'Пусть фото появится, а текст отойдёт от краёв', 'Make the photo show and move the text off the edges'),
  ok: L3("Mana, tuzaldi! Kichkintoyning kartochkasi saytdagidek chiroyli bo'ldi.", 'Вот это работа! Карточка Малыша стала такой же красивой, как на сайте.', 'Now that’s work! Tiny’s card looks as neat as the one on the site.'),
  hints: [
    L3("Ikki joyga qarang: rasmning src atributidagi fayl nomi va ichki div tegining class qiymati. Fayl nomini pastdagi ro'yxat bilan, class qiymatini esa saytdagi misol bilan solishtiring.", 'Посмотри в два места: имя файла в src у фото и class внутреннего div. Имя файла сравни со списком внизу, а class — с примером с сайта.', 'Look at two places: the file name in the photo’s src and the inner div’s class. Compare the file name with the list below, and the class with the site’s example.'),
    L3("Ro'yxatda robot1.jpg fayli bor, kodda esa oxiri png bo'lib qolibdi: fayl nomi harfma-harf bir xil bo'lishi kerak. Ichki div tegida esa card-text emas, card-body turishi kerak: card-text shunchaki nom, u joy bermaydi.", 'В списке есть файл robot1.jpg, а в коде на конце png: имя файла должно совпадать буква в букву. А у внутреннего div должен стоять card-body, а не card-text: card-text — просто имя, отступов оно не даёт.', 'The list has the file robot1.jpg, but the code ends in png: a file name must match letter for letter. And the inner div needs card-body, not card-text: card-text is just a name and adds no space.'),
    L3("Kod ostida ikkita to'g'ri qator turibdi, faqat rasm fayli boshqa. O'zingizning rasm qatoringizda fayl nomini ro'yxatdagidek yozing, ichki div tegidagi so'zni esa almashtiring.", 'Под кодом две верные строки, только файл фото другой. В своей строке с фото напиши имя файла как в списке, а слово у внутреннего div замени.', 'Under the code there are two correct lines, only the photo file is different. In your photo line, write the file name as in the list, and swap the word on the inner div.')
  ],
  noCard: L3("Sahifada kartochka ko'rinmayapti. section tegida card so'zi turishi kerak.", 'Карточки на странице не видно. У тега section должно быть слово card.', 'The card isn’t visible on the page. The section tag needs the word card.'),
  img: L3("Bunday fayl yo'q ekan: ro'yxatda robot1.jpg turibdi. Fayl nomini harfma-harf shunday yozing.", 'Фото ещё не появилось: такого файла нет. Посмотри в список файлов: там robot1.jpg.', 'The photo still isn’t showing: there’s no such file. Check the file list: it has robot1.jpg.'),
  body: L3("Rasm joyiga tushdi! Endi matn qoldi: ichki div tegiga card-body kerak, card-text esa joy bermaydi.", 'Фото встало на место! Остался текст: внутреннему div нужен card-body, а card-text отступов не даёт.', 'The photo is in place! Now the text: the inner div needs card-body, card-text adds no space.'),
  drill: L3("endi Yashil chaqqon kartochkasidagi ramka so'zini tuzating", 'теперь почини слово рамки у карточки Зелёного шустрика', 'now fix the frame word on Green Speedy’s card'),
  drillNo: L3("Ramka so'zi card bo'ladi, oxirida s harfi yo'q.", 'Слово рамки — card, без буквы s на конце.', 'The frame word is card, with no s at the end.')
};
C.e1 = {
  eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
  say: [
    { k: null, text: L3("Mana, to'rtta robot ham o'z kartochkasiga qaytdi! Ularni bittalab siz yig'dingiz, rahmat!", 'Все четыре робота снова в своих карточках! Ты собрал их по одной, спасибо!', 'All four robots are back in their cards! You put them together one by one, thank you!') },
    { k: 'a', text: L3("Ramkani card so'zi beradi. Usiz rasm ham, matn ham sahifada sochilib yotadi.", 'Рамку даёт слово card. Без него фото и текст рассыпаны по странице.', 'The word card gives the frame. Without it the photo and the text are scattered on the page.') },
    { k: 'b', text: L3("Matnni chetdan card-body uzoqlashtiradi. card-title va card-text esa shunchaki nom, ular joy bermaydi.", 'Текст от краёв отодвигает card-body. А card-title и card-text — просто имена.', 'card-body moves the text off the edges. card-title and card-text are just names.') },
    { k: 'c', text: L3("card-img-top rasmni kartochka tepasiga qo'yadi va uning kengligiga moslaydi.", 'card-img-top ставит фото наверх карточки и подгоняет под её ширину.', 'card-img-top puts the photo on top of the card and fits it to the card’s width.') },
    { k: 'd', text: L3("Saytdan olingan misolni albatta moslaysiz: rasm fayli, ism, ta'rif va tugma yozuvi o'zingizniki bo'ladi.", 'Пример с сайта всегда подгоняешь: файл фото, имя, описание и надпись на кнопке будут твоими.', 'You always adapt an example from the site: the photo file, the name, the description and the button label become yours.') },
    { k: null, text: L3("Hozircha hamma kartochkalar oppoq turibdi. Keyingi darsda ularni bo'yaymiz va qatorga teramiz. Qani, davom etamiz!", 'Пока все карточки белые. На следующем уроке раскрасим их и поставим в ряд. Идём дальше!', 'For now all the cards are white. In the next lesson we’ll color them and line them up. Let’s go on!') }
  ],
  roles: {
    a: L3("card: ramka", 'card: рамка', 'card: the frame'),
    b: L3("card-body: ichki joy", 'card-body: отступы', 'card-body: inner space'),
    c: L3("card-img-top: rasm", 'card-img-top: фото', 'card-img-top: the photo'),
    d: L3("Saytdan olib, moslash", 'С сайта, потом подогнать', 'Copy from the site, then adapt')
  },
  ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
};
delete C.t5;
delete C.fin;

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — карточка Kichkintoy из т4 и её код; плашки за речью.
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
  const own = store.get('myDoc') || PR.ownDefault(pick);
  const keys = Object.keys(c.roles);
  const COLS = ['#FA4F28', '#7C5CFA', '#0FA38E', '#F59E0B'];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finishP1} /></>}>
      <Sheet cls="cp-sheet cp-fin">
        <KzAsk text={c.ask} />
        <div className={'cp-work' + (PR.ownVw ? ' has-phone' : '')}>
          <div className="cp-side">
            <CpBrowser tabs={tabs} cur={3}><BpPage full={own} vw={PR.ownVw} /></CpBrowser>
            <div className="cp-ready"><Icon name="check" size={16} />{pick(UI.workReady)}</div>
          </div>
          <div className="cp-main">
            <CpCode lines={String(own).split('\n')} />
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
