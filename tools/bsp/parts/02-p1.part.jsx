// Практика 2 «Ranglar qaytadi», ЧАСТЬ 1: кнопки (tools/bsp/build-parts.mjs, 29.11.2026).
// Тема — часть 1 урока 2: кнопка = стиль (btn-solid / btn-outline) + цвет (theme-*), кнопку берём с сайта (Button → Variants),
// имя версии 5 btn-success ломает кнопку. fg и bg — это часть 2, поэтому в хуке только кнопки. Задания: т1 — прежнее т1
// (btn-solid → btn-outline); т2 НОВОЕ — слово цвета второй кнопки theme-primary → theme-danger (рамка в строке); т3 — прежнее т3
// (кнопка с сайта: цвет и надпись); т4 НОВОЕ — две кнопки с сайта одного цвета, залитая и с рамкой (доп.: btn btn-primary →
// btn-solid theme-primary). Вывод E1 — страница билетов ученика (т4) и умения; дальше — практика 2.

Object.assign(P2, {
  sched: L3("Jadval", 'Расписание', 'Schedule'),
  schedH: L3("O'yinlar jadvali", 'Расписание матчей', 'Match schedule'),
  tickets: L3("Chiptalar", 'Билеты', 'Tickets'),
  ticketText: L3("Chiptalar kassada va saytda sotiladi.", 'Билеты продаются в кассе и на сайте.', 'Tickets are sold at the box office and on the site.'),
  buy: L3("Chipta olish", 'Купить билет', 'Buy a ticket'),
  prices: L3("Narxlar", 'Цены', 'Prices')
});

// Четыре страницы части 1: запись, расписание, матч, билеты.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'mail', c: '#FA4F28', name: P2.reg, file: 'royxat.html' },
  { ico: 'book', c: '#0FA38E', name: P2.sched, file: 'jadval.html' },
  { ico: 'ball', c: '#7C5CFA', name: P2.game, file: 'oyin.html' },
  { ico: 'cart', c: '#F59E0B', name: P2.tickets, file: 'chiptalar.html' }
);
// Крючок части 1 — только кнопки: после «Yangilash» — имена из старого учебника (btn btn-success), кнопки серые.
PR.hook = {
  doc: (pk, on) => ['<head>', '  ' + BP_LINK, '</head>', '<body>', '  <h1>' + pk(P2.cup) + '</h1>', '  <p>' + pk(P2.when) + '</p>',
    p2Btn(on ? 'btn-solid theme-success' : 'btn btn-success', pk(P2.join)),
    p2Btn(on ? 'btn-outline theme-success' : 'btn btn-outline-success', pk(P2.more)), '</body>'].join('\n')
};
const p2pTicketDoc = (pk, btns) => ['<head>', '  ' + BP_LINK, '</head>', '<body>', '  <h1>' + pk(P2.tickets) + '</h1>',
  '  <p>' + pk(P2.ticketText) + '</p>'].concat(btns, ['</body>']).join('\n');

