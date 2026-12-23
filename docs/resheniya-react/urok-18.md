Методист + редактор узбекского + программист · **Урок 18 «Input и useState»** (`lessons/react/17-input-i-usestate.jsx`, n: 17), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-18/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:**
  - `useState` (Уроки 13–14);
  - `onClick`, стрелки (Урок 12);
  - `&&` (Урок 15);
  - из JS: `.value`, событие `input`, `event.target` (JS, темы 28 и 43).
- **Новое:**
  - управляемое поле `<input value={name} onChange={handleChange} />`;
  - `event.target.value`;
  - живой вывод и подсказки по мере ввода.
- **Цели:**
  1. Текст поля хранится в state: `useState("")`.
  2. `value={name}` и `onChange`, где `setName(event.target.value)` — всегда вместе.
  3. Без `onChange` поле «замерзает».
  4. То, что печатают, сразу видно на странице: приветствие, счётчик букв.
- **Загадка:** «дал полю `value={name}` — поле готово, можно писать». Разгадка — S2.
- **Дуга (10 экранов):** S1 крючок → S2 показ `onChange` → S3 поле → S4 показ «стрелкой» → S5 предсказание → S6 показ «живые подсказки» → S7 сборка «Laqab» → S8 найди и почини → S9 своё поле → E1.

### Карточки
- **S1 · HOOK.**
  - Страница «Qahramon yaratish»: поле «Ism» с `value={name}` (`useState("")`) и текст `<p>Salom, {name}!</p>`.
  - Ученик пытается печатать — в поле ничего не появляется. В консоли: ``You provided a `value` prop to a form field without an `onChange` handler…``
  - Загадка.
- **S2 · SHOW.**
  - `function handleChange(event) { setName(event.target.value); }` и `onChange={handleChange}`.
  - Курсор печатает «Robo» — поле и приветствие растут по букве. В Components `State` меняется на каждую букву: R → Ro → Rob → Robo.
  - Круг: буква → `onChange` → `setName` → перерисовка → `value` показывает новое. Разгадка.
  - Помощь 1-2-3.
- **S3 · GAP** (2 раунда, проверка — печать «Ali» курсором).
  - R1 — `onChange={¤}` → `handleChange`. Причины:
    - `called` — `handleChange()` → ошибка при загрузке: `event` undefined;
    - `lower` — `onchange`;
    - `onInput` — работает в React, засчитать с пометкой «в React принято onChange».
  - R2 — `setName(¤)` → `event.target.value`. Причины:

    | Ключ | Что ввёл ученик | Что видно |
    |---|---|---|
    | `noTarget` | `event.value` | буквы в поле остаются, приветствие пустое + ``A component is changing a controlled input to be uncontrolled`` |
    | `noValue` | `event.target` | белая страница: ``Objects are not valid as a React child`` |
    | `same` | `name` | поле не меняется |
- **S4 · SHOW «Стрелкой».**
  - `onChange={(e) => setName(e.target.value)}` — то же короче. `e` — короткое имя события.
  - Обе записи правильные; в курсе дальше — стрелкой.
- **S5 · PREDICT** (3 раунда, близнецы):
  - `useState("Kodi")` → в поле сразу «Kodi»;
  - напечатали «Ali», `{name.length}` → 3;
  - убрали `onChange` → не печатается.
- **S6 · SHOW «Живые подсказки».**
  - Под полем «{name.length} / 12» и `{name.length > 12 && <p>Juda uzun!</p>}`. Курсор печатает длинное имя — появляется предупреждение. Стирает — исчезает.
  - «Hamma narsa yozish paytida, Tekshirish tugmasisiz».
- **S7 · BUILD «Laqab».** Поле прозвища из кусочков:
  - `const [nick, setNick] = useState("");`;
  - `<input`, `value={nick}`, `onChange={(e) => setNick(e.target.value)}`, `/>`;
  - `<p>Laqab: {nick}</p>`.

  Лишние: `value="nick"`, `onChange={setNick(e.target.value)}`, `useState(nick)`. Проверка — печать.
- **S8 · FIX** (3 раунда):
  - R1 — нет `onChange`;
  - R2 — `onChange={(e) => setName(e.value)}`;
  - R3 — `value={name}` у поля, но `<p>{nick}</p>` — показывает другое.
