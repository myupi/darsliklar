Редактор узбекского · Урок 1 «ИИ» «Что создаём и зачем?» — шаг 2 «В0»
Запуск: 11.12.2026 · тексты к `01-metodist.md` v1. Ключи, которых нет ниже, — прежние (`tools/ai1/ai1.src.jsx`).

## 1. Ответы методисту
1. Да: «prompt» — с «ya'ni topshiriq» в s1, «taxmin» — в g1. Вступления укладываются в 15–19 слов.
2. «Tezkor tekshiruv» / «Быстрая проверка» / “Quick check” — подходит; слово «viktorina» убираю вместе с q1.
3. Не станет, если фраза — живая реакция на то, что ученик видит: «Ana, …», «Voy, …», «Qarang, …». Каждую фразу начинаю с того, что изменилось.
4. Оставить: «Demak, aybdor men ekanman!» — живее, чем «edim», и так в прежнем тексте.

## 2. Замечания
1. В прежнем s1 три разных мысли (что делаем, что такое prompt, нажми). Оставляю все три, но по одной короткой фразе.
2. В s5 «Batafsil» — в кавычках на экране; в речи остаётся: это название кнопки.
3. Разборы qz из s4 и s7 — по 12–17 слов, звучат после ответа; оставляю как есть.
4. В fin домашку сокращаю до одной фразы, мост — до вопроса.

## 3. Тексты

### s1
```
say   → L3("Salom! Bugun saytni sun'iy intellekt bilan yaratamiz. Unga prompt, ya'ni topshiriq yozamiz. Mening promptim tayyor — «Yuborish»ni bosing!",
           'Привет! Сегодня делаем сайт вместе с ИИ. Ему пишут промпт — то есть задание. Мой промпт готов — нажми «Отправить»!',
           'Hi! Today we build a site with AI. We write it a prompt, that is, a task. My prompt is ready: tap “Send”!')
magic → L3("Voy, chiroyli! Lekin bu futbol haqida oddiy sahifa. Menga esa turnir sayti kerak edi: o'yinchilar yozilsin!",
           'Ого, красиво! Но это просто страница про футбол. А мне нужен был сайт турнира: чтобы игроки записывались!',
           'Wow, pretty! But it’s just a page about football. I needed a tournament site where players sign up!')
done  → L3("Sun'iy intellekt aqlli-ku, o'zi topishi kerak edi! Yoki men aybdormanmi? Bugun tekshiramiz.",
           'ИИ же умный, мог сам догадаться! Или виноват я? Сегодня проверим.',
           'The AI is smart, it should have guessed! Or is it my fault? Let’s find out today.')
```

### s2 (показ «Nima?»)
```
say     → L3("Birinchi savol: nima yaratamiz? Men faqat mavzuni yozdim — futbol. Endi qatorni o'zgartiramiz.",
             'Первый вопрос: что создаём? Я написал только тему — футбол. Теперь поменяем строку.',
             'First question: what are we making? I only wrote the topic: football. Now let’s change the line.')
says[0] → L3("Ana, turnir sayti: o'yinlar jadvali, jamoalar, sovrinlar!", 'Вот сайт турнира: расписание игр, команды, призы!', 'Here’s a tournament site: match schedule, teams, prizes!')
says[1] → L3("Klub sayti esa butunlay boshqa: mashg'ulotlar va ustoz.", 'А сайт клуба — совсем другой: тренировки и тренер.', 'A club site is totally different: practices and a coach.')
says[2] → L3("Do'kon sayti — mahsulotlar va narxlar. Mavzu bitta, saytlar uch xil!", 'Сайт магазина — товары и цены. Тема одна, а сайты три разных!', 'A shop site: products and prices. One topic, three different sites!')
done    → L3("Demak, «Nima?» qatoriga mavzu emas, aniq narsa yoziladi.", 'Значит, в строку «Что?» пишут не тему, а конкретную вещь.', 'So the “What?” line needs a specific thing, not a topic.')
```

### s3
```
say → L3("Birinchi buyurtma keldi! Buyurtmaga qarang-da, «Nima?» qatoriga aniq yozing.",
         'Пришёл первый заказ! Посмотри на заказ и точно напиши строку «Что?».',
         'The first order is here! Look at the order and write the “What?” line exactly.')
```

### s5 (показ «Nega?»)
```
say     → L3("Ikkinchi savol: nega? Ya'ni sayt mehmon uchun nima qiladi. Hozir maqsad yo'q — tugma hech qayerga olib bormaydi.",
             'Второй вопрос: зачем? То есть что сайт делает для гостя. Сейчас цели нет — кнопка никуда не ведёт.',
             'Second question: why? That is, what the site does for a visitor. There’s no goal now, so the button leads nowhere.')
says[0] → L3("Ana, pastda «Qachon va qayerda» bo'limi chiqdi.", 'Вот, внизу появился раздел «Когда и где».', 'Look, a “When and where” section appeared below.')
says[1] → L3("Voy, tugma «Ro'yxatdan o'tish» bo'ldi, pastda forma paydo bo'ldi!", 'Ого, кнопка стала «Записаться», а внизу появилась форма!', 'Wow, the button says “Sign up” now, and a form appeared below!')
says[2] → L3("Endi tugmada «Qo'ng'iroq qilish», pastda telefon raqami.", 'Теперь на кнопке «Позвонить», а внизу номер телефона.', 'Now the button says “Call”, and the phone number is below.')
done    → L3("«Nega?» saytning vazifasini aytadi. Tugma va bo'lim shunga qarab chiqadi.", '«Зачем?» говорит, какая у сайта задача. Кнопка и раздел выходят по ней.', '“Why?” states the site’s job. The button and section follow from it.')
```

