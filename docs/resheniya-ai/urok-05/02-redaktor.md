Редактор узбекского · Урок 5 «ИИ» «Как сайт должен вести себя?» — шаг 2 «В0»
Запуск: 11.12.2026 · тексты к `01-metodist.md` v1. Ключи, которых нет ниже, — прежние (`tools/ai5/ai5.src.jsx`).

## 1. Ответы методисту
1. В речи — «hover» (с «ya'ni») и «animatsiya» (с «ya'ni»). «Moslashuvchan sayt» убираю из речи — говорю «telefonda»; термин остаётся в помощи 1-2-3 s8.
2. s1 — три фразы: что сделал Коди, нажми, реакция. Загадка — в `done` одной мыслью: «Qancha ko'p qimirlasa, shuncha zo'r!».

## 2. Замечания
1. Формула «qachon, nima va nima bo'ladi» — звучит в s2 `done` и в fin, больше нигде не повторяю.
2. «Boshim aylanib ketdi» — слова гостя, оставляю: это живая реакция.

## 3. Тексты

### s1
```
say   → L3("Bugun oilaviy kafe sayti! Oltinchi qator yangi — «Qanday ishlaydi?». Men «jonli va qiziqarli bo'lsin» dedim. «Yuborish»ni bosing!",
           'Сегодня сайт семейного кафе! Шестая строка новая — «Как работает?». Я написал «пусть будет живо и интересно». Нажми «Отправить»!',
           'Today it’s a family café site! The sixth line is new: “How does it work?”. I wrote “make it lively and fun”. Tap “Send”!')
magic → L3("Voy-voy, hamma narsa sakrayapti! «Buyurtma berish» tugmasi sichqonchadan qochib ketyapti!",
           'Ой-ой, всё прыгает! Кнопка «Заказать» убегает от мышки!',
           'Whoa, everything’s jumping! The “Order” button runs away from the mouse!')
done  → L3("Mijoz «Boshim aylanib ketdi» debdi. Menimcha, qancha ko'p qimirlasa, shuncha zo'r! Siz-chi?",
           'Гость написал: «У меня голова закружилась». А по-моему, чем больше движется, тем круче! А ты как думаешь?',
           'A visitor wrote, “My head is spinning.” I think the more it moves, the better! What about you?')
```

### s2 (показ «наведение»)
```
say     → L3("Odam saytda biror narsa qilsa, sayt qanday javob beradi? Hozir qator bo'sh — sichqoncha keldi, hech narsa bo'lmadi.",
             'Что делает сайт, когда человек что-то делает на нём? Сейчас строка пустая — мышка навелась, ничего не случилось.',
             'When a person does something on the site, how does it respond? The line is empty now: the mouse came over, and nothing happened.')
says[0] → L3("«Ustiga kelganda rangi o'zgarsin» — tugma sap-sariq bo'ldi!", '«Пусть меняет цвет при наведении» — кнопка стала ярко-жёлтой!', '“Change colour on hover”: the button turned bright yellow!')
says[1] → L3("«Kattalashsin»ni qo'shdik — endi u o'sadi ham.", 'Добавили «пусть растёт» — теперь она ещё и растёт.', 'We added “grow”, so now it grows too.')
says[2] → L3("Kartochkalar ham javob beradi — sal ko'tarilyapti, sezdingizmi?", 'Карточки тоже отвечают — видишь, чуть приподнимаются?', 'The cards respond too: they lift a little, did you notice?')
done    → L3("Bu hover, ya'ni ustiga kelish. Qatorga uch narsa yozamiz: qachon, nima va nima bo'ladi.", 'Это hover, то есть наведение. В строку пишем три вещи: когда, что и что происходит.', 'This is hover, that is, mousing over. We write three things: when, what, and what happens.')
```

### s3
```
say → L3("Pitsa do'konidan buyurtma! Buyurtmaga qarang-da, qachon, nima va nima bo'lishini yozing.",
         'Заказ от пиццерии! Посмотри на заказ и напиши: когда, что и что происходит.',
         'An order from the pizza shop! Look at the order and write when, what, and what happens.')
```

### s5 (показ «нажатие»)
```
say     → L3("Ikkinchi holat — bosilganda. Sichqoncha tugmani bosdi, hech narsa chiqmadi. Yozildimi yoki yo'qmi?",
             'Второй случай — при нажатии. Мышка нажала кнопку, ничего не вышло. Записался или нет?',
             'Second case: on click. The mouse clicked the button, and nothing showed up. Signed up or not?')
says[0] → L3("Bosilganda «Rahmat» chiqsin, dedik — ana, xabar paydo bo'ldi!", 'Написали: при нажатии пусть появится «Спасибо» — вот и сообщение!', 'We wrote: show “Thanks” on click. There’s the message!')
says[1] → L3("Savol bosilganda javobi ochildi — sahifa toza turadi.", 'Нажали на вопрос — открылся ответ, страница остаётся чистой.', 'Clicking a question opens its answer, and the page stays tidy.')
done    → L3("Odam bosganda sayt jim turmasin: xabar chiqarsin yoki biror narsani ochsin.", 'Когда человек нажимает, сайт не молчит: показывает сообщение или что-то открывает.', 'When someone clicks, the site shouldn’t stay silent: show a message or open something.')
```