- **S9 · OWN.**
  - Карточки: «Sevimli o'yin» (поле + карточка-превью), «Shior» (поле + большой баннер), «Parol» (поле + «Kamida 6 ta belgi» через `&&`).
  - Ученик пишет `useState`, `value` и `onChange`, вывод.
  - Проверка печатью двух текстов.
  - Чек-лист: печатается · видно сразу · подсказка по длине (у «Parol»).
- **E1** — плашки: value + onChange · e.target.value · har harfda qayta chizish · jonli ko'rinish. Мост к Уроку 19.

## 2. Программист
- **`rxengine` и поле в iframe:** ввод ученика или курсора. Каждое событие `input` браузера → React `onChange` (как в React: `onChange` срабатывает на каждую букву). Серия «буква → state → перерисовка» — по трассе движка (можно взять серию `dom6` из JS).
- **Предупреждения:**
  - `value` без `onChange` → React делает поле только для чтения, предупреждение (текст сверить);
  - controlled → uncontrolled при `undefined` — второе предупреждение.
- **`onInput`** в React работает так же; засчитываем с пометкой.
- **`type="password"`** у «Parol» — HTML, знаком.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("18-dars. Input va useState", 'Урок 18. Input и useState', 'Lesson 18. Input and useState')
UI.next → L3("Boladan ota komponentga ma'lumot", 'Данные от ребёнка к родителю', 'From child to parent')
```
**S1**
- s1.say[0] uz: "Qahramon yaratish sahifasini qilyapman. Ism uchun name holati bor, maydonga value atributi bilan berdim. Pastda salomlashadigan yozuv."
- s1.say[1] uz: "Menga shunday tuyuladi: maydonga holatni berdim, demak, yozsa bo'ladi. Qani, maydonga ismingizni yozib ko'ring-chi."
- s1.ask uz: "«Ism» maydoniga biror narsa yozing"
- s1.say[2] uz: "Harflar chiqmayapti! Maydon muzlab qolgandek. Konsol ham nimadir deyapti. Nimaga shunday? Dars davomida bilib olamiz."
- s1.askDone uz: "Topishmoq: maydonga value berildi, demak, yozsa bo'ladimi?"

**S2**
- s2.say[0] uz: "value maydonga nima ko'rinishini aytadi. U name holatini ko'rsatadi, holat esa bo'sh va o'zgarmayapti. Shuning uchun maydon ham o'zgarmaydi."
- s2.say[1] uz: "Holatni o'zgartirish kerak. Maydonda har bir harf yozilganda onChange hodisasi ishlaydi. Funksiyada event nuqta target nuqta value, ya'ni maydondagi yangi matn degani, setName'ga beriladi."
- s2.say[2] uz: "Kuzatib turing: R, Ro, Rob, Robo. Har harfda holat o'zgardi, React qayta chizdi va salomlashuv ham o'sdi."
- s2.help[0] uz: "onChange'ga, setName chaqiruviga va Components'dagi holatga qarang."
- s2.help[1] uz: "Harf yozildi, onChange holatni o'zgartirdi, value esa yangi matnni ko'rsatdi."
- s2.help[2] uz: "Aks-sado kabi: siz gapirasiz, maydon darrov takrorlaydi."

**S3**
- s3.ask[0] uz: "Maydonga o'zgarish hodisasini bering: funksiya nomini yozing"
- s3.ask[1] uz: "Funksiya ichida setName'ga maydondagi yangi matnni bering"
- s3.no.called uz: "Oz qoldi! Qavs bilan funksiya sahifa ochilishi bilan ishlab ketdi. Faqat nomini yozing."
- s3.no.lower uz: "Hechqisi yo'q! React'da Change so'zi katta harf bilan boshlanadi."
- s3.okInput uz: "Ishladi! Lekin React'da odatda onChange yoziladi."
- s3.no.noTarget uz: "Oz qoldi! Harflar maydonda bor, lekin salomlashuv bo'sh: hodisaning o'zida value yo'q. Oldin maydonning o'zini oling: target."
- s3.no.noValue uz: "Hechqisi yo'q! Maydonning o'zi berildi, matni emas. Oxiriga value qo'shing."
- s3.no.same uz: "Unday emas: holat o'ziga o'zi berildi va hech narsa o'zgarmadi. Maydondagi yangi matnni bering."
- s3.ok uz: "Barakalla! Ali deb yozildi va darrov salomlashdi."

**S4**
- s4.say[0] uz: "Xuddi shu narsani strelka bilan qisqa yozsa bo'ladi. e bu event'ning qisqa nomi. Ikkala yozuv ham to'g'ri, endi biz strelka bilan yozamiz."
- s4.help[0] uz: "onChange ichidagi strelkali funksiyaga qarang."
- s4.help[1] uz: "Strelkali funksiya hodisani oladi va yangi matnni holatga beradi."
- s4.help[2] uz: "Aylanma yo'l va to'g'ri yo'l kabi: borar joy bitta, biri qisqaroq."

**S5**
- s5.ask uz: "Nima bo'ladi? Variantni tanlang"
- s5.right uz: "To'ppa-to'g'ri! Maydon va holat qanday bog'langanini bilasiz."
- s5.no uz: "Oz qoldi! Holat nimadan boshlanadi? onChange bormi?"

**S6**
- s6.say[0] uz: "Holat bilan yozish paytida ham ko'p narsa qilish mumkin. Pastda hisoblagich: nechta harf yozilgani va eng ko'pi o'n ikkita."
- s6.say[1] uz: "O'n ikkidan oshsa, juda uzun degan yozuv chiqadi. Harfni o'chirsak, yo'qoladi. Hammasi yozish paytida, hech qanday tugmasiz."
- s6.help[0] uz: "Harflar soniga va paydo bo'ladigan ogohlantirishga qarang."
- s6.help[1] uz: "Holat har harfda yangilanadi, shuning uchun sahifa ham har harfda o'zgaradi."
- s6.help[2] uz: "Telefonda xabar yozganda belgilar soni o'zgarib turadi-ku."

**S7**
- s7.ask uz: "Laqab maydonini bo'laklardan yig'ing: yozilgan laqab pastda darrov chiqsin"
- s7.no.quoted uz: "Oz qoldi! Qo'shtirnoq ichida value doim bir xil so'z bo'lib qoladi."
- s7.no.called uz: "Hechqisi yo'q! Strelkasiz setNick darrov ishlaydi. Strelkali bo'lakni oling."
- s7.no.badStart uz: "Unday emas: holat bo'sh matndan boshlanadi."
- s7.ok uz: "Juda zo'r! Laqab yozildi va pastda paydo bo'ldi."

**S8**
- s8.ask uz: "Buzilgan qatorni bosing va tuzating"
- s8.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s8.ok uz: "Barakalla! Maydon yana jonlandi."

**S9**
- s9.say[0] uz: "Endi o'z maydoningizni yasang! Topshiriqni tanlang, holat, value va onChange yozing, natija sahifada darrov ko'rinsin."
- s9.ask uz: "Holatni, maydonni va chiqishni yozing"
- s9.no.frozen uz: "Oz qoldi! Maydonga yozib bo'lmayapti. onChange joyidami?"
- s9.no.notShown uz: "Hechqisi yo'q! Matn holatga tushyapti, lekin sahifada ko'rinmayapti."
- s9.no.hint uz: "Unday emas: ogohlantirish kerakli paytda chiqmayapti. Uzunlik shartiga qarang."
- s9.ok uz: "Ajoyib! Maydoningiz har harfga javob beryapti."

**E1**
- e1.say[0] uz: "Esingizdami, value berilsa, yozsa bo'ladi degandim? Adashibman! value faqat ko'rsatadi. Yozish uchun onChange holatni o'zgartirishi kerak."
- e1.say[1] uz: "Maydon va holat juft ishlaydi: value holatni ko'rsatadi, onChange esa maydondagi yangi matnni holatga beradi. Shuning uchun sahifa har harfda yangilanadi."
- e1.say[2] uz: "Qidiruv maydonini alohida komponent qilsak-chi? Unda yozilgan matn qahramonlar ro'yxatiga qanday yetadi? Keyingi darsda bilib olamiz!"

## 4. Общее решение
1. **Без «noto'g'ri» и в разборе подсказки** (`s9.no.hint`): «kerakli paytda chiqmayapti».
2. **`onInput` засчитывается с пометкой** — так честно для React.
3. **Мост:** S1 Урока 19 — `SearchBox` вынесен в свой файл, а список героев в `App` его не слышит.
4. **По итогам раунда (`urok-18/04-metodist-otvet.md`):** `event.target` в state — белая страница; `event.value` — буквы остаются, приветствие пустое; без «yorliq» в значении «ярлык».