### s6
```
say → L3("To'garak rahbari yana yozdi. Uning maqsadini «Nega?» qatoriga o'z so'zlaringiz bilan yozing.",
         'Руководитель кружка написал ещё раз. Напиши его цель в строку «Зачем?» своими словами.',
         'The club leader wrote again. Write the leader’s goal in the “Why?” line in your own words.')
```

### qz (закрепление вперемешку)
```
eyebrow → L3("Tezkor tekshiruv", 'Быстрая проверка', 'Quick check')
say     → L3("Tezkor tekshiruv! Qaysi prompt aniqroq va bu maqsadmi yoki istak — topamiz.",
             'Быстрая проверка! Найдём, какой промпт точнее и где цель, а где пожелание.',
             'Quick check! Let’s find which prompt is more exact and what’s a goal or just a wish.')
```
Вопросы раундов и разборы — прежние ключи s4 (`ask`, варианты, разборы) и s7.

### s9 (показ «след строк»)
```
say     → L3("Bir sirni ochaman: har bir qator saytda iz qoldiradi. Mana, rasm kursining sayti.",
             'Открою секрет: каждая строка оставляет след на сайте. Вот сайт курса рисования.',
             'Here’s a secret: every line leaves a trace on the site. Here’s an art course site.')
says[0] → L3("Belgilarga qarang: nom «Nima?»dan, yozilish formasi «Nega?»dan keldi.", 'Посмотри на метки: название — из «Что?», форма записи — из «Зачем?».', 'Look at the labels: the name came from “What?”, the sign-up form from “Why?”.')
says[1] → L3("«Nega?»ni olib tashladik — forma g'oyib bo'ldi!", 'Убрали «Зачем?» — форма пропала!', 'We removed “Why?”, and the form vanished!')
says[2] → L3("«Nima?»siz-chi? Sayt umumiy shablonga aylandi.", 'А без «Что?»? Сайт стал общим шаблоном.', 'And without “What?”? The site turned into a generic template.')
says[3] → L3("Ikkalasini qaytardik — sayt yana butun. Bittasi ham ortiqcha emas!", 'Вернули обе — сайт снова целый. Ни одна не лишняя!', 'We put both back, and the site is whole again. Neither one is extra!')
done    → L3("Qator bo'lmasa, saytda uning izi ham bo'lmaydi.", 'Нет строки — нет и её следа на сайте.', 'No line, no trace of it on the site.')
```

### g1
```
say → L3("Men faqat «Nima?»ni yozdim. Sun'iy intellekt maqsadni taxmin qildi: chipta sotish! Murabbiyga esa yozilish kerak — «Nega?»ni yozing.",
         'Я написал только «Что?». ИИ сам угадал цель: продавать билеты! А тренеру нужна запись — напиши «Зачем?».',
         'I only wrote “What?”. The AI guessed a goal: selling tickets! But the coach needs sign-ups, so write “Why?”.')
```

### det
```
say → L3("Detektiv o'yini! Saytga qarang va toping: uni qaysi prompt yaratgan?",
         'Игра в детектива! Посмотри на сайт и найди: какой промпт его сделал?',
         'Detective game! Look at the site and find which prompt made it.')
```

### s14
```
say      → L3("Endi o'z saytingiz! Mavzuni o'zingiz tanlang: o'yin, klub yoki bayram. Ikki qatorni yozing.",
              'Теперь твой сайт! Тему выбери сам: игра, клуб или праздник. Напиши две строки.',
              'Now it’s your site! Pick the topic yourself: a game, a club or a party. Write both lines.')
hints[1] → L3("Maqsadda kim nima qilishini yozing: yozilsin, kelsin yoki buyurtma qilsin. Maqsad ikkita bo'lsa ham bo'ladi.",
              'В цели напиши, кто что делает: записывается, приходит или заказывает. Можно и две цели.',
              'In the goal, write who does what: signs up, comes or orders. Two goals are fine too.')
```

### fin
```
says[0] → L3("Kim aybdor ekan? Sun'iy intellekt fikrni o'qimaydi — faqat yozilganini qiladi. Demak, aybdor men ekanman!",
             'Так кто виноват? ИИ не читает мысли — он делает только написанное. Значит, виноват я!',
             'So whose fault was it? The AI can’t read minds; it only does what’s written. So it was my fault!')
says[1] → L3("Mana sizning promptingiz va saytingiz!", 'Вот твой промпт и твой сайт!', 'Here’s your prompt and your site!')
says[2] → L3("«Nima?» — aniq narsa, «Nega?» — sayt nima qilishi.", '«Что?» — конкретная вещь, «Зачем?» — что делает сайт.', '“What?” is a specific thing, “Why?” is what the site does.')
says[3] → L3("Uyga: promptni haqiqiy sun'iy intellektga yuboring. Keyingi dars — sayt kim uchun?",
             'Дома отправь промпт настоящему ИИ. На следующем уроке — для кого сайт?',
             'At home, send your prompt to a real AI. Next lesson: who is the site for?')
```

**Объём речи:** около 330 слов (было около 875).
