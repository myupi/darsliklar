// Практика 3 «Galereya», ЧАСТЬ 1: картинки — img-fluid и круглые углы (tools/bsp/build-parts.mjs, 29.11.2026).
// Тема — часть 1 урока 3: img-fluid (Bootstrap 6 сам фото не сжимает), углы rounded / rounded-circle / rounded-pill, пример
// Images с сайта. Хук — прежний (у фото пропали классы), тексты — на четыре страницы. Задания: т1 rounded → rounded-circle,
// т2 img-fluid в пустой class (оба — прежние), т3 НОВОЕ — пример Images с сайта: скопировать, вставить, src="..." → robot.jpg,
// добавить rounded; т4 НОВОЕ — альбом: два пустых class (фото команды img-fluid с углами, тренер — круг). Спиннер, заглушка и
// старые имена — часть 2. Вывод E1 — альбом ученика (т4) и умения; дальше — часть 2.

Object.assign(P3, {
  robotsT: L3("Robotlar", 'Роботы', 'Robots'),
  albumT: L3("Albom", 'Альбом', 'Album'),
  albumH: L3("To'garak albomi", 'Альбом кружка', 'Club album')
});

// Четыре страницы части 1: тренер, команда (прежние), роботы и альбом (новые).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'star', c: '#FA4F28', name: P3.coachT, file: 'murabbiy.html' },
  { ico: 'heart', c: '#0FA38E', name: P3.teamT, file: 'jamoa.html' },
  { ico: 'rocket', c: '#7C5CFA', name: P3.robotsT, file: 'robotlar.html' },
  { ico: 'book', c: '#F59E0B', name: P3.albumT, file: 'albom.html' }
);

