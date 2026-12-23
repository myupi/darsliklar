Методист + редактор узбекского + программист · **Урок 7 «Props: основы»** (`lessons/react/06-props-osnovy.jsx`, n: 6), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-07/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:**
  - компонент в своём файле, `import` (Уроки 5–6);
  - `{ }` и объекты через точку (Урок 4);
  - JS: параметр функции, `"10" + 5 = "105"`.
- **Новое:**
  - атрибуты у своего компонента — это props: `<HeroCard name="Robo" power={75} />`;
  - компонент читает их через параметр `props`: `{props.name}`;
  - текст — в кавычках, число — в фигурных скобках.
- **Цели:**
  1. Props — данные, которые родитель отдаёт компоненту, как аргументы функции.
  2. Компонент сам решает, где их показать: `props.name`.
  3. Нет такого prop — пусто, ошибки нет.
  4. `power="90"` — текст, `power={90}` — число. С текстом `+ 10` даёт «9010».
- **Загадка:** «написал у тега `name="Robo"` — карточка сама станет Robo». Разгадка — S2: компонент должен прочитать props.
- **Дуга (9 экранов):** S1 крючок → S2 показ «props» → S3 поле → S4 показ «текст или число» → S5 предсказание → S6 сборка трёх карточек → S7 найди и почини → S8 свой компонент → E1.

### Карточки
- **S1 · HOOK.**
  - Четыре одинаковые карточки «Kodi» (Урок 5).
  - Коди дописывает `name="Robo"` второму тегу. Ученик жмёт «Сохранить» — ничего не изменилось. Загадка.
- **S2 · SHOW.**
  - Под `App` — панель «props»: объект `{ name: "Robo" }` летит из тега в функцию `HeroCard(props)`.
  - `<h2>Kodi</h2>` → `<h2>{props.name}</h2>` — вторая карточка стала Robo. Остальные теги получают свои имена — четыре разных героя.
  - Разгадка. Помощь 1-2-3.
- **S3 · GAP** (2 раунда, скрытый прогон с другими именами).
  - R1 — в `HeroCard`: `<h2>{¤}</h2>` → `props.name`. Причины:
    - `bare` — `name` → ``ReferenceError: name is not defined``;
    - `caseKey` — `props.Name` → пусто;
    - `this` — `this.props.name` → ошибка;
    - `byHand` — `"Robo"`;
    - `noProps` — `props`: ``Objects are not valid as a React child``.
  - R2 — в `App`: `<HeroCard ¤="Uchqun" />` → `name`. Причины:
    - `otherKey` — `ism` → имя пустое, компонент читает `name`;
    - `braces` — `{name}=`: сломанный JSX, красная плашка Vite.
- **S4 · SHOW «Текст или число».**
  - `power="90"` и `<p>Kuch: {props.power + 10}</p>` → «Kuch: 9010».
  - Коди вспоминает JS: «10» + 5. Меняем на `power={90}` → «Kuch: 100».
  - Правило: текст — в кавычках, число, `true` / `false`, коробка — в фигурных скобках.
- **S5 · PREDICT** (3 раунда, близнецы):
  - `coins="5"` + `{props.coins + 5}` → «55»;
  - `<HeroCard />` без `name` → пустой `h2`;
  - `<HeroCard kuch={75} />` и `{props.power}` → пусто.
- **S6 · BUILD «Три героя».** В `App` три тега `<HeroCard ¤ ¤ />`. Кусочки:
  - верные: `name="Kodi"`, `name="Robo"`, `name="Bulut"`, `power={90}`, `power={75}`, `power={60}`;
  - лишние: `power="75"`, `name={Robo}`.

  Цель — «Kerak»: три карточки с силой +10 в числе. Причины:
  - `strNum` — «7510»;
  - `bareWord` — ``Robo is not defined``.
- **S7 · FIX** (3 раунда):
  - R1 — `{name}` в компоненте;
  - R2 — `powr={80}` в `App`;
  - R3 — `power="80"` и сила +10.
- **S8 · OWN «Медаль».**
  - Компонент `Medal(props)` дан наполовину. Ученик пишет: `{props.title}` в `h3`, `{props.place}` в `p` и два тега в `App` со своими `title` и `place={…}`.
  - Чек-лист: две медали разные · `place` — число · читаются из props.
  - Скрытый прогон с третьим тегом.
