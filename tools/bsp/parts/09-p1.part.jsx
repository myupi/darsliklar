// Практика 9 «Выставка роботов», ЧАСТЬ 1: слайды и кнопки (tools/bsp/build-parts.mjs, 29.11.2026; сквозная практика 17).
// Тема — часть 1 урока 9: carousel → carousel-inner → carousel-item, active, карусель с сайта, кнопки data-bs-slide и
// data-bs-target, строка script. Точек, автопрокрутки и fade здесь нет (это часть 2). Хук — прежний, но карусель без точек.
// Задания: т1 data-bs-slide у правой кнопки (прежнее; дополнительная — левая кнопка next → prev, вместо точек),
// т2 carousel-inner (прежнее), т3 карусель с сайта и свои файлы (прежнее; дополнительная — начать с третьего фото,
// active, вместо Crossfade), т4 НОВОЕ — кнопки Bottom controls с сайта: в скопированном data-bs-target стоит id карусели
// с сайта, его надо заменить на свой #korgazma. Вывод E1 — страница т4 и умения; дальше — часть 2.

const P8X = {
  t4: L3("Mukofotlar", 'Награды', 'Awards'),
  h4: L3("Mukofot topshirish", 'Вручение наград', 'The award ceremony')
};
// Кнопки примера Bottom controls (Components → Carousel) отдельно: обёртка div и две кнопки — как на сайте.
const P8_SITE_BTNS = ['<div>'].concat(p8SiteBtn('carouselStackedBottom', 'prev'), p8SiteBtn('carouselStackedBottom', 'next'), ['</div>'])
  .map((l) => l.replace(/^ {2}/, '')).join('\n');
const p8BtnsIn = (id) => P8_SITE_BTNS.split('\n').map((l) => '    ' + l).join('\n').split('#carouselStackedBottom').join('#' + id);
const P8_DOCS_CAR1 = { page: L3("Components · Carousel", 'Components · Carousel', 'Components · Carousel'), items: [
  { k: 'bottom', title: 'Bottom controls · HTML', code: P8_SITE_B }, P8_FILES_CHIPS
] };
const P8_DOCS_BTNS = { page: L3("Components · Carousel", 'Components · Carousel', 'Components · Carousel'), items: [
  { k: 'btns', title: 'Bottom controls · buttons', code: P8_SITE_BTNS }
] };
const P8_T3_ANS = p8Mine(P8_SITE_B, '  ');
// Третье фото первым: active — у третьего слайда.
const P8_T3_DRILL = (() => {
  const s = P8_T3_ANS.replace('class="carousel-item active"', 'class="carousel-item"');
  const k = s.lastIndexOf('class="carousel-item"');
  return s.slice(0, k) + 'class="carousel-item active"' + s.slice(k + 'class="carousel-item"'.length);
})();
const P8_T4_PRE = (pk, id) => P8_PRE(pk, P8X.h4).concat([p8Open({ id })], p8Inner());
const P8_T4_POST = ['  </div>'].concat(P8_POST);