// Пример с сайта (Content → Images): src="..." — пустое место для своего файла, как в уроке.
const P3_IMG_SITE = '<img src="..." class="img-fluid" alt="...">';
const P3_FILES_CHIPS = { k: 'files', title: L3("Sizning fayllaringiz", 'Твои файлы', 'Your files'), chips: ['robot.jpg', 'murabbiy.jpg', 'jamoa.jpg'], copy: false };
const P3_DOCS_IMG = { page: L3("Content · Images", 'Content · Images', 'Content · Images'), items: [
  { k: 'img', title: 'Responsive images · HTML', code: P3_IMG_SITE }, P3_FILES_CHIPS,
  { k: 'r', title: 'Border radius', chips: P3_RADIUS, copy: false }
] };
const P3_DOCS_ALBUM = { page: L3("Images · Border radius", 'Images · Border radius', 'Images · Border radius'), items: [
  { k: 'img', title: 'Images', chips: ['img-fluid', 'img-thumbnail'], copy: false },
  { k: 'r', title: 'Border radius', chips: P3_RADIUS, copy: false }
] };
const p3Round = (e) => !!e && Array.from(e.classList).some((c) => /^rounded/.test(c));
const p3Dots = (D) => /\ssrc\s*=\s*["']\s*\.\.\.\s*["']/.test(D.full);
// Альбом части 1: фото команды (на весь телефон, с углами) и тренер (круг).
const p3Album = (pk, a, b) => [p3Img('jamoa.jpg', a, 'Jamoa'), '  <p>' + pk(P3.coach) + '</p>', p3Img('murabbiy.jpg', b, 'Murabbiy', ' width="120"')].join('\n');
const p3AlbumDoc = (pk, code) => p3Pre(pk, P3.albumH).concat([String(code).replace(/\s+$/, ''), '</body>']).join('\n');

PR.tasks.splice(2, 3,
  // Т3 · пример Images с сайта: скопировать, вставить, свой файл вместо "..." и круглые углы.
  (pk) => bpTask(3, {
    kind: 'copy-adapt', vw: P3_VW, pre: p3Pre(pk, P3.robots), post: P3_POST, docs: () => P3_DOCS_IMG,
    code0: '', answer: '<img src="robot.jpg" class="img-fluid rounded" alt="Robot">',
    goal: (D) => {
      const e = D.q('img');
      if (!e) return C.t3.noImg;
      if (!e.naturalWidth) return p3Dots(D) ? C.t3.dots : C.t3.file;
      if (!(D.has(e, 'img-fluid') && D.fits(e))) return C.t3.fluid;
      return p3Round(e) ? null : C.t3.round;
    },
    sample: ['<img src="jamoa.jpg" class="img-fluid rounded-pill" alt="Jamoa">'],
    drill: { code0: '', answer: '<img src="murabbiy.jpg" class="img-fluid rounded-circle" alt="Murabbiy">',
      goal: (D) => { const e = D.q('img'); return e && e.naturalWidth && /murabbiy\.jpg/.test(D.full) && D.has(e, 'rounded-circle') ? null : C.t3.drillNo; } }
  }),
  // Т4 · альбом: два пустых class — фото команды помещается и со скруглёнными углами, тренер — круг.
  (pk, store) => bpTask(4, {
    kind: 'write-classes', vw: P3_VW, pre: p3Pre(pk, P3.albumH), post: P3_POST, docs: () => P3_DOCS_ALBUM,
    code0: p3Album(pk, '', ''), answer: p3Album(pk, 'img-fluid rounded', 'rounded-circle'),
    goal: (D) => {
      const im = D.qa('img');
      if (im.length < 2) return C.t4.two;
      if (!(D.has(im[0], 'img-fluid') && D.fits(im[0]))) return C.t4.team;
      if (!p3Round(im[0])) return C.t4.teamRound;
      if (D.has(im[1], 'rounded-circle')) return null;
      return D.has(im[1], 'rounded-pill') ? C.t4.pill : C.t4.coach;
    },
    sample: ['<img src="robot.jpg" class="img-fluid rounded-pill" alt="Robot">', '<img src="jamoa.jpg" class="rounded" alt="Jamoa" width="120">'],
    drill: { code0: p3Img('robot.jpg', '', 'Robot'), answer: p3Img('robot.jpg', 'img-fluid rounded-pill', 'Robot'),
      goal: (D) => (D.has('img', 'img-fluid') && D.fits('img') && D.has('img', 'rounded-pill') ? null : C.t4.drillNo) },
    onSolved: (st) => store.set('myDoc', p3AlbumDoc(pk, st.code))
  })
);

Object.assign(UI, {
  nextPart: L3("Keyingi dars: spinner va placeholder", 'Следующий урок: spinner и placeholder', 'Next lesson: spinner and placeholder')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, фразы целей, drillNo; печатаются: eyebrow, ask, roles. ──
Object.assign(C.s1, {
  say: L3("Salom! Bu robot to'garagining galereyasi, telefonda qanday ko'rinishiga qarang. Robot rasmi ekranga sig'ib turibdi, burchaklari yumaloq, murabbiyning surati esa doira shaklida turibdi. Tepada to'rtta sahifa bor. Hozir saytni yangilayman, «Yangilash» tugmasini bosing.",
    'Привет! Это галерея кружка роботов — смотри, как она выглядит на телефоне. Фото робота помещается в экран, углы скруглены, а фото тренера — круг. Сверху четыре страницы. Сейчас я обновлю сайт, нажми «Обновить».',
    'Hi! This is the robot club gallery: look how it shows on a phone. The robot photo fits the screen with rounded corners, and the coach’s photo is a circle. There are four pages at the top. I’m about to update the site, tap “Refresh”.'),
  done: L3("Kodga qarang: img tegida class yo'q. Bootstrap 6 rasmni o'zi kichraytirmaydi, burchaklarni ham o'zi yumaloq qilmaydi: buning uchun so'z kerak. To'rtta sahifadagi rasmlarni birma-bir tuzatamiz.",
    'Посмотри на код: у тега img нет class. Bootstrap 6 сам фото не уменьшает и углы сам не скругляет: для этого нужно слово. Починим фото на четырёх страницах по одной.',
    'Look at the code: the img tag has no class. Bootstrap 6 doesn’t shrink photos or round their corners by itself: that takes a word. Let’s fix the photos on four pages one by one.'),
  askDone: L3("To'rtta sahifadagi rasmlarni tuzatamiz", 'Починим фото на четырёх страницах', 'Let’s fix the photos on four pages')
});
C.t1.say = L3("Birinchi sahifa: murabbiy. Uning surati qaytdi, lekin burchaklari biroz yumaloqlangan, xolos. Bizga esa oldingidek to'liq doira kerak. Burchak so'zini almashtiring.",
  C.t1.say.ru, C.t1.say.en);
C.t2.hints = [C.t2.hints[0], C.t2.hints[1],
  L3("Pastdagi namunada robot rasmi ekranga bemalol sig'ib turibdi. Uning class ichidagi so'zni jamoa rasmiga ham yozing.", 'В образце внизу фото робота спокойно помещается в экран. Возьми слово из его class для фото команды.', 'In the example below, the robot photo fits the screen easily. Use the word from its class for the team photo.')];
Object.assign(C, {
  t3: {
    eyebrow: L3("Robotlar", 'Роботы', 'Robots'),
    say: L3("Uchinchi sahifa: robotlar. Bu yerda rasm umuman yo'q! Bootstrap saytining Images sahifasida tayyor misol turibdi: nusxalang-da, «Qo'yish»ni bosing. Misolning src atributida uchta nuqta bor, ya'ni «bu yerga o'z faylingizni yozing» degani. U yerga robot.jpg yozing, burchaklarni esa yumaloq qiling.",
      'Третья страница: роботы. Здесь фото нет совсем! На странице Images сайта Bootstrap есть готовый пример: скопируй и нажми «Вставить». В src у примера три точки, то есть «впиши сюда свой файл». Напиши туда robot.jpg, а углы скругли.',
      'The third page is the robots. There’s no photo here at all! The Images page of the Bootstrap site has a ready example: copy it and tap Paste. Its src has three dots, meaning “write your own file here”. Write robot.jpg there and round the corners.'),
    ask: L3("Saytdan rasm misolini oling: robot.jpg, yumaloq burchak", 'Возьми пример фото с сайта: robot.jpg и круглые углы', 'Take the image example from the site: robot.jpg, round corners'),
    ok: L3("Barakalla! Saytdagi misol endi sizning robotingizni ko'rsatyapti, telefonga ham sig'ib turibdi!", 'Молодец! Пример с сайта теперь показывает твоего робота, и он помещается в телефон!', 'Well done! The site’s example now shows your robot, and it fits the phone!'),
    hints: [
      L3("Ish ikki qadamda bo'ladi: oldin saytdagi misolni nusxalab, «Qo'yish» tugmasi bilan kodga qo'ying. Keyin uni o'zingizga moslang.", 'Работа в два шага: сначала скопируй пример с сайта и вставь его кнопкой «Вставить». Потом настрой под себя.', 'It’s two steps: first copy the site’s example and paste it with the Paste button. Then adjust it for yourself.'),
      L3("src atributidagi uchta nuqta o'rniga robot.jpg yozing. class ichida img-fluid turibdi: uning yoniga bo'sh joy qo'yib, rounded so'zini qo'shing.", 'Вместо трёх точек в src напиши robot.jpg. В class уже стоит img-fluid: через пробел добавь к нему слово rounded.', 'Write robot.jpg instead of the three dots in src. class already has img-fluid: add the word rounded after a space.'),
      L3("Pastda tayyor qator chiqdi: unda jamoa rasmi kapsula bo'lib turibdi. Siz ham shunday qator yozing, faqat fayl robot.jpg bo'lsin, burchak so'zi esa rounded.", 'Внизу появилась готовая строка: в ней фото команды стало капсулой. Напиши такую же, только файл — robot.jpg, а слово для углов — rounded.', 'A ready line appeared below: the team photo there is a capsule. Write the same line, only the file is robot.jpg and the corner word is rounded.')
    ],
    noImg: L3("Sahifada rasm hali yo'q. Saytdagi misol yonidagi nusxalash belgisini bosing, keyin «Qo'yish»ni bosing.", 'На странице пока нет фото. Нажми значок копирования у примера на сайте, а потом «Вставить».', 'There’s no photo on the page yet. Tap the copy icon next to the site’s example, then tap Paste.'),
    dots: L3("Qarang: src atributida hali uchta nuqta qolibdi, brauzer esa bunday faylni bilmaydi. Nuqtalar o'rniga robot.jpg yozing.", 'На месте фото пусто: в src всё ещё три точки. Напиши вместо них robot.jpg.', 'The photo spot is empty: src still has the three dots. Write robot.jpg instead.'),
    file: L3("Rasm chiqmadi: bunday fayl yo'q ekan. Fayllar ro'yxatiga qarang va nomini oxirigacha yozing: robot.jpg.", 'Фото не появилось: такого файла нет. Посмотри в список файлов и напиши имя до конца: robot.jpg.', 'The photo didn’t show: there’s no such file. Check the file list and write the full name: robot.jpg.'),
    fluid: L3("Rasm telefon ekranidan chiqib ketdi: class ichida img-fluid so'zi qolmabdi. Uni joyiga qaytaring.", 'Фото вылезло за экран телефона: в class не осталось слова img-fluid. Верни его на место.', 'The photo sticks out of the phone screen: class has lost the word img-fluid. Put it back.'),
    round: L3("Rasm sig'di, lekin burchaklari hali o'tkir. rounded bilan boshlanadigan so'zni qo'shing.", 'Фото поместилось, но углы ещё острые. Добавь слово, которое начинается с rounded.', 'The photo fits, but its corners are still sharp. Add a word starting with rounded.'),
    drill: L3("endi xuddi shu misoldan murabbiy suratini qo'ying, u doira bo'lsin", 'теперь поставь из того же примера фото тренера, и пусть оно будет кругом', 'now use the same example for the coach’s photo, and make it a circle'),
    drillNo: L3("Misolni yana qo'ying: src atributiga murabbiy.jpg yozing, class ichida esa img-fluid yonidan rounded-circle qo'shing.", 'Вставь пример ещё раз: в src напиши murabbiy.jpg, а в class рядом с img-fluid добавь rounded-circle.', 'Paste the example again: write murabbiy.jpg in src and add rounded-circle next to img-fluid in class.')
  },
  t4: {
    eyebrow: L3("Albom", 'Альбом', 'Album'),
    say: L3("To'rtinchi sahifa: albom. Bu yerda ikkita rasm bor, ikkalasining class qiymati ham bo'm-bo'sh. Jamoa rasmi telefonga sig'sin va burchaklari yumaloq bo'lsin. Murabbiyning kichkina surati esa doira bo'lsin. Endi navbat sizga: ikkala class qiymatini o'zingiz to'ldiring!",
      'Четвёртая страница: альбом. Здесь два фото, и у обоих пустой class. Пусть фото команды поместится в телефон и получит скруглённые углы, а маленькое фото тренера станет кругом. Теперь твоя очередь: заполни оба class сам!',
      'The fourth page is the album. There are two photos here, and both have an empty class. Let the team photo fit the phone with rounded corners, and make the coach’s small photo a circle. Your turn now: fill in both classes yourself!'),
    ask: L3("Jamoa rasmi sig'sin va yumaloq bo'lsin, murabbiy esa doira", 'Фото команды — в экран и со скруглёнными углами, тренер — круг', 'Team photo fits with round corners, coach is a circle'),
    ok: L3("Juda zo'r! Albom tayyor: jamoa ekranga sig'di, murabbiy esa doira ichida!", 'Очень здорово! Альбом готов: команда поместилась, а тренер — в круге!', 'Really great! The album is ready: the team fits, and the coach is in a circle!'),
    hints: [
      L3("Har bir rasmga o'z so'zlari kerak. Oldin jamoa rasmini tuzating: unga ikki so'z kerak, biri sig'diradi, ikkinchisi burchakni yumaloq qiladi.", 'Каждому фото — свои слова. Начни с фото команды: ему нужны два слова, одно вписывает в экран, другое скругляет углы.', 'Each photo needs its own words. Start with the team photo: it needs two words, one fits it to the screen, the other rounds the corners.'),
      L3("Jamoa rasmiga img-fluid va rounded yozing, ularning o'rtasida bo'sh joy bo'lsin. Murabbiy suratiga esa bitta so'z yetadi: rounded-circle.", 'Фото команды — img-fluid и rounded через пробел. А фото тренера хватит одного слова: rounded-circle.', 'Give the team photo img-fluid and rounded with a space between them. The coach’s photo needs just one word: rounded-circle.'),
      L3("Namunada ham birinchi rasmda ikki so'z, ikkinchisida bitta so'z turibdi. Xuddi shu joylarga o'z so'zlaringizni yozing: tepadagiga img-fluid rounded, pastdagiga rounded-circle. Keyin «Tekshirish»ni bosing.", 'Посмотри на два фото в образце: формы у них другие, но слова стоят в том же порядке. Подумай, какая форма нужна твоим фото, и поменяй слова.', 'Look at the two photos in the example: their shapes differ, but the words are in the same order. Think about which shape your photos need and swap the words.')
    ],
    two: L3("Sahifada ikkita rasm bo'lishi kerak: jamoa va murabbiy. img teglarini o'chirmang.", 'На странице должны быть два фото: команда и тренер. Не удаляй теги img.', 'The page needs two photos: the team and the coach. Don’t delete the img tags.'),
    team: L3("Voy, jamoa rasmi telefonga sig'madi-ku! Uning class qiymatiga img-fluid yozing.", 'Фото команды ещё вылезает за телефон. В его class нужно img-fluid.', 'The team photo still sticks out of the phone. Its class needs img-fluid.'),
    teamRound: L3("Jamoa rasmi sig'di, lekin burchaklari o'tkir qoldi. img-fluid yoniga rounded qo'shing.", 'Фото команды поместилось, но углы остались острыми. Добавь rounded рядом с img-fluid.', 'The team photo fits, but its corners are still sharp. Add rounded next to img-fluid.'),
    coach: L3("Jamoa joyida! Endi murabbiy: u hali kvadrat-ku. Unga doira beradigan so'z kerak: rounded-circle.", 'Команда готова! Теперь тренер: его фото ещё не круг. Для круга нужно слово rounded-circle.', 'The team is done! Now the coach: his photo isn’t a circle yet. A circle needs the word rounded-circle.'),
    pill: L3("Ana, tuzoq shu yerda ekan: pill kapsula beradi. Murabbiyga esa doira kerak: rounded-circle yozing.", 'Фото тренера стало капсулой. Чтобы квадратное фото стало кругом, напиши rounded-circle.', 'The coach’s photo became a capsule. To make a square photo a circle, write rounded-circle.'),
    drill: L3("endi robot rasmi telefonga sig'sin va kapsula bo'lsin", 'теперь пусть фото робота поместится в телефон и станет капсулой', 'now make the robot photo fit the phone and become a capsule'),
    drillNo: L3("Robot rasmiga ikki so'z kerak: img-fluid sig'diradi, rounded-pill esa kapsula qiladi.", 'Фото робота нужны два слова: img-fluid вписывает в экран, а rounded-pill делает капсулу.', 'The robot photo needs two words: img-fluid fits it, and rounded-pill makes a capsule.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, galereyaning to'rtta sahifasi ham joyida! Rasmlar telefonga sig'di, burchaklari ham chiroyli.", 'Все четыре страницы галереи на месте! Фото помещаются в телефон, и углы красивые.', 'All four gallery pages are back! The photos fit the phone, and the corners look nice.') },
      { k: 'a', text: L3("img-fluid rasmni ekran kengligiga moslaydi. Shuning uchun bitta rasm har qanday telefonga sig'adi.", 'img-fluid подгоняет фото под ширину экрана. Поэтому одно фото помещается в любой телефон.', 'img-fluid fits a photo to the screen width. That’s why one photo fits any phone.') },
      { k: 'b', text: L3("Burchak so'zlari rounded bilan boshlanadi. Oddiy rounded burchakni biroz yumaloq qiladi.", 'Слова для углов начинаются с rounded. Простое rounded чуть скругляет углы.', 'Corner words start with rounded. Plain rounded rounds the corners a little.') },
      { k: 'c', text: L3("Doira kerak bo'lsa, rounded-circle yoziladi. Kapsula uchun esa rounded-pill bor.", 'Нужен круг — пишут rounded-circle. А для капсулы есть rounded-pill.', 'If you need a circle, you write rounded-circle. For a capsule there’s rounded-pill.') },
      { k: 'd', text: L3("Misolni saytdan olib, o'zingizga moslashtirdingiz: src atributiga o'z faylingizni yozdingiz.", 'Пример ты взял с сайта и настроил под себя: вписал в src свой файл.', 'You took the example from the site and made it yours: you wrote your own file in src.') },
      { k: null, text: L3("Barakalla! Keyingi darsda sahifa yuklanayotgan paytni bezaymiz: spinner va kulrang chiziq qo'yamiz. Qani, davom etamiz!", 'Молодец! На следующем уроке оформим момент, когда страница загружается: поставим спиннер и серую полоску. Идём дальше!', 'Well done! In the next lesson we’ll style the moment while the page loads: a spinner and a grey bar. Let’s go on!') }
    ],
    roles: {
      a: L3("img-fluid: telefonga sig'adi", 'img-fluid: помещается в телефон', 'img-fluid: fits the phone'),
      b: L3("rounded: yumaloq burchak", 'rounded: круглые углы', 'rounded: round corners'),
      c: L3("rounded-circle: doira", 'rounded-circle: круг', 'rounded-circle: a circle'),
      d: L3("Misol saytdan", 'Пример с сайта', 'Example from the site')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});
delete C.t5;
delete C.fin;

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, открыт альбом ученика (т4) на телефоне; плашки загораются за речью.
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
  const own = store.get('myDoc') || p3AlbumDoc(pick, p3Album(pick, 'img-fluid rounded', 'rounded-circle'));
  const keys = Object.keys(c.roles);
  const COLS = ['#FA4F28', '#7C5CFA', '#0FA38E', '#F59E0B'];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="cp-sheet cp-fin">
        <KzAsk text={c.ask} />
        <div className="cp-work has-phone">
          <div className="cp-side">
            <CpBrowser tabs={tabs} cur={3}><BpPage full={own} vw={P3_VW} /></CpBrowser>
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