const P2P_T1 = PR.tasks[0];
const P2P_T3 = PR.tasks[2];
PR.tasks.splice(0, PR.tasks.length,
  // Т1 · прежнее т1: слово стиля второй кнопки (btn-solid → btn-outline).
  P2P_T1,
  // Т2 · НОВОЕ: слово цвета второй кнопки (theme-primary → theme-danger), стиль остаётся.
  (pk) => bpTask(2, {
    kind: 'change-word', pre: p2Pre(pk, P2.schedH, ['  <p>' + pk(P2.when) + '</p>']), post: P2_POST,
    code0: p2Btn('btn-solid theme-primary', pk(P2.show)) + '\n' + p2Btn('btn-outline theme-primary', pk(P2.cancel)),
    answer: p2Btn('btn-solid theme-primary', pk(P2.show)) + '\n' + p2Btn('btn-outline theme-danger', pk(P2.cancel)),
    goal: (D) => {
      const b = p2Btns(D)[1];
      if (!D.has(b, 'btn-outline')) return C.t2.style;
      return D.theme(b) === 'danger' ? null : C.t2.no;
    },
    sample: [p2Btn('btn-outline theme-warning', pk(P2.more), '')],
    drill: {
      code0: p2Btn('btn-solid theme-primary', pk(P2.join)) + '\n' + p2Btn('btn-outline theme-primary', pk(P2.more)),
      answer: p2Btn('btn-solid theme-success', pk(P2.join)) + '\n' + p2Btn('btn-outline theme-primary', pk(P2.more)),
      goal: (D) => { const b = p2Btns(D)[0]; return D.has(b, 'btn-solid') && D.theme(b) === 'success' ? null : C.t2.drillNo; }
    }
  }),
  // Т3 · прежнее т3: кнопка с сайта (Button → Variants): скопировать, вставить, настроить цвет и надпись.
  P2P_T3,
  // Т4 · НОВОЕ: две кнопки с сайта одного цвета — «Chipta olish» залитая, «Narxlar» с рамкой; документ — в вывод.
  (pk, store) => bpTask(4, {
    kind: 'copy-adapt', pre: p2Pre(pk, P2.tickets, ['  <p>' + pk(P2.ticketText) + '</p>']), post: P2_POST, docs: () => P2_DOCS_BTN,
    code0: '', answer: p2Btn('btn-solid theme-success', pk(P2.buy)) + '\n' + p2Btn('btn-outline theme-success', pk(P2.prices)),
    goal: (D) => {
      const bs = p2Btns(D);
      if (!bs.length) return C.t4.none;
      if (bs.length < 2) return C.t4.one;
      if (bs.some(p2Sample)) return C.t4.sample;
      if (bs.some((b) => b.textContent.trim().length < 2)) return C.t4.noText;
      const s = bs.find((b) => D.has(b, 'btn-solid')), o = bs.find((b) => D.has(b, 'btn-outline'));
      if (!s) return C.t4.needSolid;
      if (!o) return C.t4.needOutline;
      return D.theme(s) === 'success' && D.theme(o) === 'success' ? null : C.t4.color;
    },
    sample: [p2Btn('btn-solid theme-danger', pk(P2.play), ''), p2Btn('btn-outline theme-danger', pk(P2.cancel), '')],
    drill: { code0: p2Btn('btn btn-primary', pk(P2.more)), answer: p2Btn('btn-solid theme-primary', pk(P2.more)),
      goal: (D) => { const b = p2Btns(D)[0]; return D.has(b, 'btn-solid') && D.theme(b) === 'primary' ? null : C.t4.drillNo; } },
    onSolved: (st, D) => store.set('myDoc', D && D.full ? D.full.trim() : p2pTicketDoc(pk, [String(st.code).replace(/\s+$/, '')]))
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: matn va fon ranglari", 'Следующий урок: цвет текста и фона', 'Next lesson: text and background color')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
Object.assign(C, {
  s1: Object.assign({}, C.s1, {
    say: L3("Salom! Bu robot to'garagining Robo-futbol turniri sayti. Qarang-chi: yashil tugmalar, birining ichi to'la, ikkinchisida esa faqat chegara bor. Ularni Bootstrapning tugma so'zlari chizib turibdi. Tepadagi to'rtta varaq esa saytning to'rtta sahifasi. Hozir saytni yangilayman, «Yangilash»ni bosing-chi!",
      'Привет! Это сайт турнира по робофутболу нашего кружка. Смотри: зелёные кнопки, одна залитая, у другой только рамка. Их рисуют слова кнопок Bootstrap. Четыре вкладки сверху — четыре страницы сайта. Сейчас я обновлю сайт, нажми «Обновить».',
      'Hi! This is our club’s robo-football tournament website. Look: green buttons, one filled and one with just a border. Bootstrap’s button words draw them. The four tabs at the top are the site’s four pages. I’m about to update it, tap “Refresh”.'),
    broke: L3("Voy! Men kodni eski darslikdan olgan ekanman. Tugmalar kulrang bo'lib qoldi, varaqlar ham o'chib qoldi.",
      'Ой! Оказывается, я взял код из старого учебника. Кнопки стали серыми, вкладки погасли.',
      'Oh no! Turns out I took the code from an old tutorial. The buttons turned gray and the tabs went dark.'),
    done: L3("Kodga qarang: btn btn-success. Bu eski misollardagi nom, Bootstrapning oltinchi versiyasida u ishlamaydi. Esingizdami, tugma ikki so'zdan iborat bo'ladi: uslub va rang. To'rtta sahifaning tugmalarini bittalab tiklaymiz, so'zlarni esa saytdan olamiz.",
      'Посмотри на код: btn btn-success. Это имя из старых примеров, в шестой версии Bootstrap оно не работает. Помнишь, кнопка — это два слова: стиль и цвет. Восстановим кнопки четырёх страниц по одной, а слова возьмём с сайта.',
      'Look at the code: btn btn-success. That’s a name from old examples; it doesn’t work in Bootstrap version six. Remember, a button is two words: a style and a color. Let’s restore the buttons on four pages one by one and take the words from the site.'),
    askDone: L3("To'rtta sahifaning tugmalarini tiklaymiz", 'Восстановим кнопки четырёх страниц', 'Let’s restore the buttons on four pages')
  }),
  t2: {
    eyebrow: L3("Jadval", 'Расписание', 'Schedule'),
    say: L3("Ro'yxat tayyor! Navbat o'yinlar jadvaliga keldi. Bu yerda ikkala tugma ham ko'k, lekin «Bekor qilish» tugmasi qizil bo'lishi kerak: u ehtiyot bo'ling, deb ogohlantiradi. Uslubi chegarali qolsin, faqat rang so'zini almashtiring.",
      'Запись готова! Теперь расписание матчей. Здесь обе кнопки синие, но «Отменить» должна быть красной: она предупреждает, что надо быть осторожнее. Стиль с рамкой оставь, поменяй только слово цвета.',
      'The sign-up is done! Now the match schedule. Both buttons here are blue, but Cancel should be red: it warns you to be careful. Keep the outlined style and change only the color word.'),
    ask: L3("«Bekor qilish» tugmasi qizil bo'lsin", 'Сделай «Отменить» красной', 'Make Cancel red'),
    ok: L3("Mana! Endi «Bekor qilish» tugmasini adashib bosib bo'lmaydi: qizil rang darrov ogohlantiradi.", 'Вот! Теперь «Отменить» не нажмёшь случайно: красный цвет сразу предупреждает.', 'There! Now nobody will hit Cancel by accident: red warns right away.'),
    hints: [
      L3("Bu safar uslub so'ziga tegmaymiz. Tugmaning rangini class ichidagi ikkinchi so'z beradi, u theme bilan boshlanadi.", 'В этот раз слово стиля не трогаем. Цвет кнопки даёт второе слово в class, оно начинается с theme.', 'This time we leave the style word alone. The button’s color comes from the second word in class, which starts with theme.'),
      L3("Qizil rang Bootstrapda danger, ya'ni xavf degani. Ikkinchi tugmadagi theme-primary o'rniga theme-danger yozing.", 'Красный в Bootstrap — danger, то есть опасность. У второй кнопки вместо theme-primary напиши theme-danger.', 'Red in Bootstrap is danger. On the second button, write theme-danger instead of theme-primary.'),
      L3("Pastdagi namunada chegarali tugma sariq, chunki unda theme-warning turibdi. Siz ham rang so'zini shunday almashtiring, faqat qizil rang bilan.", 'В образце внизу кнопка с рамкой жёлтая, потому что в ней theme-warning. Замени слово цвета так же, только на красный.', 'In the example below the outlined button is yellow because it has theme-warning. Change the color word the same way, only to red.')
    ],
    style: L3("Tugmaning uslubi o'zgarib qoldi. btn-outline joyida qolsin, faqat rang so'zini almashtiring.", 'У кнопки поменялся стиль. Пусть btn-outline останется, поменяй только слово цвета.', 'The button’s style changed. Keep btn-outline and change only the color word.'),
    no: L3("Tugmaning rangi qizil emas. Qizil rang so'zi theme-danger bo'ladi.", 'Кнопка не красная. Слово красного цвета — theme-danger.', 'The button isn’t red. The red color word is theme-danger.'),
    drill: L3("endi «Yozilaman» tugmasini yashil qiling", 'теперь сделай «Записаться» зелёной', 'now make “Sign me up” green'),
    drillNo: L3("«Yozilaman» tugmasi hali yashil emas. Yashil rang Bootstrapda success, demak, theme-success.", '«Записаться» пока не зелёная. Зелёный в Bootstrap — success, значит, theme-success.', '“Sign me up” isn’t green yet. Green in Bootstrap is success, so theme-success.')
  },
  t4: {
    eyebrow: L3("Chiptalar", 'Билеты', 'Tickets'),
    say: L3("O'yin sahifasi ham tayyor! Oxirgi sahifa qoldi: chiptalar. Bu yerga ikkita yashil tugma kerak. «Chipta olish» asosiy tugma, uning ichi to'la bo'lsin, «Narxlar» esa faqat chegarali. Tugmani saytdan oling, uni ikki marta qo'ying va har birini o'zingizga moslang.",
      'И страница матча готова! Осталась последняя: билеты. Здесь нужны две зелёные кнопки. «Купить билет» — главная, пусть будет залитой, а «Цены» — только с рамкой. Возьми кнопку с сайта, вставь её два раза и настрой каждую.',
      'The match page is done too! One page left: tickets. It needs two green buttons. “Buy a ticket” is the main one, so make it filled, and “Prices” gets just a border. Take the button from the site, paste it twice and adjust each one.'),
    ask: L3("Ikkita yashil tugma: biri ichi to'la, biri chegarali", 'Две зелёные кнопки: одна залитая, другая с рамкой', 'Two green buttons: one filled, one outlined'),
    ok: L3("Barakalla! «Chipta olish» darrov ko'zga tashlanadi, «Narxlar» esa unga yordamchi, rangi ikkalasida bir xil.", 'Вот это да! Главная кнопка бросается в глаза, вторая скромно стоит рядом, а цвет у них один.', 'Wow! The main button catches the eye, the second sits quietly next to it, and both share one color.'),
    hints: [
      L3("Endi tugma bitta emas, ikkita kerak. Saytdagi tugmani nusxalang-da, «Qo'yish»ni ikki marta bosing, keyin har birini moslang.", 'Работа в три шага: скопируй кнопку с сайта, вставь её два раза, потом поменяй у каждой слова и надпись.', 'It’s three steps: copy the button from the site, paste it twice, then change each one’s words and label.'),
      L3("Ikkala tugmaga ham yashil rang so'zi theme-success kerak. Birinchisining uslubi btn-solid, ikkinchisiniki esa btn-outline bo'ladi. Primary yozuvi o'rniga o'z yozuvlaringizni qo'ying.", 'Обеим кнопкам нужно слово зелёного цвета theme-success. У первой стиль btn-solid, у второй — btn-outline. Вместо надписи Primary поставь свои.', 'Both buttons need the green color word theme-success. The first gets the style btn-solid, the second btn-outline. Replace the label Primary with your own.'),
      L3("Kod ostida ikkita tugmadan iborat namuna turibdi, ular qizil. Xuddi shu tartibda yozing, faqat yashil rang va o'z yozuvlaringiz bilan.", 'Под кодом образец из двух кнопок, они красные. Напиши в том же порядке, только зелёным и со своими надписями.', 'Under the code there’s an example of two buttons; they’re red. Write them in the same order, only green and with your own labels.')
    ],
    none: L3("Chiptalar sahifasi hali bo'm-bo'sh. Saytdagi tugmani olib, ikki marta qo'ying.", 'На странице пока нет кнопок. Скопируй кнопку с сайта и нажми «Вставить».', 'There are no buttons on the page yet. Copy the button from the site and tap Paste.'),
    one: L3("Bitta tugma bor, yana bittasi kerak. «Qo'yish»ni yana bir marta bosing.", 'Одна кнопка есть, нужна ещё одна. Нажми «Вставить» ещё раз.', 'One button is there; you need one more. Tap Paste once more.'),
    sample: L3("Bir tugmada saytdagi Primary yozuvi qolib ketibdi. Uni «Chipta olish» yoki «Narxlar» bilan almashtiring.", 'Надпись на кнопке ещё Primary, как на сайте. Напиши вместо неё свою.', 'The button label is still Primary, as on the site. Write your own instead.'),
    noText: L3("Tugmalardan birida yozuv yo'q. Teglar o'rtasiga yozuv qo'shing.", 'На одной из кнопок нет надписи. Добавь надпись между тегами.', 'One of the buttons has no label. Add a label between the tags.'),
    needSolid: L3("Ichi to'la tugma yo'q. Asosiy tugmaga btn-solid so'zini bering.", 'Нет залитой кнопки. Дай главной кнопке слово btn-solid.', 'There’s no filled button. Give the main button the word btn-solid.'),
    needOutline: L3("Faqat chegarali tugma yo'q. Ikkinchi tugmaga btn-outline so'zini bering.", 'Нет кнопки с рамкой. Дай второй кнопке слово btn-outline.', 'There’s no outlined button. Give the second button the word btn-outline.'),
    color: L3("Uslublar joyida, lekin ikkala tugma ham yashil bo'lishi kerak: rang so'zi theme-success.", 'Стили на месте, но обе кнопки должны быть зелёными: слово цвета — theme-success.', 'The styles are in place, but both buttons need to be green: the color word is theme-success.'),
    drill: L3("endi bu tugmani tuzating: u eski misoldan olingan", 'теперь почини эту кнопку: она из старого примера', 'now fix this button: it comes from an old example'),
    drillNo: L3("btn-primary eski misollardagi nom. Ko'k, ichi to'la tugma uchun ikki so'z yozing: btn-solid va theme-primary.", 'btn-primary — старое имя. Для синей залитой кнопки напиши два слова: btn-solid и theme-primary.', 'btn-primary is an old name. For a blue filled button, write two words: btn-solid and theme-primary.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, to'rttala sahifaning tugmalari joyiga qaytdi! Rahmat!", 'Кнопки всех четырёх страниц вернулись на место! Спасибо!', 'The buttons on all four pages are back! Thank you!') },
      { k: 'a', text: L3("Bootstrapda tugma ikki so'zdan iborat: oldin uslub, keyin rang.", 'Кнопка в Bootstrap — это два слова: сначала стиль, потом цвет.', 'A Bootstrap button is two words: first the style, then the color.') },
      { k: 'b', text: L3("btn-solid tugmani to'ldiradi, btn-outline esa faqat chegarasini qoldiradi.", 'btn-solid заливает кнопку, а btn-outline оставляет только рамку.', 'btn-solid fills the button, and btn-outline leaves just the border.') },
      { k: 'c', text: L3("Rangni theme so'zi beradi: theme-success yashil, theme-danger esa qizil bo'ladi.", 'Цвет даёт слово theme: theme-success — зелёный, theme-danger — красный.', 'The theme word gives the color: theme-success is green, theme-danger is red.') },
      { k: 'd', text: L3("Tugmani saytdan olib, o'zimizga moslaymiz. Eski misollardagi btn-success oltinchi versiyada ishlamaydi.", 'Кнопку берём с сайта и настраиваем под себя. btn-success из старых примеров в шестой версии не работает.', 'We take the button from the site and make it our own. btn-success from old examples doesn’t work in version six.') },
      { k: null, text: L3("Barakalla! Keyingi darsda sarlavha va matnning rangini, abzasning fonini qaytaramiz. Qani, davom etamiz!", 'Молодец! На следующем уроке вернём цвет заголовка и текста и фон абзаца. Идём дальше!', 'Well done! In the next lesson we’ll bring back the heading and text colors and the paragraph background. Let’s go on!') }
    ],
    roles: {
      a: L3("Tugma: uslub va rang", 'Кнопка: стиль и цвет', 'Button: style and color'),
      b: L3("btn-solid va btn-outline", 'btn-solid и btn-outline', 'btn-solid and btn-outline'),
      c: L3("theme-… — rang", 'theme-… — цвет', 'theme-… — color'),
      d: L3("Tugma saytdan → moslash", 'Кнопка с сайта → настройка', 'Button from the site → adjust')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});
delete C.t5;
delete C.fin;

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — билеты ученика (т4) и его код; плашки загораются за речью.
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
  const own = store.get('myDoc') || p2pTicketDoc(pick, [p2Btn('btn-solid theme-success', pick(P2.buy)), p2Btn('btn-outline theme-success', pick(P2.prices))]);
  const keys = Object.keys(c.roles);
  const COLS = ['#FA4F28', '#7C5CFA', '#0FA38E', '#F59E0B'];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finishP1} /></>}>
      <Sheet cls="cp-sheet cp-fin">
        <KzAsk text={c.ask} />
        <div className="cp-work">
          <div className="cp-side">
            <CpBrowser tabs={tabs} cur={3}><BpPage full={own} /></CpBrowser>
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
