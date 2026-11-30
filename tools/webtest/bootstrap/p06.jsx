// =============================================================================
// ТЕСТЫ К УРОКУ 6 «Spinner и placeholder: сайт загружается» (часть 2 урока Bootstrap 3 «Загрузка и изображения», 30.11.2026) — 5 вопросов.
// Тема части: спиннер — знак загрузки (spinner-border — кольцо, spinner-grow — растущая точка; role="status" и скрытое
// Loading...), цвет спиннера — fg-* (text-* — имя из старых примеров), заглушка placeholder без col-… не видна;
// Spinner и Placeholder — в разделе Components сайта.
// Вопросы 1 (что значит спиннер), 3 (fg-success) и 4 (заглушка без col-6) — прежние из l03.jsx (t3, t4, t5; в t5 вариант
// «Loading... внутри span» заменён на role="status": текст внутри заглушки тоже дал бы ей ширину), 2 (spinner-grow)
// и 5 (раздел сайта) — новые. Верные ответы: A, D, C, B, B. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'zagruzka-i-izobrazheniya';
const QS = [
  { id: 'bootstrap-03q2t1', target: 'bootstrap-03q2', ptype: 'Bootstrap', tag: 'spinner', correct: 0,
    vis: () => { const src = `<div class="spinner-border fg-primary" role="status">\n  <span class="visually-hidden">Loading...</span>\n</div>`; return <WqVis code={src} html={src} bs={BS_CSS} vw={120} />; },
    uz: { ctx: "Saytda shunday aylanib turgan belgi paydo bo'ldi.", q: 'Bu belgi foydalanuvchiga nimani bildiradi?', opts: ["Sahifa hali yuklanayotganini", "Bu joyni bosish mumkinligini", "Saytda xato chiqqanini", "Rasm burchaklari yumaloqligini"],
      ok: "Juda zo'r! Bu spinner: u «kuting, yuklanyapti» deydi. Yashirin Loading... yozuvini ekranni o'qiydigan dastur aytib beradi.", hint: "Telefoningizda video yoki o'yin ochilayotganda nima aylanadi? Koddagi yashirin so'zni o'qib ko'ring.", alt: "Ko'k aylanuvchi spinner" },
    ru: { ctx: 'На сайте появился такой крутящийся значок.', q: 'Что этот значок сообщает посетителю?', opts: ['Что страница ещё загружается', 'Что на это место можно нажать', 'Что на сайте случилась ошибка', 'Что у картинки скруглены углы'],
      ok: 'Отлично! Это спиннер: он говорит «подожди, загружается». Спрятанное Loading... прочитает программа, озвучивающая экран.', hint: 'Что крутится на телефоне, пока открывается видео или игра? Прочитай спрятанное слово в коде.', alt: 'Синий крутящийся спиннер' },
    en: { ctx: 'A spinning sign like this appeared on the site.', q: 'What does this sign tell the visitor?', opts: ['That the page is still loading', 'That this spot can be clicked', 'That the site has an error', 'That the picture has round corners'],
      ok: 'Great! It’s a spinner: it says “wait, loading”. A screen reader reads out the hidden Loading... text.', hint: 'What spins on your phone while a video or game opens? Read the hidden word in the code.', alt: 'A blue spinning spinner' } },
  { id: 'bootstrap-03q2t2', target: 'bootstrap-03q2', ptype: 'Bootstrap', tag: 'spinner-grow', correct: 3, mono: true,
    vis: () => <WqVis code={`<div class="___ fg-primary"\n     role="status"></div>`} html={`<div class="spinner-grow fg-primary" role="status"></div>`} bs={BS_CSS} vw={120} mark={[1]} />,
    uz: { ctx: "Aylanuvchi halqa kerak emas. Sahifadagidek kattalashib, so'nib turadigan nuqta kerak.", q: "Bo'sh joyga qaysi so'z yoziladi?", opts: ['spinner', 'spinner-border', 'placeholder-wave', 'spinner-grow'],
      ok: "Ajoyib! spinner-grow nuqtani kattalashtirib, so'ndirib turadi. spinner-border esa aylanuvchi halqa chizadi.", hint: "Saytdagi Spinner sahifasida ikki xil spinner bor edi: halqa va nuqta. Nuqtaning so'zi qanday edi?", alt: "Ko'k nuqta-spinner va uning kodi" },
    ru: { ctx: 'Крутящееся кольцо не нужно. Нужна точка, которая растёт и гаснет, как на странице.', q: 'Какое слово пишется на пустое место?', opts: ['spinner', 'spinner-border', 'placeholder-wave', 'spinner-grow'],
      ok: 'Здорово! spinner-grow то увеличивает точку, то гасит её. А spinner-border рисует крутящееся кольцо.', hint: 'На странице Spinner сайта было два спиннера: кольцо и точка. Как называлась точка?', alt: 'Синяя точка-спиннер и её код' },
    en: { ctx: 'We don’t need a spinning ring. We need a dot that grows and fades, like on the page.', q: 'Which word goes in the empty spot?', opts: ['spinner', 'spinner-border', 'placeholder-wave', 'spinner-grow'],
      ok: 'Nice work! spinner-grow makes the dot grow and fade. spinner-border draws a spinning ring.', hint: 'The Spinner page on the site had two spinners: a ring and a dot. What was the dot called?', alt: 'A blue dot spinner and its code' } },
  { id: 'bootstrap-03q2t3', target: 'bootstrap-03q2', ptype: 'Bootstrap', tag: 'spinner-color', correct: 2, mono: true,
    vis: () => <WqVis code={`<div class="spinner-border ___"\n     role="status"></div>`} html={`<div class="spinner-border fg-success" role="status"></div>`} bs={BS_CSS} vw={120} mark={[1]} />,
    uz: { ctx: "Spinner sahifadagidek yashil bo'lishi kerak.", q: "Bo'sh joyga qaysi so'z yoziladi?", opts: ['text-success', 'bg-success', 'fg-success', 'spinner-green'],
      ok: "To'ppa-to'g'ri! Spinner chizig'i matn rangini oladi, matn rangini esa fg so'zi beradi. text-success eski misollarda uchraydi.", hint: "Spinner chizig'i qaysi rangni oladi: fonnikinimi yoki matnnikinimi? Matn rangi so'zlari qanday boshlanardi?", alt: "Yashil spinner" },
    ru: { ctx: 'Спиннер должен стать зелёным, как на странице.', q: 'Какое слово пишется на пустое место?', opts: ['text-success', 'bg-success', 'fg-success', 'spinner-green'],
      ok: 'Верно! Линия спиннера берёт цвет текста, а цвет текста задаёт fg. text-success встречается в старых примерах.', hint: 'Какой цвет берёт линия спиннера: фона или текста? С чего начинались слова цвета текста?', alt: 'Зелёный спиннер' },
    en: { ctx: 'The spinner should be green, like on the page.', q: 'Which word goes in the empty spot?', opts: ['text-success', 'bg-success', 'fg-success', 'spinner-green'],
      ok: 'Right! The spinner line takes the text color, and text color comes from fg. text-success is from old examples.', hint: 'Which color does the spinner line take: background or text? How did the text color words start?', alt: 'A green spinner' } },
  { id: 'bootstrap-03q2t4', target: 'bootstrap-03q2', ptype: 'Bootstrap', tag: 'placeholder', correct: 1,
    vis: (L) => { const T = aqL(L); const src = `<h2>${T('Yangiliklar', 'Новости', 'News')}</h2>\n<p class="placeholder-wave">\n  <span class="placeholder"></span>\n</p>`; return <WqVis code={src} html={src} bs={BS_CSS} mark={[3]} />; },
    uz: { ctx: "Matn yuklanguncha uning o'rnida kulrang chiziq turishi kerak. Lekin chiziq ko'rinmayapti.", q: 'Kodda nima yetishmayapti?', opts: ['p tegida role="status" atributi', "Kenglik so'zi, masalan col-6", "Rang so'zi, masalan fg-secondary", "p tegida placeholder-wave so'zi"],
      ok: "Qoyil! placeholder so'zining o'zida kenglik yo'q. col-6 yozilsa, chiziq qatorning yarmini egallaydi va ko'rinib qoladi.", hint: "Chiziq bor, lekin uning uzunligi nolga teng. Darsda chiziqqa uzunlikni qaysi so'z bergan edi?", alt: "Kulrang chizig'i ko'rinmayotgan sahifa" },
    ru: { ctx: 'Пока текст грузится, на его месте должна стоять серая полоска. Но её не видно.', q: 'Чего не хватает в коде?', opts: ['Атрибута role="status" у p', 'Слова ширины, например col-6', 'Слова цвета, например fg-secondary', 'Слова placeholder-wave у p'],
      ok: 'Именно! У самой заглушки нет ширины. С col-6 она займёт половину строки, и полоска появится.', hint: 'Полоска есть, но её длина равна нулю. Какое слово в уроке давало заглушке длину?', alt: 'Страница с невидимой заглушкой' },
    en: { ctx: 'While text loads, a grey bar should stand in its place. But the bar isn’t visible.', q: 'What is missing in the code?', opts: ['role="status" on the p tag', 'A width word, like col-6', 'A color word, like fg-secondary', 'placeholder-wave on the p tag'],
      ok: 'Exactly! The placeholder itself has no width. With col-6 it takes half the line, and the bar appears.', hint: 'The bar is there, but its length is zero. Which word gave the placeholder a length in the lesson?', alt: 'A page with an invisible placeholder' } },
  { id: 'bootstrap-03q2t5', target: 'bootstrap-03q2', ptype: 'Bootstrap', tag: 'sayt', correct: 1, mono: true,
    vis: () => <WqVis html={`<div class="spinner-border fg-primary" role="status"></div>\n<p class="placeholder-wave">\n  <span class="placeholder col-6"></span>\n  <span class="placeholder col-9"></span>\n</p>`} bs={BS_CSS} vw={300} />,
    uz: { ctx: "Spinner va kulrang chiziqlar misolini saytdan nusxalamoqchisiz.", q: "getbootstrap.com saytining qaysi bo'limini ochasiz?", opts: ['Content', 'Components', 'Utilities', 'Forms'],
      ok: "Topdingiz! Spinner va Placeholder tayyor bo'laklar, shuning uchun ular Components bo'limida turadi. Alert ham o'sha yerda edi.", hint: "Saytda tayyor bo'laklar alohida bo'limda turadi. Alert e'loni qaysi bo'limdan olingan edi?", alt: "Spinner va kulrang chiziqlar turgan sahifa" },
    ru: { ctx: 'Хочешь скопировать с сайта пример спиннера и серых полосок.', q: 'Какой раздел getbootstrap.com откроешь?', opts: ['Content', 'Components', 'Utilities', 'Forms'],
      ok: 'В точку! Spinner и Placeholder — готовые детали, поэтому они в разделе Components. Alert тоже был там.', hint: 'Готовые детали лежат на сайте в отдельном разделе. Из какого раздела мы брали Alert?', alt: 'Страница со спиннером и серыми полосками' },
    en: { ctx: 'You want to copy a spinner and grey bars example from the site.', q: 'Which getbootstrap.com section do you open?', opts: ['Content', 'Components', 'Utilities', 'Forms'],
      ok: 'Spot on! Spinner and Placeholder are ready-made parts, so they’re in Components. Alert was there too.', hint: 'Ready-made parts have their own section on the site. Which section did we take Alert from?', alt: 'A page with a spinner and grey bars' } }
];