// Четыре страницы части 1: кнопки, слайды, выставка (прежние) и награды (новая).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'star', c: '#FA4F28', name: P8.t1, file: 'tugmalar.html' },
  { ico: 'book', c: '#0FA38E', name: P8.t2, file: 'slaydlar.html' },
  { ico: 'rocket', c: '#7C5CFA', name: P8.t3, file: 'korgazma.html' },
  { ico: 'heart', c: '#E44D8A', name: P8X.t4, file: 'mukofotlar.html' }
);
// Хук: карусель части 1 — слайды и кнопки, без точек; после «Yangilash» слов карусели нет.
PR.hook = {
  vw: 480,
  doc: (pk, on) => P8_PRE(pk).concat(p8Car(on ? {} : { car: false, inner: false, items: [false, false, false], btnCls: false, icons: false, ctl: false }), P8_POST).join('\n')
};
// Вывод части 1 — страница наград из т4 (кнопки с сайта, свой id).
PR.ownDefault = (pk) => P8_T4_PRE(pk, P8_ID).concat([p8BtnsIn(P8_ID)], P8_T4_POST).join('\n');
PR.next = L3("Nuqtalar, avtomat va silliq o'tish", 'Точки, автопрокрутка и плавная смена', 'Dots, autoplay and fade');

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · значение data-bs-slide у правой кнопки: она листала назад (prev → next). Дополнительная — левая кнопка.
  (pk) => bpTask(1, {
    kind: 'change-word', vw: 480, pre: P8_PRE(pk, P8.h1).concat([p8Open()], p8Inner(), [p8CtlOpen()]), post: ['    </div>', '  </div>'].concat(P8_POST),
    code0: p8Btns({ slides: ['prev', 'prev'] }).join('\n'), answer: p8Btns().join('\n'),
    goal: (D) => { const b = D.q('.carousel-icon-next'); const btn = b && b.closest('button'); return btn && btn.getAttribute('data-bs-slide') === 'next' ? null : C.t1.no; },
    sample: ['<button … data-bs-slide="next">'],
    drill: { code0: p8Btns({ slides: ['next', 'next'] }).join('\n'), answer: p8Btns().join('\n'),
      goal: (D) => { const b = D.q('.carousel-icon-prev'); const btn = b && b.closest('button'); return btn && btn.getAttribute('data-bs-slide') === 'prev' ? null : C.t1.drillNo; } }
  }),
  PR.tasks[1],
  // Т3 · карусель с сайта (Bottom controls): скопировать, вставить, свои файлы. Дополнительная — начать с третьего фото.
  (pk) => bpTask(3, {
    kind: 'copy-adapt', vw: 480, pre: P8_PRE(pk, P8.h3), post: P8_POST, docs: () => P8_DOCS_CAR1,
    code0: '', answer: P8_T3_ANS,
    goal: (D, st) => {
      if (!p8Ok(D)) return C.t3.noCar;
      const im = p8Imgs(D);
      if (im.length < 3) return C.t3.noCar;
      if (p8Dots3(st.code)) return C.t3.dots;
      return im.every((x) => x.naturalWidth > 0) ? null : C.t3.file;
    },
    sample: ['<div id="carouselStackedBottom" class="carousel slide">', '  …', '      <img src="slayd1.jpg" class="d-block w-100" alt="...">'],
    drill: { code0: P8_T3_ANS, answer: P8_T3_DRILL,
      // По коду ученика, а не по живой странице: скрипт карусели сам переставляет active на видимый слайд.
      goal: (D, st) => {
        const a = Array.from(new DOMParser().parseFromString(String(st.code || ''), 'text/html').querySelectorAll('.carousel-item.active'));
        const im = a.length === 1 ? a[0].querySelector('img') : null;
        return im && /slayd3\.jpg$/.test(im.getAttribute('src') || '') ? null : C.t3.drillNo;
      } }
  }),
  // Т4 · НОВОЕ: кнопки Bottom controls с сайта. В скопированном data-bs-target — id карусели с сайта; нужен свой #korgazma.
  (pk, store) => bpTask(4, {
    kind: 'copy-adapt', vw: 480, pre: P8_T4_PRE(pk, P8_ID), post: P8_T4_POST, docs: () => P8_DOCS_BTNS,
    code0: '', answer: p8BtnsIn(P8_ID),
    goal: (D) => {
      const b = p8Btns2(D);
      if (b.length < 2) return C.t4.noBtn;
      return p8Tgt(D) ? null : C.t4.id;
    },
    sample: ['<button … data-bs-target="#korgazma" data-bs-slide="prev">'],
    drill: { pre: P8_T4_PRE(pk, 'mukofot'), code0: p8BtnsIn(P8_ID), answer: p8BtnsIn('mukofot'),
      goal: (D) => (p8Tgt(D) ? null : C.t4.drillNo) },
    onSolved: (st) => store.set('myDoc', P8_T4_PRE(pk, P8_ID).concat([st.code.replace(/\s+$/, '')], P8_T4_POST).join('\n'))
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: nuqtalar, avtomat va silliq o'tish", 'Следующий урок: точки, автопрокрутка и плавная смена', 'Next lesson: dots, autoplay and fade')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, фразы целей, drillNo; печатаются: eyebrow, ask, roles. ──
Object.assign(C.s1, {
  say: L3("Salom! Bu to'garakning ko'rgazma sahifasi. Suratlar karuselda turibdi. Karusel, ya'ni aylanadigan rasmlar degani: tugmani bosing, keyingi surat chiqadi. Saytda to'rtta sahifa bor. Hozir saytni yangilayman, qani, «Yangilash»ni bosing-chi!",
    'Привет! Это страница выставки нашего кружка. Фото стоят в карусели, то есть в листающихся картинках: нажми кнопку, и появится следующее фото. На сайте четыре страницы. Сейчас я обновлю сайт, нажми «Обновить».',
    'Hi! This is our club’s show page. The photos sit in a carousel, a set of sliding pictures: tap a button and the next photo appears. The site has four pages. I’m about to update it, tap “Refresh”.'),
  done: L3("Kodga qarang: teglar joyida, lekin karusel so'zlari yo'q. Darsdagi topishmoq esingizdami? Karusel uchun uzun JavaScript yozish shart emas: class so'zlari, data-bs atributlari va script qatori yetadi. To'rtta sahifani birma-bir tuzatamiz, kodni esa siz yozasiz.",
    'Посмотри на код: теги на месте, а слов карусели нет. Помнишь загадку урока? Для карусели не нужно писать длинный JavaScript: хватит слов в class, атрибутов data-bs и строки script. Починим четыре страницы по одной, а код будешь писать ты.',
    'Look at the code: the tags are in place, but the carousel words are gone. Remember the lesson’s riddle? A carousel doesn’t need long JavaScript: class words, data-bs attributes and the script line are enough. Let’s fix four pages one by one, and you’ll write the code.'),
  askDone: L3("To'rtta sahifadagi karuselni tiklaymiz", 'Восстановим карусель на четырёх страницах', 'Let’s restore the carousel on four pages')
});
C.t1.hints = [C.t1.hints[0], C.t1.hints[1],
  L3("Kod ostida namuna paydo bo'ldi: unda o'ng tugmaning data-bs-slide qiymati yozilgan. Ramkaga ham aynan shu so'zni qo'ying.", 'Под кодом появился образец: в нём значение data-bs-slide правой кнопки. Впиши в рамку это же слово.', 'An example appeared under the code: it shows the right button’s data-bs-slide value. Put the same word in the frame.')];
Object.assign(C.t1, {
  drill: L3("endi chap tugmani tuzating", 'теперь почини левую кнопку', 'now fix the left button'),
  drillNo: L3("Chap tugma hali oldinga suryapti. Uning data-bs-slide qiymati prev bo'lsin, ya'ni oldingi degani.", 'Левая кнопка всё ещё листает вперёд. Пусть её data-bs-slide будет prev, то есть предыдущий.', 'The left button still slides forward. Make its data-bs-slide prev, meaning previous.')
});
C.t2.hints = [C.t2.hints[0], C.t2.hints[1],
  L3("Kod ostidagi namunaga qarang: tashqi quti ichidagi qutining class qiymatida bitta so'z turibdi. O'sha so'zni bo'sh qo'shtirnoq o'rtasiga yozing.", 'Посмотри на образец под кодом: у коробки внутри внешней в class одно слово. Впиши это слово в пустые кавычки.', 'Look at the example under the code: the box inside the outer one has one word in its class. Write that word in the empty quotes.')];
C.t2.no = L3("Qarang-chi: suratlar hali ham bir-birining ostida. Ularni o'rab turgan qutiga carousel-inner so'zi kerak.", C.t2.no.ru, C.t2.no.en);
C.t3.hints = [C.t3.hints[0], C.t3.hints[1],
  L3("Namunaga qarang: birinchi img tegining src qiymatida slayd1.jpg turibdi. Qolgan ikkita rasmga ham fayl nomini xuddi shunday yozing.", 'Посмотри на образец: в src первого тега img стоит slayd1.jpg. Так же впиши имена файлов двум другим картинкам.', 'Look at the example: the first img tag has slayd1.jpg in src. Write the file names for the other two pictures the same way.')];
Object.assign(C.t3, {
  say: L3("Uchinchi sahifa: ko'rgazma kunlari. Bu yerda karusel umuman yo'q. Bootstrap saytidagi Bottom controls namunasini nusxalab, shu yerga qo'ying. Saytdagi misolda rasm nomi o'rnida uch nuqta turadi: ularning o'rniga o'z fayllaringiz nomini yozasiz.",
    C.t3.say.ru, C.t3.say.en),
  drill: L3("endi ko'rgazma uchinchi suratdan boshlansin", 'теперь пусть выставка начнётся с третьего фото', 'now make the show start with the third photo'),
  drillNo: L3("Karusel qaysi suratdan boshlanishini active so'zi aytadi. Uni slayd3.jpg turgan slaydga ko'chiring, birinchisidan esa olib tashlang.", 'С какого фото начнётся карусель, говорит слово active. Перенеси его на слайд с slayd3.jpg, а у первого убери.', 'The word active says which photo the carousel starts with. Move it to the slide with slayd3.jpg and remove it from the first one.')
});
C.t4 = {
  eyebrow: L3("Mukofotlar", 'Награды', 'Awards'),
  say: L3("To'rtinchi sahifa: mukofot topshirish. Suratlar joyida, faqat tugmalar yo'q. Men saytdagi Bottom controls tugmalarini nusxalab qo'yib ko'rgandim, lekin bossam, hech narsa bo'lmadi! Siz ham nusxalab, qo'yib ko'ring-chi. Nima deb o'ylaysiz, tugmalar qaysi karuselni qidiryapti?",
    'Четвёртая страница: вручение наград. Фото на месте, нет только кнопок. Я уже копировал с сайта кнопки Bottom controls, но нажимаю, и ничего не происходит! Скопируй и вставь их тоже. Как думаешь, какую карусель ищут эти кнопки?',
    'The fourth page is the award ceremony. The photos are in place, only the buttons are missing. I already copied the Bottom controls buttons from the site, but when I tap them nothing happens! Copy and paste them too. What do you think, which carousel are these buttons looking for?'),
  ask: L3("Saytdan tugmalarni oling va karuselga ulang", 'Возьми кнопки с сайта и подключи к карусели', 'Take the buttons from the site and connect them to the carousel'),
  ok: L3("Mana bu boshqa gap! Tugmalar endi aynan shu karuselni topdi. Bosib ko'ring!", 'Вот это другое дело! Кнопки нашли именно эту карусель. Понажимай!', 'Now that’s more like it! The buttons found this very carousel. Give them a tap!'),
  hints: [
    L3("Saytdagi kod yonida nusxalash belgisi bor: oldin uni, keyin Qo'yish tugmasini bosing. Tugmalar paydo bo'ladi, lekin hali ishlamaydi.", 'Рядом с кодом на сайте есть значок копирования: нажми его, потом «Вставить». Кнопки появятся, но пока не заработают.', 'There’s a copy icon next to the code on the site: tap it, then Paste. The buttons will appear, but they won’t work yet.'),
    L3("Saytdagi misolda data-bs-target ichida carouselStackedBottom turibdi: bu saytdagi karuselning nomi. Bizning karuselimizning id atributida esa korgazma turibdi. Ikkala tugmaga panjara va korgazma deb yozing.", 'В примере с сайта в data-bs-target стоит carouselStackedBottom: это имя карусели на сайте. А id нашей карусели — korgazma. Напиши обеим кнопкам решётку и korgazma.', 'In the site’s example, data-bs-target holds carouselStackedBottom: that’s the name of the site’s carousel. Our carousel’s id is korgazma. Write a hash and korgazma on both buttons.'),
    L3("Namunada tugmaning data-bs-target qiymati ko'rsatilgan. Kodingizdagi ikkala tugmaga ham o'sha qiymatni yozing.", 'В образце показано значение data-bs-target кнопки. Впиши это значение обеим кнопкам в своём коде.', 'The example shows the button’s data-bs-target value. Write that value on both buttons in your code.')
  ],
  noBtn: L3("Sahifada tugmalar hali yo'q. Saytdagi kodni nusxalang va Qo'yish tugmasini bosing.", 'На странице пока нет кнопок. Скопируй код с сайта и нажми «Вставить».', 'There are no buttons on the page yet. Copy the code from the site and tap Paste.'),
  id: L3("Tugmalar bor, lekin ular saytdagi karuselni qidiryapti. data-bs-target ichiga panjara va bizning karuselimiz nomini yozing: korgazma.", 'Кнопки есть, но они ищут карусель с сайта. Напиши в data-bs-target решётку и id нашей карусели: korgazma.', 'The buttons are there, but they’re looking for the site’s carousel. Write a hash and our carousel’s id in data-bs-target: korgazma.'),
  drill: L3("endi tugmalarni boshqa karuselga ulang", 'теперь подключи кнопки к другой карусели', 'now connect the buttons to another carousel'),
  drillNo: L3("Bu karuselning id atributi boshqacha: mukofot. Tugmalarning data-bs-target qiymati ham panjara va mukofot bo'lsin.", 'У этой карусели другой id: mukofot. Пусть data-bs-target кнопок тоже будет решёткой и mukofot.', 'This carousel has a different id: mukofot. Make the buttons’ data-bs-target a hash and mukofot too.')
};
C.e1 = {
  eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
  say: [
    { k: null, text: L3("Mana, to'rtala karusel yana aylanyapti! Buni siz yozgan so'zlar qildi, rahmat!", 'Все четыре карусели снова листаются! Это сделали твои слова, спасибо!', 'All four carousels slide again! Your words did it, thank you!') },
    { k: 'a', text: L3("Karusel uchta qutidan yig'iladi: tashqisi carousel, ichida carousel-inner, har bir surat esa carousel-item.", 'Карусель собирается из трёх коробок: снаружи carousel, внутри carousel-inner, а каждое фото — carousel-item.', 'A carousel is built from three boxes: carousel outside, carousel-inner inside, and each photo is a carousel-item.') },
    { k: 'b', text: L3("Qaysi surat birinchi chiqishini active so'zi aytadi. U faqat bitta slaydda turadi.", 'Какое фото покажется первым, говорит слово active. Оно стоит только у одного слайда.', 'The word active says which photo shows first. It sits on just one slide.') },
    { k: 'c', text: L3("Tugmaga ikkita atribut kerak: data-bs-slide qayoqqa surishni aytadi, data-bs-target esa qaysi karuselni.", 'Кнопке нужны два атрибута: data-bs-slide говорит, куда листать, а data-bs-target — какую карусель.', 'A button needs two attributes: data-bs-slide says which way to slide, and data-bs-target says which carousel.') },
    { k: 'd', text: L3("Saytdan olingan kodni moslash ham kerak: tugmalarga o'z karuselingiz id atributidagi nomni yozasiz.", 'Код с сайта нужно ещё подогнать: кнопкам пишешь id своей карусели.', 'Code from the site needs adapting too: you write your own carousel’s id on the buttons.') },
    { k: null, text: L3("Barakalla! Keyingi darsda karuselga nuqtalar qo'shishni, uni o'zi aylanadigan va silliq almashadigan qilishni o'rganamiz. Qani, davom etamiz!", 'Молодец! На следующем уроке научимся добавлять карусели точки, делать так, чтобы она листалась сама и плавно меняла фото. Идём дальше!', 'Well done! Next lesson we’ll learn to add dots to the carousel and make it slide by itself and fade smoothly. Let’s go on!') }
  ],
  roles: {
    a: L3("carousel · inner · item", 'carousel · inner · item', 'carousel · inner · item'),
    b: L3("active: bitta slayd", 'active: один слайд', 'active: one slide'),
    c: L3("data-bs-slide · data-bs-target", 'data-bs-slide · data-bs-target', 'data-bs-slide · data-bs-target'),
    d: L3("o'z karuselingiz id si", 'id своей карусели', 'your carousel’s id')
  },
  ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
};
delete C.t5;
delete C.fin;

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, открыта страница наград с кнопками ученика; плашки загораются за речью.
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