- **E1** — плашки: props · props.name · "matn" / {son} · yo'q bo'lsa — bo'sh. Мост.

## 2. Программист
- `rxengine`: атрибуты тега компонента → объект `props`, передаётся первым аргументом.
- Панель «props» — простая карточка-объект под окном кода. Она же потом войдёт в «Components» DevTools (Урок 13).
- **Факты:** отсутствующий prop — `undefined`, в JSX пусто. `props.power + 10` при строке — склейка, как в JS. `this.props` — классы, в функциях `this` нет → ``Cannot read properties of undefined (reading 'props')``.
- Значение по умолчанию и деструктуризация — Урок 8.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("7-dars. Props: asoslari", 'Урок 7. Props: основы', 'Lesson 7. Props: the basics')
UI.next → L3("Props va qayta ishlatish", 'Props и повторное использование', 'Props and reuse')
UI.props → L3("props", 'props', 'props')
```
**S1**
- s1.say[0] uz: "Qaytganingizdan xursandman! To'rtta kartochka bor, lekin hammasida Kodi. Ikkinchisiga boshqa ism beraman: tegiga name teng Robo deb yozdim."
- s1.say[1] uz: "Taxminim bunday: tegga ism yozdim, demak, kartochka o'zi Robo bo'ladi. Qani, «Saqlash»ni bosing-chi."
- s1.ask uz: "«Saqlash»ni bosing"
- s1.say[2] uz: "Hech narsa o'zgarmadi! Ism tegda turibdi, kartochka esa baribir Kodi. Ism qayerda yo'qolib qoldi? Kuzatamiz."
- s1.askDone uz: "Topishmoq: tegga yozilgan ism kartochkaga o'zi tushadimi?"

**S2**
- s2.say[0] uz: "Tegga yozilgan narsalar props deyiladi, ya'ni komponentga beriladigan ma'lumotlar degani. React ularni bitta obyektga yig'ib, funksiyaga beradi."
- s2.say[1] uz: "Funksiya ularni props parametri orqali oladi. Lekin o'zi ishlatmaydi! Sarlavhaga props nuqta name deb yozish kerak. Mana, kartochka Robo bo'ldi."
- s2.say[2] uz: "Har bir tegga o'z ismini beramiz va to'rtta har xil qahramon chiqadi. Topishmoq yechildi: komponent props'ni o'zi o'qishi kerak ekan."
- s2.help[0] uz: "Tegdagi name va funksiyadagi props nuqta name yozuviga qarang."
- s2.help[1] uz: "Ota komponent props beradi, komponent esa ularni props nuqta orqali o'qiydi."
- s2.help[2] uz: "Funksiyani chaqirganda qavs ichida qiymat berganingiz kabi: JavaScript'da ham shunday edi."

**S3**
- s3.ask[0] uz: "Sarlavhaga props ichidagi ismni chiqaring"
- s3.ask[1] uz: "Endi App ichida uchinchi kartochkaga ism bering: atribut nomini yozing"
- s3.no.bare uz: "Oz qoldi! Komponentda name degan quti yo'q. Ism props obyektining ichida turibdi."
- s3.no.caseKey uz: "Hechqisi yo'q! Sarlavha bo'sh qoldi: bunday nom props ichida yo'q. Katta va kichik harfga qarang."
- s3.no.this uz: "Unday emas: bu eski usul. Funksiyada props parametrning o'zidan olinadi."
- s3.no.byHand uz: "Oz qoldi! Ism qo'lda yozildi, endi hamma kartochka bir xil. Uni props ichidan oling."
- s3.no.noProps uz: "Hechqisi yo'q! Butun obyekt sahifaga sig'maydi. Nuqtadan keyin kerakli nomni yozing."
- s3.no.otherKey uz: "Oz qoldi! Komponent name nomli props'ni o'qiydi. Atribut nomi aynan shunday bo'lsin."
- s3.no.braces uz: "Unday emas: atribut nomi jingalak qavssiz yoziladi, qavs faqat qiymat uchun."
- s3.ok uz: "Barakalla! Har bir kartochka o'z ismini ko'rsatyapti."

**S4**
- s4.say[0] uz: "Endi kuchni ham props bilan beraman: power teng qo'shtirnoq ichida to'qson. Kartochkada kuchga o'n qo'shaman va qarang: yuz emas, to'qqiz ming o'n chiqdi!"
- s4.say[1] uz: "Esingizdami, JavaScript'da matnga son qo'shilsa, ular yopishib qolardi? Qo'shtirnoq ichidagi to'qson matn ekan. Sonni jingalak qavs bilan beramiz, mana, yuz chiqdi."
- s4.help[0] uz: "power atributiga qarang: qo'shtirnoqmi yoki jingalak qavsmi?"
- s4.help[1] uz: "Qo'shtirnoq bu matn. Son, true va false jingalak qavs ichida beriladi."
- s4.help[2] uz: "Telefon raqami ham raqamdan iborat, lekin uni qo'shmaymiz-ku. U matn."

**S5**
- s5.ask uz: "Kartochkada nima chiqadi? Variantni tanlang"
- s5.right uz: "To'ppa-to'g'ri! Props qoidalarini yaxshi tushundingiz."
- s5.no uz: "Oz qoldi! Atribut nomi va qiymat turiga qarang: qo'shtirnoqmi, qavsmi?"

**S6**
- s6.say[0] uz: "Endi uchta qahramonni o'zingiz yig'ing! Har bir kartochkaga ism va kuch bering. Kartochkada kuchga o'n qo'shiladi, shuning uchun son haqiqiy son bo'lsin."
- s6.ask uz: "Har bir kartochkaga ism va kuch bo'lagini qo'ying"
- s6.no.strNum uz: "Oz qoldi! Kuch qo'shtirnoq ichida, shuning uchun son yopishib qoldi. Jingalak qavsli bo'lakni oling."
- s6.no.bareWord uz: "Hechqisi yo'q! Jingalak qavs ichida Robo degan quti qidirildi va topilmadi. Ism matn, u qo'shtirnoq ichida bo'ladi."
- s6.ok uz: "Juda zo'r! Uchta qahramon, uchta ism, kuchlar to'g'ri hisoblandi."

**S7**
- s7.ask uz: "Buzilgan qatorni bosing va tuzating"
- s7.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s7.ok uz: "Barakalla! Kartochka endi to'g'ri."

**S8**
- s8.say[0] uz: "Endi o'z komponentingiz! Medal komponenti tayyor turibdi, unga props'dan nom va o'rin chiqaring. Keyin App ichida ikkita har xil medal qo'ying."
- s8.ask uz: "Medal ichiga props'ni chiqaring va App ichiga ikkita medal qo'ying"
- s8.no.same uz: "Oz qoldi! Ikkala medal bir xil. Har biriga o'z nomini bering."
- s8.no.strPlace uz: "Hechqisi yo'q! O'rin son bo'lishi kerak. Uni jingalak qavs bilan bering."
- s8.no.byHand uz: "Unday emas: medal ichida qiymat qo'lda yozilgan. Uni props ichidan oling."
- s8.ok uz: "Ajoyib! Bitta komponent, ikki xil medal."

**E1**
- e1.say[0] uz: "Esingizdami, tegga ism yozsam, kartochka o'zi o'zgaradi degandim? Adashibman! Tegdagi atributlar props bo'lib komponentga keladi, komponent esa ularni props nuqta orqali o'qiydi."
- e1.say[1] uz: "Matn qo'shtirnoq ichida, son esa jingalak qavs ichida beriladi. Kerakli props berilmasa, sahifada bo'sh joy qoladi."
- e1.say[2] uz: "Hamma joyda props nuqta deb yozish biroz uzun-a? Keyingi darsda qisqaroq yo'lini va yana bir sirli props'ni ko'ramiz!"

## 4. Общее решение
1. **Аффикс у props** — через апостроф («props'ni», «props'dan») по общему решению Урока 3.
2. **В S5 и S6 сила +10 нарочно** — так «текст или число» виден на экране, а не только в правиле.
3. **Мост:** Урок 8 начинается с `App`, где 4 `HeroCard` × 3 props — длинные строки `props.` в компоненте.
4. **По итогам раунда (`urok-07/04-metodist-otvet.md`):** без термина «argument» (его не было в JS); «yuz emas, to'qqiz ming o'n»; причина `braces` с текстом.
