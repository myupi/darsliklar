// Практика 3 «Космос Коди», ЧАСТЬ 2: rgb и своя планета (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 2 урока 3 «Цвета»: rgb (три луча, от 0 до 255), починка сломанных кодов, свои цвета любым способом.
// hsl в уроке только назван — в практике его нет. Хук — второе «обновление» с новым поворотом: Коди спрашивает
// ученика, какой из трёх способов записи цвета переживёт обновление (ответ — никакой). Задания: т1 НОВОЕ — заменить
// одно число в rgb (включить синий луч), т2 жёлтый фон Солнца через rgb — правило целиком (прежнее т3), т3 починить два
// кода (прежнее т4), т4 своя планета (прежнее т5). Вывод Fin — новый текст: rgb, диапазон, починка, свои цвета.

Object.assign(P3, {
  nep: L3("Neptun", 'Нептун', 'Neptune'),
  nep1: L3("Eng uzoq sayyora", 'Самая далёкая планета', 'The farthest planet'),
  nep2: L3("U yerda kuchli shamollar esadi", 'Там дуют сильнейшие ветры', 'The winds there are fierce')
});

// Четыре страницы части 2: Нептун (новая), Солнце, Земля, своя планета.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'game', c: '#2E86DE', name: P3.nep, file: 'neptun.html' },
  { ico: 'sun', c: '#F59E0B', name: P3.sun, file: 'quyosh.html' },
  { ico: 'leaf', c: '#0FA38E', name: P3.earth, file: 'yer.html' },
  { ico: 'palette', c: '#E44D8A', name: P3.mine, file: 'my.html' }
);
// Хук открыт на первой вкладке части 2 — «Нептун»: цвета записаны тремя способами — hex (фон), rgb (заголовок), названием (текст).
PR.hook = {
  page: p3Page(P3.nep, P3.nep1, P3.nep2),
  css: ['  body { background-color: #0B1D51; }', '  h1 { color: rgb(255, 214, 0); }', '  p { color: lightblue; }']
};