### s6
```
say → L3("Kitob do'koni mijozlari kitob qo'shildimi, bilmay qolyapti. Buyurtmani o'qing-da, qatorni yozing.",
         'Покупатели книжного не понимают, добавилась ли книга. Прочитай заказ и напиши строку.',
         'The bookshop’s customers can’t tell if a book was added. Read the order and write the line.')
```

### qz
```
eyebrow → L3("Tezkor tekshiruv", 'Быстрая проверка', 'Quick check')
say     → L3("Tezkor tekshiruv! Qaysi qator aniqroq va harakat qachon ishlagan?",
             'Быстрая проверка! Какая строка точнее и когда сработало движение?',
             'Quick check! Which line is more exact, and when did the action happen?')
```

### s8 (показ «открытие и телефон»)
```
say     → L3("Yana ikki holat: sahifa ochilganda va telefonda. Hozir sayt bir zumda, harakatsiz chiqdi.",
             'Ещё два случая: при открытии страницы и на телефоне. Сейчас сайт появился сразу, без движения.',
             'Two more cases: when the page opens and on a phone. Right now the site appeared at once, without motion.')
says[0] → L3("«Bloklar birin-ketin silliq chiqsin» — ko'z ham ularning ortidan boradi.", '«Пусть блоки появляются по очереди» — и взгляд идёт за ними.', '“Blocks appear one by one”: and your eyes follow them.')
says[1] → L3("Faqat asosiy tugma lipillaydi — u «Meni bosing!» deydi. Bu animatsiya, ya'ni silliq harakat.", 'Мигает только главная кнопка — она зовёт «Нажми меня!». Это анимация, то есть плавное движение.', 'Only the main button blinks: it says “Click me!”. This is animation, that is, smooth motion.')
says[2] → L3("Endi telefon: oyna toraydi — menyu yo'qoldi! «Telefonda menyu uch chiziqli tugmaga yig'ilsin».", 'Теперь телефон: окно узкое — меню пропало! «На телефоне меню прячется в кнопку с тремя полосками».', 'Now a phone: the window narrows, and the menu is gone! “On a phone, fold the menu into a three-line button.”')
says[3] → L3("Yozilish tugmasi doim pastda — barmoq darrov topadi.", 'Кнопка записи всегда внизу — палец сразу находит её.', 'The sign-up button stays at the bottom, so a finger finds it right away.')
done    → L3("Telefonda sichqoncha yo'q, ekran tor — shuning uchun telefonda nima bo'lishini alohida yozamiz.", 'На телефоне нет мышки, экран узкий — поэтому что будет на телефоне, пишем отдельно.', 'A phone has no mouse and a narrow screen, so we write what happens on a phone separately.')
```

### s13
```
say → L3("Sport musobaqasi ikkita holatni so'rayapti: biri kompyuterda, biri telefonda. Ikkalasini bitta qatorga yozing.",
         'Спортивные соревнования просят два случая: один на компьютере, другой на телефоне. Напиши оба в одну строку.',
         'The sports competition asks for two cases: one on a computer, one on a phone. Write both in one line.')
```

### det
```
say → L3("Detektiv o'yini! Sichqoncha nima qilayotganini kuzating: qaysi qator bu saytni bergan?",
         'Игра в детектива! Следи за мышкой: какая строка дала этот сайт?',
         'Detective game! Watch the mouse: which line gave this site?')
```

### s14
```
say → L3("Endi o'z saytingiz! Oltita qatorni yozing. «Qanday ishlaydi?»ga bir-ikkita holat kifoya.",
         'Теперь твой сайт! Напиши шесть строк. В «Как работает?» хватит одного-двух случаев.',
         'Now it’s your site! Write all six lines. One or two cases in “How does it work?” are enough.')
```

### fin
```
says[0] → L3("Mijoz haq chiqdi! Hamma narsa sakrasa, ko'z charchaydi, tugmani bosib bo'lmaydi. Yaxshi harakat yordam beradi.",
             'Гость оказался прав! Когда прыгает всё, глаза устают и кнопку не нажать. Хорошее движение помогает.',
             'The visitor was right! When everything jumps, your eyes get tired and you can’t click the button. Good motion helps.')
says[1] → L3("Mana olti qatorli promptingiz va saytingiz!", 'Вот твой промпт из шести строк и сайт!', 'Here’s your six-line prompt and your site!')
says[2] → L3("«Qanday ishlaydi?» — qachon, nima va nima bo'ladi: ustiga kelganda, bosilganda, ochilganda, telefonda.", '«Как работает?» — когда, что и что происходит: при наведении, нажатии, открытии, на телефоне.', '“How does it work?”: when, what and what happens — on hover, on click, on open, on a phone.')
says[3] → L3("Uyga: promptni haqiqiy sun'iy intellektga yuboring. Keyingi dars — qanday qoidalar?",
             'Дома отправь промпт настоящему ИИ. На следующем уроке — какие правила?',
             'At home, send the prompt to a real AI. Next lesson: what rules?')
```

**Объём речи:** около 390 слов (было около 1130) — больше других уроков из-за четырёх «когда».
