Редактор узбекского · Урок 3 «ИИ» «Что должно быть на сайте?» — шаг 2 «В0»
Запуск: 11.12.2026 · тексты к `01-metodist.md` v1. Ключи, которых нет ниже, — прежние (`tools/ai3/ai3.src.jsx`).

## 1. Ответы методисту
1. Хватит: «blok, ya'ni saytning bitta bo'limi», «kontent, ya'ni blok ichidagi ma'lumot» — по 6–8 слов; остальное показывает сайт.
2. В s5 одной фразой после третьего изменения: «Bunday bir sahifali sayt — lending».
3. Нет: строка задания на экране говорит «bosing», речь — «buyurtmadagi tartibda bosing».

## 2. Замечания
1. В s1 «talabalarga ham mos» убираю — лишняя деталь.
2. «Bahslashamiz» в s1 → вопрос «Siz-chi, rozimisiz?» — короче и та же интрига.

## 3. Тексты

### s1
```
say   → L3("Salom! Bugun pitsa do'koniga sayt yasaymiz. Uchta qator tayyor — sayt zo'r chiqishi kerak! «Yuborish»ni bosing.",
           'Привет! Сегодня делаем сайт пиццерии. Три строки готовы — сайт должен выйти отличным! Нажми «Отправить».',
           'Hi! Today we build a site for a pizza shop. Three lines are ready, so the site should be great! Tap “Send”.')
magic → L3("Chiroyli-ku, lekin ichida uchta umumiy kartochka, xolos. Mehmon pitsa rasmlari, fikrlar va manzilni qidiryapti!",
           'Красиво, но внутри только три общие карточки. А гость ищет фото пицц, отзывы и адрес!',
           'Pretty, but there are just three generic cards inside. The visitor is looking for pizza photos, reviews and the address!')
done  → L3("Menimcha, sun'iy intellekt kerakli bloklarni o'zi biladi — minglab saytlarni ko'rgan-ku! Siz-chi, rozimisiz?",
           'По-моему, ИИ сам знает, какие блоки нужны, — он видел тысячи сайтов! А ты как думаешь?',
           'I think the AI knows the right blocks itself; it’s seen thousands of sites! Do you agree?')
```

### s2 (показ «блоки»)
```
say     → L3("To'rtinchi savol: saytning ichida nima? Sayt bloklardan yig'iladi, ya'ni bo'limlardan. Hozir bu qator bo'sh.",
             'Четвёртый вопрос: что внутри сайта? Сайт собирается из блоков, то есть разделов. Сейчас эта строка пустая.',
             'Fourth question: what’s inside the site? A site is built from blocks, that is, sections. This line is empty now.')
says[0] → L3("«Menyu» deb yozdik — ana, pitsalar va narxlar chiqdi!", 'Написали «меню» — вот пиццы и цены!', 'We wrote “menu”: here are the pizzas and prices!')
says[1] → L3("Sharhlar va manzilni qo'shdik — har bir so'z alohida blok bo'ldi.", 'Добавили отзывы и адрес — каждое слово стало отдельным блоком.', 'We added reviews and the address: each word became its own block.')
done    → L3("«Ichida nima?»ga qaysi bloklar kerakligini yozamiz.", 'В «Что внутри?» пишем, какие блоки нужны.', 'In “What’s inside?” we write which blocks we need.')
```

### s3
```
say → L3("Futbol klubi buyurtmasida ota-onalarning uchta savoli bor. Har biriga javob beradigan blokni yozing.",
         'В заказе футбольного клуба три вопроса родителей. Напиши блок, который отвечает на каждый.',
         'The football club order has three questions from parents. Write a block that answers each one.')
```

### s5 (показ «порядок»)
```
say     → L3("Bloklar tartibi ham muhim. Men aloqani birinchi yozdim — mehmon lagerni ko'rmay turib telefonni ko'ryapti.",
             'Порядок блоков тоже важен. Я написал контакты первыми — гость видит телефон, ещё не увидев лагерь.',
             'Block order matters too. I wrote contacts first, so the visitor sees the phone before seeing the camp.')
says[0] → L3("O'rnini almashtirdik — saytdagi bloklar ham joy almashdi!", 'Поменяли местами — и блоки на сайте поменялись!', 'We swapped them, and the blocks on the site swapped too!')
says[1] → L3("Narxlarni qo'shdik — sayt hikoyadek bo'ldi. Bunday bir sahifali sayt — lending.", 'Добавили цены — сайт стал как рассказ. Такой одностраничный сайт — лендинг.', 'We added prices, and the site reads like a story. A one-page site like this is a landing page.')
done    → L3("Oldin nima borligini ko'rsatamiz, keyin ishontiramiz, oxirida nima qilishni aytamiz.", 'Сначала показываем, что есть, потом убеждаем, в конце говорим, что делать.', 'First show what there is, then convince, and finally say what to do.')
```

