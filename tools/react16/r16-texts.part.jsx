// ТЕКСТЫ УРОКА 16 «Массивы и map()». Узбекский — дословно из решения (docs/resheniya-react/urok-16.md, раздел 3), русский и
// английский — тем же смыслом. s6.say[1] решения разделён на две реплики (вторая — после второго опыта). «sariq yozuv» решения заменено на «ogohlantirish»: предупреждение React о key — console.error,
// в Chrome строка красная (как в Уроке 3). Сверх решения (печатное и подсказки): eyebrow, askDone, ask показов, s3.ph / hints /
// no.empty / cyr / syntax / other, s5.askTwin / askDone / opts, s6.ask / askDone, s7.askDone / hints / no.order, s8.askFix /
// askDone / hints / last / no.fix, s9.askDone / ph / hints / checks / no (кроме noKey и count), e1.ask / roles.
const C = {
  s1: {
    eyebrow: L3("Qo'lda yozilgan ro'yxat", 'Список вручную', 'A hand-written list'),
    say: [
      L3("Do'kondagi narsalar items massivida turibdi. Lekin sahifadagi ro'yxatni qo'lda yozganman. Massivga sehrli toshni qo'shdim. Qani, «Saqlash»ni bosing.", 'Вещи лавки лежат в массиве items. Но список на странице я написал вручную. Я добавил в массив волшебный камень. Ну-ка, нажми «Сохранить».', 'The shop items are in the items array. But I wrote the list on the page by hand. I added a magic stone to the array. Go on, press «Save».'),
      L3("Sahifa o'zgarmadi! Qo'lda yozilgan ro'yxat massivni bilmaydi. Bugun ro'yxatni massivning o'zidan yasaymiz.", 'Страница не изменилась! Список, написанный вручную, не знает о массиве. Сегодня мы построим список из самого массива.', 'The page did not change! A hand-written list knows nothing about the array. Today we build the list from the array itself.'),
      L3("Do'stim aytdi: ro'yxatning har bir elementiga key kerak. Menimcha, key shunchaki bezak, ro'yxat usiz ham ishlaydi. Siz nima deysiz? Tekshiramiz.", 'Друг сказал: каждому элементу списка нужен key. По-моему, key — просто украшение, список работает и без него. Что скажешь? Проверим.', "A friend said every item in a list needs a key. I think key is just decoration, and the list works without it. What do you think? Let's check.")
    ],
    ask: L3("«Saqlash»ni bosing", 'Нажми «Сохранить»', 'Press «Save»'),
    askDone: L3("Topishmoq: key shunchaki bezakmi?", 'Загадка: key — просто украшение?', 'Riddle: is key just decoration?')
  },
  s2: {
    eyebrow: L3("map ro'yxat yasaydi", 'map строит список', 'map builds a list'),
    say: [
      L3("JavaScript darslaridagi map'ni eslaysizmi? U massivning har bir elementidan yangi narsa yasaydi. Bu yerda har bir narsadan li tegini yasaymiz.", 'Помнишь map из уроков JavaScript? Он делает из каждого элемента массива что-то новое. Здесь из каждой вещи мы сделаем тег li.', 'Remember map from the JavaScript lessons? It makes something new from every element of an array. Here we make an li tag from every item.'),
      L3("Oldin nomli funksiya bilan, keyin qisqa strelka bilan. Mana, to'rtta narsa, sehrli tosh ham chiqdi! Massivga qo'shsak, ro'yxat o'zi o'sadi.", 'Сначала функцией с именем, потом короткой стрелкой. Вот, четыре вещи, и волшебный камень тоже появился! Добавим в массив — список вырастет сам.', 'First with a named function, then with a short arrow. Look, four items, the magic stone is there too! If we add to the array, the list grows by itself.'),
      L3("Lekin konsolda ogohlantirish chiqdi: har bir elementga key kerak. Hozircha bunga qaramay turamiz.", 'Но в консоли появилось предупреждение: каждому элементу нужен key. Пока не будем на него смотреть.', 'But a warning appeared in the console: every element needs a key. We will not look at it just yet.')
    ],
    help: [
      L3("map ichidagi strelkaga va sahifadagi ro'yxatga qarang.", 'Посмотри на стрелку внутри map и на список на странице.', 'Look at the arrow inside map and at the list on the page.'),
      L3("map massivdagi har bir narsadan JSX yasaydi va ularni yangi massivga yig'adi.", 'map делает JSX из каждой вещи массива и собирает их в новый массив.', 'map makes JSX from every item of the array and collects them into a new array.'),
      L3("Har bir o'quvchiga bittadan kartochka tarqatgandek.", 'Как раздать каждому ученику по карточке.', 'Like handing out one card to each student.')
    ],
    ask: L3("Kuzating: ro'yxat massivdan yasaladi", 'Смотри: список строится из массива', 'Watch: the list is built from the array'),
    askDone: L3("map har bir narsadan li yasadi", 'map сделал li из каждой вещи', 'map made an li from every item')
  },
  s3: {
    eyebrow: L3("map'ni yozamiz", 'Пишем map', 'Writing map'),
    ask: [
      L3("Nuqtadan keyin kerakli nomni yozing: u har bir narsadan li yasasin", 'Напиши после точки нужное имя: пусть оно делает li из каждой вещи', 'After the dot, write the right name: let it make an li from every item'),
      L3("Strelkadan keyin har bir narsadan nima yasalishini yozing", 'Напиши после стрелки, что делается из каждой вещи', 'After the arrow, write what is made from every item')
    ],
    askDone: L3("Ro'yxat massivdan yasaldi", 'Список построен из массива', 'The list is built from the array'),
    ph: [L3("nom", 'имя', 'name'), L3("teg", 'тег', 'tag')],
    hints: [
      [
        L3("Massivning har bir narsasidan yangi narsa yasaydigan nom kerak. JavaScript darslari esingizdami?", 'Нужно имя, которое делает новое из каждой вещи массива. Помнишь уроки JavaScript?', 'You need the name that makes something new from every item of the array. Remember the JavaScript lessons?'),
        L3("forEach hech narsa qaytarmaydi. Yangi massiv qaytaradigani kerak.", 'forEach ничего не возвращает. Нужен тот, что возвращает новый массив.', 'forEach returns nothing. You need the one that returns a new array.'),
        L3("Pastdagi namunaga qarang va xuddi shunday yozing.", 'Посмотри на образец внизу и напиши так же.', 'Look at the sample below and write the same.')
      ],
      [
        L3("Har bir narsa ro'yxatning bitta qatori bo'lishi kerak.", 'Каждая вещь должна стать одной строкой списка.', 'Every item has to become one line of the list.'),
        L3("li tegini yozing, ichida jingalak qavsda strelkadagi nom tursin.", 'Напиши тег li, а внутри в фигурных скобках — имя из стрелки.', 'Write an li tag, and inside it, in curly braces, the name from the arrow.'),
        L3("Pastdagi namunaga qarang va xuddi shunday yozing.", 'Посмотри на образец внизу и напиши так же.', 'Look at the sample below and write the same.')
      ]
    ],
    no: {
      forEach: L3("forEach har bir narsani aylanib chiqadi, lekin hech narsa qaytarmaydi. Sahifa bo'sh qoldi.", 'forEach обходит каждую вещь, но ничего не возвращает. Страница осталась пустой.', 'forEach goes through every item but returns nothing. The page stayed empty.'),
      filter: L3("Hechqisi yo'q! filter narsalarni ajratib oladi, teg yasamaydi. So'zlar bir-biriga yopishib qoldi.", 'Ничего страшного! filter отбирает вещи, а теги не делает. Слова слиплись.', 'No problem! filter picks items out, it does not make tags. The words stuck together.'),
      find: L3("Unday emas: find faqat bitta narsani topadi.", 'Не так: find находит только одну вещь.', 'Not like that: find finds only one item.'),
      case: L3("map kichik harflar bilan yoziladi.", 'map пишется маленькими буквами.', 'map is written in lowercase letters.'),
      noBraces: L3("Jingalak qavssiz item so'zining o'zi chiqdi. Qutini jingalak qavs ichiga oling.", 'Без фигурных скобок вышло само слово item. Возьми коробку в фигурные скобки.', 'Without curly braces, the word item itself came out. Put the box inside curly braces.'),
      noLi: L3("Hechqisi yo'q! So'zlar chiqdi, lekin bir qatorga yopishib qoldi. Har birini li tegiga o'rang.", 'Ничего страшного! Слова вышли, но слиплись в одну строку. Оберни каждое в тег li.', 'No problem! The words came out but stuck together in one line. Wrap each in an li tag.'),
      block: L3("Strelkadan keyin jingalak qavs ochildi, endi u funksiya tanasi: return yo'q, sahifa bo'sh. Qavssiz li tegini yozing.", 'После стрелки открылась фигурная скобка, теперь это тело функции: return нет, страница пустая. Напиши тег li без скобок.', 'A curly brace opened after the arrow, now it is a function body: there is no return, the page is empty. Write the li tag without braces.'),
      str: L3("Unday emas: qo'shtirnoq ichidagi teglar matn bo'lib chiqdi. JSX tegini qo'shtirnoqsiz yozing.", 'Не так: теги в кавычках вышли текстом. Напиши тег JSX без кавычек.', 'Not like that: the tags in quotes came out as text. Write the JSX tag without quotes.'),
      whole: L3("Har bir qatorga butun massiv tushib qoldi. Strelkadagi bitta narsa nomini yozing.", 'В каждую строку попал весь массив. Напиши имя одной вещи из стрелки.', 'The whole array landed in every line. Write the name of one item from the arrow.'),
      syntax: L3("Hechqisi yo'q! Qizil oyna chiqdi: qavslar va teglarni tekshiring.", 'Ничего страшного! Вышло красное окно: проверь скобки и теги.', 'No problem! A red window came up: check the brackets and tags.'),
      other: L3("Unday emas. Sahifaga qarang: ro'yxatda massivdagi narsalar chiqishi kerak.", 'Не так. Посмотри на страницу: в списке должны выйти вещи из массива.', 'Not like that. Look at the page: the list should show the items from the array.'),
      empty: L3("Oldin maydonga yozing.", 'Сначала напиши в поле.', 'Write in the field first.'),
      cyr: L3("Kodda faqat lotin harflari bo'ladi. Klaviaturani almashtiring.", 'В коде только латинские буквы. Переключи клавиатуру.', 'Code uses only Latin letters. Switch your keyboard.')
    },
    ok: L3("Barakalla! Ro'yxat massivdan yasaldi.", 'Молодец! Список построен из массива.', 'Well done! The list is built from the array.')
  },
  s4: {
    eyebrow: L3("key nima", 'Что такое key', 'What key is'),
    say: [
      L3("Endi key. Har bir li tegiga key atributini beramiz: narsaning nomi. Ogohlantirish yo'qoldi.", 'Теперь key. Даём каждому тегу li атрибут key: имя вещи. Предупреждение исчезло.', 'Now key. We give every li tag a key attribute: the name of the item. The warning is gone.'),
      L3("key bu elementning pasporti, ya'ni React uni shu orqali taniydi degani. Qo'shnilar o'rtasida key takrorlanmasligi kerak. Sahifada esa u ko'rinmaydi.", 'key — это паспорт элемента, то есть по нему React его узнаёт. Среди соседей key не должен повторяться. А на странице его не видно.', 'key is the passport of an element, that is, React recognises it by key. Among its neighbours a key must not repeat. And it is not visible on the page.')
    ],
    help: [
      L3("li tegidagi key atributiga va toza konsolga qarang.", 'Посмотри на атрибут key у тега li и на чистую консоль.', 'Look at the key attribute on the li tag and at the clean console.'),
      L3("key har bir elementni boshqalardan ajratib turadi.", 'key отличает каждый элемент от остальных.', 'key tells every element apart from the others.'),
      L3("Sinfda har bir o'quvchining o'z raqami bor, adashtirib bo'lmaydi.", 'В классе у каждого ученика свой номер — не перепутаешь.', 'In a class every student has their own number, so nobody gets mixed up.')
    ],
    ask: L3("Kuzating: key qo'shilganda nima o'zgaradi?", 'Смотри: что изменится, когда добавим key?', 'Watch: what changes when we add key?'),
    askDone: L3("key qo'shildi, konsol toza", 'key добавлен, консоль чистая', 'key added, the console is clean')
  },
  s5: {
    eyebrow: L3("Nima chiqadi?", 'Что выйдет?', 'What will show?'),
    ask: L3("Nima bo'ladi? Variantni tanlang", 'Что будет? Выбери вариант', 'What will happen? Choose an option'),
    askTwin: L3("Yana bittasi: nima bo'ladi?", 'Ещё один: что будет?', 'One more: what will happen?'),
    askDone: L3("Ro'yxat qoidalarini bilasiz", 'Ты знаешь правила списков', 'You know the rules of lists'),
    right: L3("To'ppa-to'g'ri! Massivdan ro'yxat yasash qoidalarini bilasiz.", 'В точку! Ты знаешь правила, как строить список из массива.', 'Spot on! You know the rules for building a list from an array.'),
    why: L3("Qiziq-a? Strelkadan keyin jingalak qavs ochilsa, return yozish shart. Usiz funksiya hech narsa qaytarmaydi.", 'Интересно, да? Если после стрелки открылась фигурная скобка, return обязателен. Без него функция ничего не возвращает.', 'Interesting, right? If a curly brace opens after the arrow, return is a must. Without it the function returns nothing.'),
    no: L3("Nuqtadan keyin nima turibdi: map yoki forEach? Strelkadan keyin nima turibdi?", 'Что стоит после точки: map или forEach? Что стоит после стрелки?', 'What comes after the dot: map or forEach? What comes after the arrow?'),
    opts: {
      none: L3("Hech narsa chiqmaydi", 'Ничего не выйдет', 'Nothing shows'),
      list: L3("Ro'yxat chiqadi", 'Выйдет список', 'A list shows'),
      slip: L3("So'zlar yopishib chiqadi", 'Слова выйдут слитно', 'The words stick together'),
      err: L3("Oq sahifa va xato", 'Белая страница и ошибка', 'White page and an error'),
      clean: L3("Ro'yxat, konsol toza", 'Список, консоль чистая', 'A list, the console is clean'),
      dup: L3("Ro'yxat va konsolda ogohlantirish", 'Список и предупреждение в консоли', 'A list and a warning in the console'),
      miss: L3("Ikkinchi qilich chiqmaydi", 'Второй меч не выйдет', 'The second sword will not show')
    }
  },
  s6: {
    eyebrow: L3("key nega kerak", 'Зачем нужен key', 'Why key is needed'),
    say: [
      L3("Endi topishmoqni tekshiramiz. Sumkada galochkalar bor, key esa tartib raqami. Qalqonga galochka qo'yib, birinchi narsani o'chiramiz.", 'Теперь проверим загадку. В сумке галочки, а key — порядковый номер. Ставим галочку у щита и удаляем первую вещь.', "Now let's check the riddle. The bag has tick boxes, and the key is the position number. We tick the shield and delete the first item."),
      L3("Voy, galochka kalitga sakrab o'tdi! React raqamga qaradi, raqamlar esa siljib ketdi.", 'Ой, галочка перепрыгнула на ключ! React смотрел на номер, а номера сдвинулись.', 'Oops, the tick jumped to the key! React looked at the number, and the numbers shifted.'),
      L3("Endi key sifatida narsa nomini beramiz va yana sinaymiz: galochka qalqonda qoldi.", 'Теперь дадим key имя вещи и попробуем снова: галочка осталась у щита.', 'Now we give the item name as the key and try again: the tick stayed on the shield.'),
      L3("Topishmoq yechildi: key bezak emas. React key orqali qaysi element qaysi ekanini biladi.", 'Загадка разгадана: key не украшение. По key React знает, какой элемент какой.', 'Riddle solved: key is not decoration. Through key React knows which element is which.')
    ],
    help: [
      L3("Galochkaga qarang: birinchi safar sakradi, ikkinchi safar joyida qoldi.", 'Посмотри на галочку: в первый раз она прыгнула, во второй осталась на месте.', 'Look at the tick: the first time it jumped, the second time it stayed in place.'),
      L3("key o'zgarmas va takrorlanmas bo'lishi kerak, masalan nom yoki id.", 'key должен не меняться и не повторяться, например имя или id.', 'key must not change and must not repeat, for example a name or an id.'),
      L3("Navbatda raqam bilan emas, ism bilan chaqirishgandek: bittasi ketsa ham hech kim adashmaydi.", 'Как в очереди зовут не по номеру, а по имени: даже если кто-то ушёл, никто не путается.', 'Like being called by name in a queue, not by number: even if someone leaves, nobody gets confused.')
    ],
    ask: L3("Kuzating: galochka qayerda qoladi?", 'Смотри: где останется галочка?', 'Watch: where will the tick stay?'),
    askDone: L3("key bezak emas", 'key — не украшение', 'key is not decoration'),
    tagI: L3("key: tartib raqami", 'key: порядковый номер', 'key: position number'),
    tagN: L3("key: narsa nomi", 'key: имя вещи', 'key: item name')
  },
  s7: {
    eyebrow: L3("Qahramonlar ro'yxati", 'Список героев', 'The hero list'),
    ask: L3("Qahramonlar ro'yxatini bo'laklardan yig'ing", 'Собери список героев из кусочков', 'Build the hero list from the pieces'),
    askDone: L3("Ro'yxat o'zi o'sadi", 'Список растёт сам', 'The list grows by itself'),
    hints: [
      L3("Ro'yxat ul tegidan boshlanadi, ichida esa map qatori turadi.", 'Список начинается с тега ul, а внутри стоит строка с map.', 'The list starts with the ul tag, and the map line sits inside it.'),
      L3("map qatori shunday tartibda: massiv va map, strelka, key bilan li, nom, li yopiladi, qavslar yopiladi.", 'Строка map идёт так: массив и map, стрелка, li с key, имя, li закрывается, скобки закрываются.', 'The map line goes like this: the array and map, the arrow, li with key, the name, li closes, the brackets close.'),
      L3("Yonib turgan bo'lakni bosing.", 'Нажми на горящий кусочек.', 'Tap the glowing piece.')
    ],
    no: {
      forEach: L3("forEach hech narsa qaytarmaydi. map kerak.", 'forEach ничего не возвращает. Нужен map.', 'forEach returns nothing. You need map.'),
      block: L3("Hechqisi yo'q! Jingalak qavs bilan return kerak bo'ladi. Qavssiz strelkani oling.", 'Ничего страшного! С фигурной скобкой понадобится return. Возьми стрелку без скобки.', 'No problem! With a curly brace you would need return. Take the arrow without the brace.'),
      sameKey: L3("Unday emas: hamma elementga bir xil key berildi. Har biriga o'z nomini bering.", 'Не так: всем элементам дан один и тот же key. Дай каждому его имя.', 'Not like that: every element got the same key. Give each one its own name.'),
      order: L3("Bu bo'lak keyinroq keladi. Qatorni chapdan o'ngga yig'ing.", 'Этот кусочек идёт позже. Собирай строку слева направо.', 'This piece comes later. Build the line from left to right.')
    },
    ok: L3("Juda zo'r! Oltita qahramon bo'lsa ham, ro'yxat o'zi o'sadi.", 'Очень круто! Даже если героев шесть, список вырастет сам.', 'Awesome! Even with six heroes, the list grows by itself.')
  },
  s8: {
    eyebrow: L3("Buzilgan ro'yxat", 'Сломанный список', 'A broken list'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и исправь', 'Tap the broken line and fix it'),
    askFix: L3("Endi to'g'ri tuzatishni tanlang", 'Теперь выбери верное исправление', 'Now choose the right fix'),
    askDone: L3("Uchala ro'yxat ishlayapti", 'Все три списка работают', 'All three lists work'),
    say3: L3("Sahifa joyida, lekin konsolda ogohlantirish bor. Kichik ogohlantirish ham katta xatoga olib kelishi mumkin. Qaysi qatorda key yo'q?", 'Страница на месте, но в консоли предупреждение. Даже маленькое предупреждение может привести к большой ошибке. В какой строке нет key?', 'The page is in place, but there is a warning in the console. Even a small warning can lead to a big bug. Which line has no key?'),
    hints: [
      L3("Sahifaga va konsolga qarang: nima chiqmayapti yoki nima haqida ogohlantirish bor?", 'Посмотри на страницу и консоль: чего не хватает или о чём предупреждение?', 'Look at the page and the console: what is missing, or what is the warning about?'),
      L3("Ro'yxatni map qatori yasaydi. Shu qatorni bosing.", 'Список делает строка с map. Нажми эту строку.', 'The map line makes the list. Tap that line.')
    ],
    last: [
      L3("map o'rniga nima yozilgan? Ro'yxatni faqat map yasay oladi.", 'Что написано вместо map? Список делает только map.', 'What is written instead of map? Only map makes a list.'),
      L3("Strelkadan keyin jingalak qavs bor, return esa yo'q. Qavssiz variantni tanlang.", 'После стрелки фигурная скобка, а return нет. Выбери вариант без скобок.', 'There is a curly brace after the arrow but no return. Choose the option without braces.'),
      L3("li tegida key yo'q. Har bir li o'z nomini key qilib olsin.", 'У тега li нет key. Пусть каждый li получит своё имя как key.', 'The li tag has no key. Let every li take its own name as its key.')
    ],
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      fix: L3("Bu tuzatish ishlamadi. Sahifa va konsolga qarang, boshqasini tanlang.", 'Это исправление не сработало. Посмотри на страницу и консоль и выбери другое.', 'That fix did not work. Look at the page and the console and choose another.')
    },
    ok: L3("Barakalla! Konsol toza.", 'Молодец! Консоль чистая.', 'Well done! The console is clean.')
  },
  s9: {
    eyebrow: L3("Mening ro'yxatim", 'Мой список', 'My list'),
    say: [
      L3("Endi o'z ro'yxatingiz! Massivga uchtadan oltitagacha narsa yozing, ularni map bilan chiqaring va pastida nechta ekanini ko'rsating.", 'Теперь твой список! Напиши в массив от трёх до шести вещей, выведи их через map и покажи внизу, сколько их.', 'Now your own list! Write three to six items into the array, show them with map, and show below how many there are.')
    ],
    ask: L3("Massivni, map qatorini va sonini yozing", 'Напиши массив, строку с map и число', 'Write the array, the map line and the count'),
    askDone: L3("Ro'yxatingiz tayyor", 'Твой список готов', 'Your list is ready'),
    ph: [L3("\"olma\", \"non\", \"suv\"", '"яблоко", "хлеб", "вода"', '"apple", "bread", "water"'), L3("items.map(…)", 'items.map(…)', 'items.map(…)'), L3("nechta", 'сколько', 'how many')],
    hints: [
      L3("Massivga qo'shtirnoq ichida uchta yoki undan ko'p narsa yozing, vergul bilan ajrating.", 'Напиши в массив три вещи или больше в кавычках, через запятую.', 'Write three or more items into the array, in quotes, separated by commas.'),
      L3("Ikkinchi maydonga items va map, strelka, key bilan li yozing. Uchinchisiga massivning uzunligini.", 'Во второе поле — items и map, стрелку, li с key. В третье — длину массива.', 'In the second field write items and map, an arrow, li with key. In the third, the length of the array.'),
      L3("Pastdagi namunaga qarang va o'z narsalaringizni yozing.", 'Посмотри на образец внизу и напиши свои вещи.', 'Look at the sample below and write your own items.')
    ],
    checks: [
      L3("Hammasi massivdan", 'Всё из массива', 'Everything from the array'),
      L3("Har birida key", 'У каждого key', 'Each has a key'),
      L3("Son to'g'ri", 'Число верное', 'The count is right'),
      L3("Konsol toza", 'Консоль чистая', 'The console is clean')
    ],
    no: {
      noKey: L3("Konsolda key haqida ogohlantirish bor.", 'В консоли предупреждение о key.', 'There is a warning about key in the console.'),
      count: L3("Hechqisi yo'q! Son massivga mos emas. Massivning uzunligini oling.", 'Ничего страшного! Число не совпадает с массивом. Возьми длину массива.', 'No problem! The number does not match the array. Take the length of the array.'),
      few: L3("Massivda kamida uchta narsa bo'lsin.", 'Пусть в массиве будет хотя бы три вещи.', 'Let the array have at least three items.'),
      many: L3("Massivda oltitadan ko'p narsa bo'lmasin.", 'Пусть в массиве будет не больше шести вещей.', 'Let the array have no more than six items.'),
      noQuotes: L3("Hechqisi yo'q! So'zlarni qo'shtirnoq ichiga oling, aks holda JavaScript ularni quti deb o'ylaydi.", 'Ничего страшного! Возьми слова в кавычки, иначе JavaScript решит, что это коробки.', 'No problem! Put the words in quotes, otherwise JavaScript thinks they are boxes.'),
      noList: L3("Ro'yxat bo'sh. map bilan yozing, strelkadan keyin jingalak qavssiz.", 'Список пустой. Напиши через map, после стрелки без фигурной скобки.', 'The list is empty. Write it with map, with no curly brace after the arrow.'),
      notAll: L3("Unday emas: ro'yxatdagi yozuvlar massivdagi narsalar bilan bir xil emas.", 'Не так: надписи в списке не совпадают с вещами в массиве.', 'Not like that: the lines in the list do not match the items in the array.'),
      dup: L3("Hechqisi yo'q! Massivda bir xil narsa ikki marta turibdi, key takrorlandi. Har xil narsalar yozing.", 'Ничего страшного! В массиве одна вещь стоит дважды, key повторился. Напиши разные вещи.', 'No problem! The same item is in the array twice, so the key repeats. Write different items.'),
      syntax: L3("Hechqisi yo'q! Qizil oyna chiqdi: qavslar, qo'shtirnoq va teglarni tekshiring.", 'Ничего страшного! Вышло красное окно: проверь скобки, кавычки и теги.', 'No problem! A red window came up: check the brackets, quotes and tags.'),
      crash: L3("Sahifa oq bo'lib qoldi. Konsoldagi qizil yozuvga qarang.", 'Страница стала белой. Посмотри на красную надпись в консоли.', 'The page went white. Look at the red line in the console.'),
      other: L3("Unday emas. Topshiriqni yana bir o'qing va sahifaga qarang.", 'Не так. Прочитай задание ещё раз и посмотри на страницу.', 'Not like that. Read the task again and look at the page.'),
      empty: L3("Uchala maydonga ham yozing.", 'Напиши во все три поля.', 'Write in all three fields.'),
      cyr: L3("Kodda faqat lotin harflari bo'ladi. Klaviaturani almashtiring.", 'В коде только латинские буквы. Переключи клавиатуру.', 'Code uses only Latin letters. Switch your keyboard.')
    },
    ok: L3("Ajoyib! Massivga narsa qo'shsangiz, ro'yxat ham, son ham o'zi o'zgaradi.", 'Отлично! Добавишь вещь в массив — и список, и число изменятся сами.', 'Great! Add an item to the array, and both the list and the count change by themselves.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, key shunchaki bezak degandim? Adashibman! key bo'lmasa, React elementlarni adashtiradi. Har bir elementga takrorlanmas key beramiz.", 'Помнишь, я говорил, что key просто украшение? Я ошибся! Без key React путает элементы. Каждому элементу даём неповторимый key.', 'Remember how I said key is just decoration? I was wrong! Without key, React mixes the elements up. We give every element a key that does not repeat.'),
      L3("Ro'yxatni massivdan map bilan yasaymiz, forEach bilan emas. Strelkadan keyin jingalak qavs bo'lsa, return yozamiz.", 'Список строим из массива через map, а не через forEach. Если после стрелки фигурная скобка, пишем return.', 'We build the list from the array with map, not forEach. If there is a curly brace after the arrow, we write return.'),
      L3("Hozircha ro'yxatda oddiy so'zlar. Har bir narsa chiroyli kartochka bo'lsa-chi? Keyingi darsda map bilan komponentlarni birlashtiramiz!", 'Пока в списке простые слова. А если каждая вещь станет красивой карточкой? На следующем уроке соединим map и компоненты!', 'For now the list has plain words. What if every item became a nice card? In the next lesson we combine map with components!')
    ],
    ask: L3("Massivdan ro'yxat yasashni o'rgandingiz", 'Теперь ты умеешь строить список из массива', 'You learned to build a list from an array'),
    roles: {
      arr: L3("massiv → ro'yxat", 'массив → список', 'array → list'),
      map: L3("map, forEach emas", 'map, а не forEach', 'map, not forEach'),
      key: L3("key", 'key', 'key'),
      ret: L3("{ } bo'lsa return", 'есть { } — нужен return', '{ } means return')
    }
  }
};
