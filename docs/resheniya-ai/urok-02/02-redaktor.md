Редактор узбекского · Урок 2 «ИИ» «Для кого создаём?» — шаг 2 «В0»
Запуск: 11.12.2026 · тексты к `01-metodist.md` v1. Ключи, которых нет ниже, — прежние (`tools/ai2/ai2.src.jsx`).

## 1. Ответы методисту
1. Да, без пересказа: «Yana salom!» и сразу задача. Строки видны в поле.
2. Оставить: «auditoriya, ya'ni saytni ko'radigan odamlar» — слово дальше в тестах и в уроке 8.
3. s9 — три короткие фразы по событиям; fin — разгадка одной фразой + «hamma uchun — hech kim uchun».

## 2. Замечания
1. «Kichkintoylar» оставляю — живое слово для 1–2 класса.
2. В s5 «qiziqish» впервые — через «ya'ni».
3. В qz R3–R4 вопрос «Qaysi qatorga?» короче прежнего «Qatorni tanlang» по смыслу тот же; оставляю прежний ключ.

## 3. Тексты

### s1
```
say   → L3("Yana salom! Bu safar turnir birinchi va ikkinchi sinflar uchun. Kichkintoylarga sayt yoqarmikan? «Yuborish»ni bosing.",
           'Снова привет! В этот раз турнир для первых и вторых классов. Понравится ли малышам сайт? Нажми «Отправить».',
           'Hi again! This time the tournament is for first and second graders. Will the little ones like the site? Tap “Send”.')
magic → L3("Sayt to'g'ri chiqdi: turnir ham, yozilish ham bor. Lekin birinchi sinf o'quvchisi zerikib qoldi!",
           'Сайт правильный: есть и турнир, и запись. Но первокласснику стало скучно!',
           'The site is right: there’s the tournament and sign-up. But the first grader got bored!')
done  → L3("Nimaga zerikdi? Axir yaxshi sayt hammaga yoqishi kerak-ku! Bugun uchinchi savol: sayt kim uchun?",
           'Почему скучно? Хороший сайт же должен нравиться всем! Сегодня третий вопрос: для кого сайт?',
           'Why bored? A good site should please everyone! Today’s third question: who is the site for?')
```

### s2 (показ «Kim uchun?»)
```
say     → L3("Saytni ko'radigan odamlarni auditoriya deyishadi. Hozir «Kim uchun?» bo'sh — sayt hech kimga moslanmagan.",
             'Тех, кто смотрит сайт, называют аудиторией. Сейчас «Для кого?» пустая — сайт ни под кого не подстроен.',
             'The people who view a site are called the audience. “Who for?” is empty now, so the site fits nobody.')
says[0] → L3("Yetti-sakkiz yoshli bolalar uchun: harflar katta, ranglar yorqin, tugma o'yinchoqdek!", 'Для детей 7–8 лет: буквы крупные, цвета яркие, кнопка как игрушка!', 'For kids aged 7–8: big letters, bright colours, a toy-like button!')
says[1] → L3("Ota-onalar uchun: sokin ranglar, xavfsizlik, narx va jadval.", 'Для родителей: спокойные цвета, безопасность, цены и расписание.', 'For parents: calm colours, safety, prices and the schedule.')
says[2] → L3("Buvi va bobolar uchun: juda katta harflar va telefon raqami.", 'Для бабушек и дедушек: очень крупные буквы и номер телефона.', 'For grandparents: very big letters and the phone number.')
done    → L3("«Nima?» va «Nega?» o'sha-o'sha, faqat «Kim uchun?» o'zgardi — sayt butunlay boshqa!", '«Что?» и «Зачем?» те же, поменялась только «Для кого?» — а сайт совсем другой!', '“What?” and “Why?” stayed the same; only “Who for?” changed, and the site is totally different!')
```

### s3
```
say → L3("Robot to'garagidan buyurtma keldi. Buyurtmaga qarang-da, «Kim uchun?» qatoriga yoshi va kimligini yozing.",
         'Пришёл заказ от кружка роботов. Посмотри на заказ и напиши в «Для кого?» возраст и кто они.',
         'An order came from the robot club. Look at the order and write the age and who they are in “Who for?”.')
```

### s5 (показ «интересы»)
```
say     → L3("Yana bir sir: auditoriya nimani yaxshi ko'radi? Buni qiziqish deyishadi. Hozir promptda faqat yosh bor.",
             'Ещё один секрет: что любит аудитория? Это называют интересами. Сейчас в промпте только возраст.',
             'One more secret: what does the audience like? That’s called interests. Right now the prompt has only the age.')
says[0] → L3("«Komikslarni yaxshi ko'radi» — voy, «Komikslar» kartochkasi chiqdi!", '«Любят комиксы» — ого, появилась карточка «Комиксы»!', '“They love comics”: wow, a “Comics” card appeared!')
says[1] → L3("Sarguzashtlarni qo'shdik — mana, yana bir kartochka.", 'Добавили приключения — вот ещё одна карточка.', 'We added adventures: here’s another card.')
says[2] → L3("O'yin va sovg'alarni yaxshi ko'rsa-chi? Kartochkalar butunlay almashdi.", 'А если любят игры и подарки? Карточки полностью сменились.', 'And if they love games and gifts? The cards changed completely.')
done    → L3("Demak, yoshi bilan birga qiziqishini ham yozamiz.", 'Значит, вместе с возрастом пишем и интересы.', 'So we write the interests along with the age.')
```