### s6
```
say → L3("Suzish kursi tartibni aniq yozibdi. Bloklarni buyurtmadagi tartibda bosing.",
         'Курс плавания точно написал порядок. Нажимай блоки в порядке из заказа.',
         'The swimming course wrote the order exactly. Tap the blocks in the order from the request.')
```

### qz
```
eyebrow → L3("Tezkor tekshiruv", 'Быстрая проверка', 'Quick check')
say     → L3("Tezkor tekshiruv! Qaysi qator aniqroq va mehmonning savoliga qaysi blok javob beradi?",
             'Быстрая проверка! Какая строка точнее и какой блок отвечает на вопрос гостя?',
             'Quick check! Which line is more exact, and which block answers the visitor’s question?')
```

### s9 (показ «контент»)
```
say     → L3("Blok ichidagi ma'lumot — kontent. Men faqat «narxlar va aloqa» deb yozdim. Raqamlarni sun'iy intellekt o'zi to'qibdi!",
             'То, что внутри блока, — контент. Я написал только «цены и контакты». Цифры ИИ выдумал сам!',
             'What’s inside a block is content. I only wrote “prices and contacts”. The AI made up the numbers itself!')
says[0] → L3("Haqiqiy narxni yozdik — «Taxmin» belgisi yo'qoldi.", 'Написали настоящую цену — метка «Догадка» пропала.', 'We wrote the real price, and the “Guess” label disappeared.')
says[1] → L3("Telefonni ham qo'shdik — endi hamma raqam haqiqiy.", 'Добавили и телефон — теперь все цифры настоящие.', 'We added the phone too: now every number is real.')
done    → L3("Narx, telefon, manzilni o'zimiz yozamiz. Aks holda sun'iy intellekt ularni to'qib chiqaradi.", 'Цену, телефон и адрес пишем сами. Иначе ИИ их выдумает.', 'We write the price, phone and address ourselves. Otherwise the AI makes them up.')
```

### s10
```
say → L3("Robot kursi narx va telefonni yozibdi. Bloklar yoniga buyurtmadagi haqiqiy raqamlarni qo'shing.",
         'Курс роботов написал цену и телефон. Рядом с блоками добавь настоящие цифры из заказа.',
         'The robot course wrote its price and phone. Next to the blocks, add the real numbers from the order.')
```

### det
```
say → L3("Detektiv o'yini! Bloklarga qarang: qaysi «Ichida nima?» bu saytni yasagan?",
         'Игра в детектива! Посмотри на блоки: какое «Что внутри?» сделало этот сайт?',
         'Detective game! Look at the blocks: which “What’s inside?” made this site?')
```

### s14
```
say → L3("Endi buyurtmachi — siz! To'rtala qatorni yozing, bloklarni mehmon o'qiydigan tartibda qo'ying.",
         'Теперь заказчик — ты! Напиши четыре строки, а блоки поставь в том порядке, как их читает гость.',
         'Now you’re the client! Write all four lines and put the blocks in the order a visitor reads them.')
```

### fin
```
says[0] → L3("Bahsda kim yutdi? Bloklarni yozmasak, sun'iy intellekt shablon qo'yadi va raqamlarni to'qiydi. Mehmonga nima kerakligini siz bilasiz!",
             'Кто выиграл спор? Без блоков ИИ ставит шаблон и выдумывает цифры. Что нужно гостю, знаешь ты!',
             'Who won the argument? Without blocks, the AI uses a template and makes up numbers. You know what the visitor needs!')
says[1] → L3("Mana to'rt qatorli promptingiz va saytingiz!", 'Вот твой промпт из четырёх строк и сайт!', 'Here’s your four-line prompt and your site!')
says[2] → L3("«Ichida nima?» — kerakli bloklar, to'g'ri tartib va haqiqiy raqamlar. Keraksiz blok yozmaymiz.", '«Что внутри?» — нужные блоки, верный порядок и настоящие цифры. Лишних блоков не пишем.', '“What’s inside?”: the right blocks, the right order and real numbers. No extra blocks.')
says[3] → L3("Uyga: promptni haqiqiy sun'iy intellektga yuboring. Keyingi dars — sayt qanday ko'rinadi?",
             'Дома отправь промпт настоящему ИИ. На следующем уроке — как выглядит сайт?',
             'At home, send the prompt to a real AI. Next lesson: how does the site look?')
```

**Объём речи:** около 340 слов (было около 1100).
