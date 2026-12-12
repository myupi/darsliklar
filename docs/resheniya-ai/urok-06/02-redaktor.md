Редактор узбекского · Урок 6 «ИИ» «Как дать ИИ точные требования?» — шаг 2 «В0»
Запуск: 11.12.2026 · тексты к `01-metodist.md` v1. Ключи, которых нет ниже, — прежние (`tools/ai6/ai6.src.jsx`).

## 1. Ответы методисту
1. Две фразы: «U aqlli-ku, nima mumkin emasligini o'zi biladi! Siz-chi?» — оправдание «тежал время» убираю.
2. «Chegara» — как в уроке; слово уже в подсказках и тестах.

## 2. Замечания
1. «Majburiy» и «mumkin emas» — в речи в кавычках-«ёлочках», как на экране.
2. В s8 переход к письму — одна фраза «Mijozlar qoidani oddiy gapirib yozadi».

## 3. Тексты

### s1
```
say   → L3("Assalomu alaykum! Gul do'koniga sayt. Yettinchi qator yangi — qoidalar. Men «hammasi tushunarli» dedim. «Yuborish»ni bosing!",
           'Здравствуй! Сайт цветочного магазина. Седьмая строка новая — правила. Я написал «всё понятно». Нажми «Отправить»!',
           'Hello! A flower shop site. The seventh line is new: rules. I wrote “it’s all clear”. Tap “Send”!')
magic → L3("Voy! Hech kim so'ramagan obuna oynasi, chegirma, chat... Telefonni esa o'zi to'qibdi!",
           'Ого! Окно подписки, скидка, чат — никто не просил... А телефон он выдумал сам!',
           'Whoa! A sign-up popup, a discount, a chat nobody asked for... And it made up the phone number!')
done  → L3("U aqlli-ku, nima mumkin emasligini o'zi biladi! Siz-chi, nima deysiz?",
           'Он же умный, сам знает, что нельзя! А ты как думаешь?',
           'It’s smart, so it knows what’s not allowed! What do you think?')
```

### s2 (показ «mumkin emas»)
```
say     → L3("Qoidaning birinchi qismi — «mumkin emas». Qator bo'sh, shuning uchun sun'iy intellekt o'zicha qo'shdi.",
             'Первая часть правил — «нельзя». Строка пустая, поэтому ИИ добавил своё.',
             'The first part of the rules is “not allowed”. The line is empty, so the AI added its own stuff.')
says[0] → L3("«Mumkin emas: obuna oynasi» — oyna yo'qoldi!", '«Нельзя: окно подписки» — окно пропало!', '“Not allowed: sign-up popup”: the popup is gone!')
says[1] → L3("Chegirma va chatni ham yozdik — sayt toza bo'ldi.", 'Дописали скидку и чат — сайт стал чистым.', 'We added the discount and chat, and the site got clean.')
done    → L3("«Mumkin emas»ga keraksiz narsalarni bittalab nomlab yozamiz.", 'В «нельзя» пишем лишнее, называя каждое по имени.', 'In “not allowed” we name each unwanted thing one by one.')
```

### s3
```
say → L3("Suzish klubi saytda nima bo'lmasligini aytibdi. Xabarni o'qing-da, «Qoidalar?»ga yozing.",
         'Клуб плавания сказал, чего не должно быть на сайте. Прочитай сообщение и напиши в «Правила?».',
         'The swimming club said what must not be on the site. Read the message and write it in “Rules?”.')
```

### s5 (показ «majburiy»)
```
say     → L3("Ikkinchi qism — «majburiy». Kafe saytida telefonni sun'iy intellekt to'qibdi — mehmonlar boshqa joyga qo'ng'iroq qiladi!",
             'Вторая часть — «обязательно». Телефон кафе ИИ выдумал — гости позвонят не туда!',
             'The second part is “required”. The AI made up the café’s phone, so guests will call the wrong place!')
says[0] → L3("«Majburiy: telefon» va haqiqiy raqam — endi to'g'ri!", '«Обязательно: телефон» и настоящий номер — теперь верно!', '“Required: phone” with the real number: now it’s right!')
says[1] → L3("Manzilni ham qo'shdik — saytda alohida qatorda turibdi.", 'Добавили и адрес — он встал на сайте отдельной строкой.', 'We added the address too, and it shows up as its own line.')
done    → L3("«Majburiy»ga albatta bo'lishi kerak narsalarni yozamiz — raqam va manzil bilan.", 'В «обязательно» пишем то, что точно должно быть, — с номером и адресом.', 'In “required” we write what must be there, with the number and address.')
```