### s6
```
say → L3("Hayvonlar bayrami! Buyurtmaga qarang: «Kim uchun?»ga kimlar kelishini va nimani yaxshi ko'rishini yozing.",
         'Праздник животных! Посмотри на заказ: напиши в «Для кого?», кто придёт и что они любят.',
         'An animal festival! Look at the order: in “Who for?”, write who’s coming and what they love.')
```

### qz
```
eyebrow → L3("Tezkor tekshiruv", 'Быстрая проверка', 'Quick check')
say     → L3("Tezkor tekshiruv! Qaysi javob aniqroq va so'zlar qaysi qatorga tushadi?",
             'Быстрая проверка! Какой ответ точнее и в какую строку попадают слова?',
             'Quick check! Which answer is more exact, and which line do the words go in?')
```

### s9 (показ «две аудитории»)
```
say     → L3("Yozgi lagerni bolalar tanlaydi, pulini ota-onalar to'laydi. Hozir sayt faqat bolalar uchun.",
             'Летний лагерь выбирают дети, а платят родители. Сейчас сайт только для детей.',
             'Kids choose the summer camp, but parents pay. Right now the site is just for kids.')
says[0] → L3("Faqat ota-onalarni yozdik — sayt sokin, lekin bolalarga qiziq emas!", 'Написали только родителей — сайт спокойный, но детям неинтересно!', 'We wrote only the parents: the site is calm, but kids find it boring!')
says[1] → L3("Ikkalasini yozdik: tepasi bolalarga yorqin, pastda ota-onalar bo'limi. Hamma xursand!", 'Написали обоих: верх яркий для детей, внизу раздел для родителей. Все довольны!', 'We wrote both: a bright top for kids, a parents’ section below. Everyone’s happy!')
done    → L3("Ikki xil odam ko'rsa, ikkalasini yozamiz: oldin asosiysini.", 'Если смотрят двое разных, пишем обоих: сначала главного.', 'If two kinds of people view it, write both, the main one first.')
```

### s10
```
say → L3("Suzish kursi buyurtmasida ikki xil odam bor. Ikkalasini ham «Kim uchun?»ga yozing.",
         'В заказе курса плавания двое разных людей. Напиши в «Для кого?» обоих.',
         'The swimming course order has two kinds of people. Write both in “Who for?”.')
```

### det
```
say → L3("Detektiv o'yini, endi odamlarni qidiramiz! Sayt kim uchun yaratilgan?",
         'Игра в детектива, теперь ищем людей! Для кого сделан сайт?',
         'Detective game, now we’re looking for people! Who was this site made for?')
```

### s14
```
say      → L3("Endi o'z saytingiz! Uchala qatorni yozing, lekin eng muhimi — sayt kim uchun.",
              'Теперь твой сайт! Напиши три строки, но главное — для кого сайт.',
              'Now it’s your site! Write all three lines, but the key one is who it’s for.')
hints[1] → L3("«Kim uchun?»ga yoshi va qiziqishini yozing. Ikki xil odam ko'rsa, ikkalasini yozing.",
              'В «Для кого?» напиши возраст и интересы. Если смотрят двое разных — напиши обоих.',
              'In “Who for?”, write the age and interests. If two kinds of people view it, write both.')
```

### fin
```
says[0] → L3("Endi bilaman, nega zerikdi! Bolalarga bir narsa kerak, ota-onalarga boshqa. «Hamma uchun» — bu «hech kim uchun».",
             'Теперь понятно, почему было скучно! Детям нужно одно, родителям другое. «Для всех» — это «ни для кого».',
             'Now I know why it was boring! Kids need one thing, parents another. “For everyone” means “for no one”.')
says[1] → L3("Mana uch qatorli promptingiz va saytingiz!", 'Вот твой промпт из трёх строк и сайт!', 'Here’s your three-line prompt and your site!')
says[2] → L3("«Kim uchun?» — yoshi, kimligi va nimani yaxshi ko'rishi.", '«Для кого?» — возраст, кто они и что любят.', '“Who for?”: age, who they are and what they love.')
says[3] → L3("Uyga: promptni haqiqiy sun'iy intellektga yuboring. Keyingi dars — saytning ichida nima bo'ladi?",
             'Дома отправь промпт настоящему ИИ. На следующем уроке — что будет внутри сайта?',
             'At home, send the prompt to a real AI. Next lesson: what goes inside the site?')
```
Плашки ролей «Nima?» и «Nega?» в выводе — прежние, без отдельной фразы.

**Объём речи:** около 320 слов (было около 900).