const T3_OLD = C.t3;
const T4_OLD = C.t4;
const T5_OLD = C.t5;

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · НОВОЕ: в готовом rgb заменить последнее число — включить синий луч на полную (рамка в строке).
  (pk) => cpTask(1, {
    kind: 'change-value', single: true, code0: 'h1 { color: rgb(0, 0, 0); }', answer: 'h1 { color: rgb(0, 0, 255); }',
    page: p3Page(P3.nep, P3.nep1, P3.nep2),
    goal: (D) => {
      if (p3Big(D.code)) return C.t1.big;
      return D.same(D.cs('h1', 'color'), 'blue') ? null : C.t1.no;
    },
    sample: ['h1 { color: rgb(255, 0, 0); }'],
    drill: { single: true, code0: 'p { color: rgb(255, 255, 0); }', answer: 'p { color: rgb(255, 255, 255); }',
      goal: (D) => {
        if (p3Big(D.code)) return C.t1.big;
        return D.same(D.cs('p', 'color'), 'white') ? null : C.t1.drillNo;
      } }
  }),
  // Т2 · правило целиком через rgb: жёлтый фон Солнца — красный и зелёный лучи на полную (прежнее т3).
  (pk) => cpTask(2, {
    kind: 'write-rule', code0: '', answer: 'body {\n  background-color: rgb(255, 255, 0);\n}', syms: ['{', '}', ':', ';', '(', ')', ','],
    page: p3Page(P3.sun, P3.sun1, P3.sun2),
    goal: (D) => {
      if (p3Big(D.code)) return C.t2.big;
      if (!D.same(D.cs('body', 'background-color'), 'yellow')) return C.t2.no;
      if (!p3Rgb(D.code)) return C.t2.notRgb;
      return null;
    },
    sample: ['body {', '  background-color: rgb(0, 255, 255);', '}'],
    drill: { code0: '', answer: 'h1 { color: rgb(255, 0, 0); }',
      goal: (D) => {
        if (p3Big(D.code)) return C.t2.big;
        if (!D.same(D.cs('h1', 'color'), 'red')) return C.t2.drillNo;
        if (!p3Rgb(D.code)) return C.t2.notRgb;
        return null;
      } }
  }),
  // Т3 · починить два hex-кода: нет «#»; пять знаков вместо шести. Дополнительная — опечатка в названии (gren) (прежнее т4).
  (pk) => cpTask(3, {
    kind: 'fix', code0: 'h1 { color: 2E86DE; }\np { color: #27AE6; }', answer: 'h1 { color: #2E86DE; }\np { color: #27AE60; }',
    page: p3Page(P3.earth, P3.earth1, P3.earth2), syms: ['{', '}', ':', ';', '#'],
    goal: (D) => (D.same(D.cs('h1', 'color'), '#2E86DE') && D.same(D.cs('p', 'color'), '#27AE60') ? null : C.t3.no),
    sample: ['h1 { color: #8E44AD; }'],
    drill: { single: true, code0: 'h1 { color: gren; }', answer: 'h1 { color: green; }',
      goal: (D) => (D.same(D.cs('h1', 'color'), 'green') ? null : C.t3.drillNo) }
  }),
  // Т4 · своя планета: цвет h1 и фон body; хотя бы один цвет кодом (hex или rgb); заголовок не сливается с фоном (прежнее т5).
  (pk, store) => cpTask(4, {
    kind: 'own-page', big: true, code0: '', syms: ['{', '}', ':', ';', '#', '(', ')', ','],
    answer: 'h1 { color: gold; }\np { color: rgb(255, 255, 255); }\nbody { background-color: #1B1464; }',
    page: p3Page(P3.mine, P3.mine1, P3.mine2),
    list: [
      { t: L3("h1 — rang", 'h1 — цвет', 'h1 — color'), ok: (D) => p3Has(D, 'h1', 'color') },
      { t: L3("body — fon", 'body — фон', 'body — background'), ok: (D) => p3Has(D, 'body', 'background-color') },
      { t: L3("kod bilan: # yoki rgb", 'кодом: # или rgb', 'as a code: # or rgb'), ok: (D) => p3Code(D.code) && D.decls() > 0 }
    ],
    goal: (D) => {
      if (p3Big(D.code)) return C.t4.big;
      if (!p3Has(D, 'h1', 'color')) return C.t4.needH1;
      if (!p3Has(D, 'body', 'background-color')) return C.t4.needBody;
      if (!p3Code(D.code)) return C.t4.needCode;
      if (D.same(D.cs('h1', 'color'), D.cs('body', 'background-color'))) return C.t4.same;
      return null;
    },
    sample: ['h1 { color: #FA4F28; }', 'p { color: white; }', 'body { background-color: rgb(20, 30, 80); }'],
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining koinoti", 'Космос Коди', 'Kodi’s space'),
    say: L3("Birinchi to'rtta sahifani qaytardik, qolgan to'rttasi ham tayyor: Neptun, Quyosh, Yer va o'zingizning sayyorangiz. Bu safar bir narsani bilgim kelyapti: saytimda ranglar uch xil yozilgan, nomi bilan, hex kod bilan va rgb bilan. Yangilash bosilsa, qaysi biri omon qolarkin? Sizningcha, rgb chidaydimi? «Yangilash»ni bosib, birga tekshiramiz.",
      'Первые четыре страницы мы вернули, остальные четыре тоже готовы: Нептун, Солнце, Земля и твоя планета. На этот раз я хочу кое-что узнать: на сайте цвета записаны тремя способами, названием, hex-кодом и через rgb. Если нажать «Обновить», какой из них переживёт обновление? Как думаешь, rgb выдержит? Давай нажмём «Обновить» и проверим вместе.',
      'We brought back the first four pages, and the other four are ready too: Neptune, the Sun, Earth and your own planet. This time I want to find something out: the colors on the site are written three ways, by name, with a hex code and with rgb. If I tap Refresh, which one survives the update? Do you think rgb will hold? Let’s tap “Refresh” and check together.'),
    broke: L3("Hech biri omon qolmadi! Nomi bilan yozilgani ham, hex ham, rgb ham: hammasi birdan ketdi. Fon oqarib qoldi, matn qop-qora bo'ldi, tepadagi varaqlar ham xira tortdi.",
      'Не пережил ни один! И названия, и hex, и rgb ушли разом. Фон побелел, текст почернел, вкладки сверху погасли.',
      'None of them survived! Names, hex and rgb all went at once. The background went white, the text turned black and the tabs at the top went dark.'),
    done: L3("Demak, rangning qanday yozilgani yangilashga baribir ekan: kod o'chsa, hammasi ketadi. Shuning uchun kodni qaytadan yozamiz, bu safar rgb bilan ko'proq mashq qilamiz. Neptunda nurlardan birini yoqamiz, Quyoshda rangni nurlardan yig'amiz, Yerda buzilgan kodlarni tuzatamiz. Oxirgi sahifa esa butunlay sizniki: o'z sayyorangizni o'zingiz bo'yaysiz.",
      'Значит, обновлению всё равно, как записан цвет: исчез код — исчезли цвета. Поэтому пишем код заново, и на этот раз больше тренируем rgb. На Нептуне включим один из лучей, на Солнце соберём цвет из лучей, на Земле починим сломанные коды. Последняя страница целиком твоя: свою планету раскрасишь по-своему.',
      'So the update doesn’t care how a color is written: when the code is gone, the colors are gone. That’s why we write the code again, and this time we practice rgb more. On Neptune we turn on one of the lights, on the Sun we build a color from lights, on Earth we fix broken codes. The last page is all yours: you color your own planet.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Nurlar, tuzatish va o'z sayyorangiz", 'Лучи, починка и своя планета', 'Lights, fixing and your own planet')
  },
  t1: {
    eyebrow: L3("Neptun", 'Нептун', 'Neptune'),
    say: L3("Neptundan boshlaymiz. Sarlavhasi hozir qop-qora, chunki rgb ichidagi uchala nur ham o'chiq turibdi. Neptun esa ko'k sayyora-ku! Uchta nurdan qaysi biri ko'k rang beradi? Uni yoqing-da, sarlavhani Neptunning rangiga bo'yang.",
      'Начнём с Нептуна. Заголовок сейчас чёрный: все три луча в rgb выключены. А Нептун ведь синяя планета! Какой из трёх лучей даёт синий? Включи его и покрась заголовок в цвет Нептуна.',
      'Let’s start with Neptune. The heading is black right now: all three lights in rgb are off. And Neptune is a blue planet! Which of the three lights gives blue? Turn it on and color the heading like Neptune.'),
    ask: L3("Sarlavhani ko'k qiling: kerakli nurni to'liq yoqing", 'Сделай заголовок синим: включи нужный луч на полную', 'Make the heading blue: turn the right light on full'),
    ok: L3("Zo'r! Ko'k nur yondi-yu, sarlavha Neptunning o'zidek ko'k tusga kirdi. Uchta sondan bittasini o'zgartirish yetarli ekan.",
      'Отлично! Синий луч включился, и заголовок стал синим, как Нептун. Оказывается, хватило поменять одно число из трёх.',
      'Great! The blue light came on and the heading turned blue like Neptune. Changing one of the three numbers was enough.'),
    hints: [
      L3("Sarlavha nega qora? Chunki rgb qavsidagi uchala nur o'chiq. Ko'k rang kerak bo'lsa, uchtadan qaysi nurni yoqish kerak?",
        'Почему заголовок чёрный? Потому что все три луча в rgb выключены. Какой из трёх нужно включить, чтобы получился синий?',
        'Why is the heading black? Because all three lights in rgb are off. Which of the three do you turn on to get blue?'),
      L3("Sonlar tartibi doim bir xil: qizil, yashil, ko'k. Demak, ko'k nur oxirgi o'rinda turadi. Uni to'liq yoqish uchun eng katta son kerak: ikki yuz ellik besh.",
        'Порядок чисел всегда один: красный, зелёный, синий. Значит, синий луч стоит последним. Чтобы он горел на полную, нужно самое большое число: двести пятьдесят пять.',
        'The order of the numbers is always the same: red, green, blue. So the blue light comes last. To make it burn on full you need the biggest number: two hundred fifty-five.'),
      L3("Namunada faqat birinchi son ikki yuz ellik besh, shuning uchun sarlavha qizil. Sizga ko'k kerak, demak, ikki yuz ellik beshni oxirgi o'ringa qo'ying.",
        'В образце двести пятьдесят пять только у первого числа, поэтому заголовок красный. Тебе нужен синий: поставь двести пятьдесят пять на последнее место.',
        'In the example only the first number is two hundred fifty-five, so the heading is red. You need blue: put two hundred fifty-five in the last place.')
    ],
    no: L3("Sof ko'k uchun faqat bitta nur yonadi, ikkitasi o'chiq turadi. Sarlavha hali shunday emas: rgb ichidagi sonlarni qaytadan ko'rib chiqing.",
      'Для чисто синего горит только один луч, а два выключены. С заголовком пока не так: посмотри ещё раз на числа в rgb.',
      'For pure blue only one light burns and two are off. The heading isn’t like that yet: look at the numbers inside rgb once more.'),
    big: L3("Ko'k nurga bunaqa katta son yozib bo'lmaydi: nur ikki yuz ellik beshdan kuchli yonmaydi.",
      'Такого большого числа для луча не бывает: сильнее двухсот пятидесяти пяти он не горит.',
      'A light can’t take a number that big: it never burns above two hundred fifty-five.'),
    drill: L3("endi abzaslarni oppoq qiling, yetishmayotgan nurni yoqing", 'теперь сделай абзацы белыми, включи недостающий луч', 'now make the paragraphs white, turn on the missing light'),
    drillNo: L3("Abzaslar hali oppoq emas. Oq uchun uchala nur ham yonishi kerak. Qaysi biri hanuz o'chiq turibdi?",
      'Абзацы пока не белые. Для белого должны гореть все три луча. Какой до сих пор выключен?',
      'The paragraphs aren’t white yet. For white all three lights must be on. Which one is still off?')
  },
  t2: Object.assign({}, T3_OLD, {
    say: L3("Neptun ko'k tusga kirdi! Endi Quyoshga yaqinlashamiz. Bu sahifada kod butunlay yo'q ekan. Butun sahifaning foni sariq bo'lsin, lekin bu safar rangni rgb bilan yozamiz. Ekran har bir rangni uchta nurdan yig'adi-ku. Xo'sh, qaysi nurlar qo'shilsa, sariq chiqadi? Qoidani boshidan oxirigacha o'zingiz yozib ko'ring.",
      'Нептун стал синим! Теперь приближаемся к Солнцу. На этой странице кода нет совсем. Пусть фон всей страницы станет жёлтым, но на этот раз через rgb. Экран ведь собирает каждый цвет из трёх лучей. Какие лучи вместе дают жёлтый? Напиши правило целиком, от начала до конца.',
      'Neptune turned blue! Now we approach the Sun. There’s no code on this page at all. Let’s make the whole page background yellow, but this time with rgb. A screen builds every color from three lights, remember? Which lights together make yellow? Write the whole rule yourself.'),
    hints: [T3_OLD.hints[0], T3_OLD.hints[1],
      L3("Namunada nol birinchi o'rinda turibdi, shuning uchun qizil nur o'chiq va havorang chiqqan. Sariqda esa nol oxirgi o'ringa o'tadi: ko'k nur o'chiq qoladi.",
        'В образце ноль стоит на первом месте, поэтому красный луч выключен и получился голубой. В жёлтом ноль переезжает на последнее место: выключен синий луч.',
        'In the example the zero is in the first place, so the red light is off and the result is cyan. In yellow the zero moves to the last place: the blue light is off.')],
    no: L3("Fon hali sariq emas. Sariq ikkita nurdan chiqadi, uchinchisi o'chiq turadi: sonlarni qizil, yashil, ko'k tartibida o'qib chiqing.",
      'Фон пока не жёлтый. Жёлтый получается из двух лучей, третий выключен: прочитай числа в порядке красный, зелёный, синий.',
      'The background isn’t yellow yet. Yellow comes from two lights, and the third is off: read the numbers in the order red, green, blue.'),
    drillNo: L3("Sarlavha hali qizil tusga kirmadi. Birinchi son qizil nur uchun edi-ku: u to'liq yonib, qolgan ikkitasi o'chib turishi kerak.",
      'Заголовок пока не красный. Первое число — это красный луч: он должен гореть на полную, а два других быть выключены.',
      'The heading isn’t red yet. The first number is the red light: it should burn on full while the other two stay off.'),
    big: L3("Shoshilmang, bunaqa katta son bo'lmaydi: eng kuchli nur ham ikki yuz ellik beshdan oshmaydi.",
      'Такого большого числа не бывает: луч не горит сильнее двухсот пятидесяти пяти.',
      'No number that big: a light can’t go above two hundred fifty-five.')
  }),
  t3: Object.assign({}, T4_OLD, {
    say: L3("Quyosh ham porlab turibdi! Endi o'zimizning uyimiz, Yer sayyorasiga qaytamiz. Bu sahifada ranglarni palitradan shoshib ko'chirgan ekanman, ikkita kod buzilib qolibdi. Brauzer buzilgan kodni tanimaydi-yu, uni o'tkazib yuboradi. Ularni vazifa qatoridagi kodlar bilan solishtirib chiqing-da, ikkalasini ham tuzating.",
      'Солнце тоже светит! Теперь вернёмся домой, на Землю. Здесь я в спешке переписывал цвета из палитры, и два кода сломались. Браузер сломанный код не узнаёт и выбрасывает. Сравни с кодами в строке задания и почини оба.',
      'The Sun is shining too! Now back home, to Earth. I copied the colors from the palette in a hurry here, and two codes broke. The browser doesn’t recognize a broken code and throws it away. Compare with the codes in the task line and fix both.'),
    hints: [T4_OLD.hints[0], T4_OLD.hints[1],
      L3("Pastda butun hex kod namunasi turibdi: panjara belgisi bor, belgilar oltita. Shu namunaga o'xshatib, ikkala kodingizni ham to'ldiring-da, «Tekshirish»ni bosing.",
        'Внизу образец целого hex-кода: решётка есть, знаков шесть. Допиши по нему оба своих кода и нажми «Проверить».',
        'Below is a whole hex code as an example: the hash sign is there and there are six symbols. Complete both of your codes like it and tap Check.')]
  }),
  t4: Object.assign({}, T5_OLD, {
    say: L3("Neptun ham, Quyosh ham, Yer ham o'z ranglarida! Endi koinotga o'zingizning sayyorangizni qo'shamiz: uni o'ylab toping-da, xohlagan rangingizga bo'yang. Sarlavhaga rang tanlang, sahifaga esa fon. Faqat bitta shartim bor: kamida bitta rangni kod bilan yozing, hex yoki rgb bilan. Qaysi shart bajarilgani oyna ostidagi ro'yxatda belgilanib boradi.",
      'Нептун, Солнце и Земля снова в своих цветах! Теперь добавим в космос твою планету: придумай её и раскрась как хочешь. Выбери цвет заголовка и фон страницы. Одно условие: хотя бы один цвет запиши кодом, hex или rgb. Под окном видно, что уже готово.',
      'Neptune, the Sun and Earth are back in their own colors! Now let’s add your own planet to space: invent it and color it however you like. Pick the heading color and the page background. One condition: write at least one color as a code, hex or rgb. Under the window you can see what’s done.'),
    big: L3("Rgb ichida bunaqa katta son bo'lmaydi: nurning kuchi ikki yuz ellik beshdan oshmaydi.",
      'В rgb такого большого числа не бывает: сила луча не больше двухсот пятидесяти пяти.',
      'rgb can’t have a number that big: a light’s strength is at most two hundred fifty-five.')
  }),
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, koinotning hamma sahifasi yana ranglarga to'ldi! Esingizdami, «qaysi usul yangilashdan omon qoladi?» deb so'ragandim? Hech biri qolmagan edi, lekin siz ranglarni baribir qaytardingiz.",
        'Все страницы космоса снова в цвете! Помнишь, я спрашивал: какой способ переживёт обновление? Не пережил ни один, но цвета всё равно вернулись, и вернули их твои правила.',
        'All the space pages are colorful again! Remember, I asked which way survives the update? None did, but the colors came back anyway.') },
      { k: 'a', text: L3("rgb ichida uchta nur turadi: qizil, yashil va ko'k. Neptunda ko'k nurni yoqdingiz, Quyoshda esa qizil bilan yashilni.",
        'В rgb три луча: красный, зелёный и синий. На Нептуне горит синий луч, на Солнце красный и зелёный.',
        'rgb holds three lights: red, green and blue. On Neptune you turned on the blue one, on the Sun the red and the green.') },
      { k: 'b', text: L3("Har bir nur noldan ikki yuz ellik beshgacha yonadi. Undan katta son rgb ichida bo'lmaydi.",
        'Каждый луч горит от нуля до двухсот пятидесяти пяти. Большего числа в rgb не бывает.',
        'Every light burns from zero to two hundred fifty-five. There’s no bigger number in rgb.') },
      { k: 'c', text: L3("Yer sahifasida buzilgan kodlarni ham topdingiz: tushib qolgan panjara belgisini ham, yetishmagan oxirgi belgini ham.",
        'На Земле нашлись и сломанные коды: потерянная решётка и недостающий последний знак.',
        'On Earth you also found the broken codes: the lost hash sign and the missing last symbol.') },
      { k: 'd', text: L3("Sayyorangizning ranglarini o'zingiz tanladingiz. Nomi bilan ham, hex bilan ham, rgb bilan ham yozish mumkin ekan.",
        'Цвета своей планеты — твой выбор: можно названием, hex или rgb.',
        'The colors of your planet were your choice: by name, hex or rgb.') },
      { k: null, text: L3("Keyingi darsda sahifaning fonini chuqurroq o'rganamiz, hatto unga rasm ham qo'yamiz. Sayyorangiz bizni kutib turadi.",
        'На следующем уроке займёмся фоном: поставим на страницу даже картинку. Твоя планета подождёт нас.',
        'Next lesson is about backgrounds: we’ll even put a picture on the page. Your planet will wait for us.') }
    ],
    roles: {
      a: L3("rgb: uchta nur", 'rgb: три луча', 'rgb: three lights'),
      b: L3("nur: 0 dan 255 gacha", 'луч: от 0 до 255', 'light: from 0 to 255'),
      c: L3("tuzatish: «#» va belgilar soni", 'починка: «#» и число знаков', 'fixing: “#” and the number of symbols'),
      d: L3("o'z ranglaringiz", 'свои цвета', 'your own colors')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});
