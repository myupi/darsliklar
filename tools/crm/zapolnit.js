// Заполняет одну тему CRM через саму форму: запись «Informatsiya blogi», потом «Kompilyator». Ничего не удаляет и не подтверждает.
window.__crm = (() => {
  const S = (ms) => new Promise((r) => setTimeout(r, ms));
  const log = (window.__log = []);
  const vis = (e) => !!e && e.offsetParent !== null;
  const W = async (f, what, ms = 15000) => { const t = Date.now(); while (Date.now() - t < ms) { const v = f(); if (v) return v; await S(120); } throw new Error('не дождался: ' + what); };
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const card = () => $$('.v-overlay--active .v-card, .v-dialog .v-card').find((c) => /Yangi savol/i.test(c.innerText) && $$('button', c).some((b) => /^qo'shish$/i.test(b.innerText.trim())));
  const rows = () => $$('table tbody tr').filter((r) => /^\d+$/.test(((r.children[1] || {}).innerText || '').trim())).map((r) => [...r.children].map((x) => x.innerText.trim()));
  const setV = (el, v) => { Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value').set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
  const setF = (el, f) => { const d = new DataTransfer(); d.items.add(f); el.files = d.files; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
  const lab = (i) => (i.closest('.v-input') || i.parentElement).innerText.replace(/\s+/g, ' ');
  const open = async (type, tartib) => {
    const b = await W(() => $$('main button').find((x) => /^yangi savol$/i.test(x.innerText.trim()) && vis(x)), 'кнопка Yangi savol');
    b.click();
    const c = await W(card, 'окно');
    await S(500);
    const sel = $$('.v-select .v-field', c)[0];
    sel.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
    sel.click();
    const it = await W(() => $$('.v-overlay--active .v-list-item').find((x) => x.innerText.trim() === type), 'тип ' + type);
    it.click();
    await W(() => { const k = card(); return k && $$('.v-select', k)[0].innerText.includes(type); }, 'выбран ' + type);
    await S(500);
    const t = $$('input[type=number]', card())[0].value;
    if (t !== String(tartib)) throw new Error('Tartib ' + t + ', ждал ' + tartib);
    return card();
  };
  const save = async (c, want) => {
    $$('button', c).find((b) => /^qo'shish$/i.test(b.innerText.trim())).click();
    await W(() => !card() && rows().length === want, 'сохранение записи ' + want, 45000);
  };
  const run = async (T) => {
    if (location.pathname !== '/student-courses/lessons/' + T.id) throw new Error('не та страница ' + location.pathname);
    const h = await W(() => $$('main h1,main h2,main h3,main h4,main h5').map((x) => x.innerText.trim()).find((x) => /^Amaliy ish/.test(x)), 'заголовок');
    if (h !== T.crm) throw new Error('название: ' + h);
    await W(() => /ничего не найдено/.test(document.querySelector('table').innerText) || rows().length, 'список');
    await S(800);
    if (rows().length) throw new Error('ПРОПУСК: уже есть записи ' + JSON.stringify(rows().map((r) => r.slice(1, 4))));
    const F = {}; for (const l of ['uz', 'ru', 'en']) { const nm = 'amaliy-vazifa-' + T.dir + '-' + l + '.png'; F[l] = window.__F[nm]; if (!F[l] || F[l].size < 300000) throw new Error('нет файла ' + nm); }
    let c = await open('Informatsiya blogi', 1);
    let fi = $$('input[type=file]', c);
    if (fi.length !== 6 || ![1, 3, 5].every((k) => /Rasm\/video/.test(lab(fi[k]) || fi[k].closest('.v-input').textContent))) throw new Error('поля файлов info: ' + fi.length);
    setF(fi[1], F.uz); setF(fi[3], F.ru); setF(fi[5], F.en); await S(500);
    fi = $$('input[type=file]', card());
    if (fi.map((i) => (i.files[0] || {}).name || '').join() !== ['', F.uz.name, '', F.ru.name, '', F.en.name].join()) throw new Error('файлы info не встали');
    await save(card(), 1); log.push('info');
    await S(700);
    c = await open('Kompilyator', 2);
    let ta = $$('textarea:not([aria-hidden])', c);
    if (ta.length !== 5) throw new Error('текстовых полей ' + ta.length);
    setV(ta[0], T.uz); setV(ta[1], T.ru); setV(ta[2], T.en); setV(ta[3], T.prompt);
    fi = $$('input[type=file]', c);
    if (fi.length !== 3 || !/O.zbekcha/.test(lab(fi[0])) || !/Ruscha/.test(lab(fi[1])) || !/Inglizcha/.test(lab(fi[2]))) throw new Error('поля файлов compiler');
    setF(fi[0], F.uz); setF(fi[1], F.ru); setF(fi[2], F.en);
    for (const n of ['JavaScript', 'CSS']) { const x = $$('input[type=checkbox]', c).find((i) => lab(i).trim() === n); if (!x.checked) x.click(); await S(250); }
    await S(500); c = card(); ta = $$('textarea:not([aria-hidden])', c); fi = $$('input[type=file]', c);
    const ok = ta[0].value === T.uz && ta[1].value === T.ru && ta[2].value === T.en && ta[3].value === T.prompt && /^<!DOCTYPE html>/.test(ta[4].value) && !ta[5].value && !ta[6].value
      && $$('.v-select', c)[1].innerText.includes('zbekcha') && $$('input[type=checkbox]', c).every((i) => i.checked) && fi.map((i) => i.files[0].name).join() === [F.uz.name, F.ru.name, F.en.name].join();
    if (!ok) throw new Error('compiler заполнен не так');
    if (window.__stop) throw new Error('СТОП перед сохранением');
    await save(c, 2); log.push('compiler');
    return rows().map((r) => r.slice(1, 5).join(' · ').slice(0, 90)).join(' || ');
  };
  // переход внутри сайта, как нажатием ссылок: крошка модуля → тема
  const goTo = async (T) => {
    if (location.pathname === '/student-courses/lessons/' + T.id) return;
    if (!/\/modules\/412/.test(location.pathname)) (await W(() => $$('main a[href$="/student-courses/modules/412"]')[0], 'ссылка модуля')).click();
    const a = await W(() => $$('main a[href="/student-courses/lessons/' + T.id + '"]')[0], 'ссылка темы ' + T.id, 25000);
    a.click();
    await W(() => location.pathname === '/student-courses/lessons/' + T.id && $$('main h1,main h2,main h3,main h4,main h5').some((x) => x.innerText.trim() === T.crm), 'страница темы ' + T.id, 25000);
    await S(1500);
  };
  const all = async (Z, list) => {
    window.__res = [];
    for (const n of list) {
      log.length = 0;
      try { await goTo(Z[n]); window.__res.push(n + ' OK ' + (await run(Z[n]))); }
      catch (e) { window.__res.push(n + ' ОШИБКА ' + e.message + ' | сделано: ' + log.join()); if (!/^ПРОПУСК/.test(e.message)) { window.__res.push('КОНЕЦ'); return; } }
      await S(600);
    }
    window.__res.push('КОНЕЦ');
  };
  return { all: (Z, list) => { all(Z, list); return 'пошло ' + list.length; } };
})();
