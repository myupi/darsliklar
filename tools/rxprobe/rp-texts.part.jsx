// Тексты пробы «Что происходит внутри React» (19.12.2026). Черновик для показа заказчику: без раунда методиста и редактора.
const C = {
  hs: {
    eyebrow: L3("React ichida: useState", 'Внутри React: useState', 'Inside React: useState'),
    say: [
      L3("Keling, React ichiga kiramiz. Sahifa chizilganda funksiya birinchi qatordan ishlaydi. let quti yuz bilan yaratiladi, useState esa qiymatni React xotirasiga qo'yadi.",
        'Заглянем внутрь React. Когда страница рисуется, функция выполняется с первой строки. let создаёт коробку quti со значением сто, а useState кладёт значение в память React.',
        "Let's look inside React. When the page is drawn, the function runs from the first line. let makes the box quti with a hundred, and useState puts the value into React's memory."),
      L3("Bosamiz. quti ellik bo'ldi, lekin sahifa jim. setCoins esa ellikni React xotirasiga qo'ydi va qayta chizishni so'radi.",
        'Нажимаем. quti стало пятьдесят, но страница молчит. А setCoins положил пятьдесят в память React и попросил перерисовать.',
        'We click. quti became fifty, but the page stays quiet. setCoins put fifty into React memory and asked for a re-render.'),
      L3("Funksiya yana boshidan ishladi. Eski qutilar tashlab yuborildi, let quti yana yuz. coins esa xotiradan keldi: ellik! Shuning uchun holat esda qoladi.",
        'Функция снова выполнилась с начала. Старые коробки выброшены, и quti опять сто. А coins пришёл из памяти: пятьдесят! Поэтому состояние и запоминается.',
        "The function ran again from the start. The old boxes were thrown away, and quti is a hundred again. But coins came from memory: fifty! That's why state is remembered.")
    ],
    help: [
      L3("Kod qatoridagi yo'lakka, qutilarga va React xotirasiga qarang.", 'Смотри на полосу в коде, на коробки и на память React.', 'Watch the bar in the code, the boxes and React memory.'),
      L3("Har chizishda funksiya boshidan ishlaydi, holat esa React xotirasida saqlanadi.", 'При каждой отрисовке функция выполняется с начала, а состояние хранится в памяти React.', 'Each render runs the function from the start, while state is kept in React memory.'),
      L3("O'yinda daraja qaytadan boshlanadi, lekin saqlangan tangalar joyida qoladi-ku.", 'В игре уровень начинается заново, а сохранённые монеты остаются.', 'In a game the level restarts, but your saved coins stay.')
    ],
    ask: L3("Kuzating: React qayta chizganda nima bo'ladi", 'Смотри: что происходит, когда React перерисовывает', 'Watch: what happens when React re-renders'),
    askDone: L3("let har safar yangi, holat React xotirasida", 'let каждый раз новый, состояние в памяти React', 'let is new every time, state lives in React memory')
  },
  he: {
    eyebrow: L3("React ichida: useEffect", 'Внутри React: useEffect', 'Inside React: useEffect'),
    say: [
      L3("useEffect sahifa chizilgandan keyin ishlaydi. Har chizishdan keyin React massivga qaraydi: oldingi qiymatni yangisi bilan solishtiradi.",
        'useEffect работает после того, как страница нарисована. После каждой отрисовки React смотрит на массив: сравнивает прежнее значение с новым.',
        'useEffect runs after the page is drawn. After each render React looks at the array: it compares the old value with the new one.'),
      L3("Tanga yuzdan to'qsonga o'zgardi. Farq bor, shuning uchun effekt ishladi.",
        'Монеты стали девяносто вместо ста. Есть разница, поэтому эффект сработал.',
        'Coins went from a hundred to ninety. There is a difference, so the effect ran.'),
      L3("Ism o'zgardi, lekin massivda faqat coins. To'qson va to'qson bir xil, effekt jim.",
        'Поменялось имя, но в массиве только coins. Девяносто и девяносто одинаковые, эффект молчит.',
        'The name changed, but only coins is in the array. Ninety and ninety are the same, so the effect stays quiet.'),
      L3("Endi massiv bo'sh. Solishtiradigan narsa yo'q, shuning uchun effekt faqat birinchi marta ishlaydi.",
        'Теперь массив пустой. Сравнивать нечего, поэтому эффект работает только в первый раз.',
        'Now the array is empty. There is nothing to compare, so the effect runs only the first time.')
    ],
    help: [
      L3("Tartib yo'lagiga va React solishtiradi oynasiga qarang.", 'Смотри на полосу порядка и на окно «React сравнивает».', 'Watch the order strip and the React compares window.'),
      L3("Farq bo'lsa effekt ishlaydi, bo'lmasa jim turadi.", 'Есть разница — эффект работает, нет — молчит.', 'If something differs, the effect runs; if not, it stays quiet.'),
      L3("Qo'ng'iroq faqat eshik ochilganda chalinadi, har safar emas.", 'Звонок звенит, только когда дверь открылась, а не всё время.', 'A doorbell rings only when the door opens, not all the time.')
    ],
    ask: L3("Kuzating: React massivni solishtiradi", 'Смотри: React сравнивает массив', 'Watch: React compares the array'),
    askDone: L3("Farq bor bo'lsa effekt, bo'lmasa jim", 'Есть разница — эффект, нет — тишина', 'A difference means the effect runs, none means quiet')
  }
};
const RP = {
  thisRender: L3("Shu chizish", 'Эта отрисовка', 'This render'),
  renderN: L3("{n}-chizish", 'Отрисовка {n}', 'Render {n}'),
  mem: L3("React xotirasi", 'Память React', 'React memory'),
  memSub: L3("funksiyadan tashqarida", 'вне функции', 'outside the function'),
  empty: L3("hali bo'sh", 'пока пусто', 'empty yet'),
  bell: L3("qayta chizish!", 'перерисовать!', 're-render!'),
  thrown: L3("tashlandi", 'выброшено', 'thrown away'),
  fresh: L3("yangi", 'новая', 'new'),
  fromMem: L3("xotiradan", 'из памяти', 'from memory'),
  order: L3("Tartib", 'Порядок', 'Order'),
  steps: [L3("Chizish", 'Отрисовка', 'Render'), L3("Sahifa ekranda", 'Страница на экране', 'Page on screen'), L3("React solishtiradi", 'React сравнивает', 'React compares'), L3("Effekt", 'Эффект', 'Effect')],
  cmp: L3("React solishtiradi", 'React сравнивает', 'React compares'),
  before: L3("oldin", 'было', 'before'),
  now: L3("endi", 'стало', 'now'),
  first: L3("birinchi chizish: effekt har doim ishlaydi", 'первая отрисовка: эффект работает всегда', 'first render: the effect always runs'),
  diff: L3("farq bor: effekt ishlaydi", 'есть разница: эффект работает', 'different: the effect runs'),
  same: L3("hammasi bir xil: effekt jim", 'всё одинаково: эффект молчит', 'all the same: the effect is quiet'),
  none: L3("solishtiradigan narsa yo'q: jim", 'сравнивать нечего: молчит', 'nothing to compare: quiet')
};