### s6
```
say → L3("Robot kursi telefon va manzilini yuboribdi. Ikkalasini «majburiy» qilib yozing.",
         'Курс роботов прислал телефон и адрес. Запиши оба как «обязательно».',
         'The robot course sent its phone and address. Write both as “required”.')
```

### qz
```
eyebrow → L3("Tezkor tekshiruv", 'Быстрая проверка', 'Quick check')
say     → L3("Tezkor tekshiruv! Qaysi qoida aniqroq? Mijozning gapi «majburiy»mi, «mumkin emas»mi yoki chegarami?",
             'Быстрая проверка! Какое правило точнее? Слова клиента — это «обязательно», «нельзя» или ограничение?',
             'Quick check! Which rule is more exact? Are the client’s words “required”, “not allowed” or a limit?')
```

### s8 (показ «chegara и письмо»)
```
say     → L3("Uchinchi qism — chegara. Shaxmat to'garagida tugma juda ko'p — qaysi birini bosish kerak?",
             'Третья часть — ограничения. У шахматного кружка слишком много кнопок — какую нажимать?',
             'The third part is limits. The chess club has way too many buttons. Which one do you press?')
says[0] → L3("«Bitta tugma» — endi faqat bittasi qoldi.", '«Одна кнопка» — теперь осталась только одна.', '“One button”: now there’s just one left.')
says[1] → L3("«Uchtadan ko'p blok emas» — sayt qisqa va tushunarli.", '«Не больше трёх блоков» — сайт короткий и понятный.', '“No more than three blocks”: the site is short and clear.')
says[2] → L3("Mijozlar qoidani oddiy gapirib yozadi. Ingliz tili kursi xabarida uchta qoida yashiringan — mana ular!", 'Клиенты пишут правила обычными словами. В сообщении курса английского спрятаны три правила — вот они!', 'Clients write rules in plain words. The English course’s message hides three rules: here they are!')
done    → L3("Xabardan nima majburiy, nima mumkin emas va qanday chegara borligini ajratamiz.", 'Из сообщения вытаскиваем, что обязательно, что нельзя и какие ограничения.', 'From the message we pull out what’s required, what’s not allowed, and what the limits are.')
```

### s13
```
say → L3("Gitara kursidan xabar keldi. Shoshilmay o'qing-da, qoidaning uchala qismini yozing.",
         'Пришло сообщение от курса гитары. Прочитай не спеша и напиши все три части правил.',
         'A message came from the guitar course. Read it slowly and write all three parts of the rules.')
```

### det
```
say → L3("Detektiv o'yini! Saytda nima bor-u, nima yo'q? Qaysi qoidalar uni bergan?",
         'Игра в детектива! Что есть на сайте, а чего нет? Какие правила его дали?',
         'Detective game! What’s on the site, and what isn’t? Which rules made it?')
```

### s14
```
say → L3("Endi o'z saytingiz! Yettita qatorni yozing, «Qoidalar?»ga nima majburiy va nima mumkin emasligini qo'shing.",
         'Теперь твой сайт! Напиши семь строк, а в «Правила?» — что обязательно и что нельзя.',
         'Now it’s your site! Write all seven lines, and in “Rules?” add what’s required and what’s not allowed.')
```

### fin
```
says[0] → L3("U aqlli, lekin mijozning istagini bilmaydi. Qoida bo'lmasa, o'zidan qo'shadi — gul do'konida shunday bo'ldi.",
             'Он умный, но желаний клиента не знает. Без правил добавляет своё — так и было с цветочным магазином.',
             'It’s smart, but it doesn’t know what the client wants. Without rules it adds its own, just like the flower shop.')
says[1] → L3("Mana yetti qatorli promptingiz va saytingiz — formula to'liq!", 'Вот твой промпт из семи строк и сайт — формула целиком!', 'Here’s your seven-line prompt and your site: the whole formula!')
says[2] → L3("«Qoidalar?» — majburiy, mumkin emas va chegara.", '«Правила?» — обязательно, нельзя и ограничения.', '“Rules?”: required, not allowed and limits.')
says[3] → L3("Uyga: promptni haqiqiy sun'iy intellektga yuboring. Keyingi dars — natijani qanday yaxshilash?",
             'Дома отправь промпт настоящему ИИ. На следующем уроке — как улучшить результат?',
             'At home, send the prompt to a real AI. Next lesson: how to improve the result?')
```

**Объём речи:** около 360 слов (было около 900).
