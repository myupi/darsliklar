// Проверка практик курса React без браузера (21.12.2026): node tools/rxp/check.mjs <NN|NN,NN|all> [--v]
// Данные практики (pNN.jsx) и каркас (rp-kit.jsx) выполняются в node вместе с движком курса — тот же разбор, что в уроке:
//   · верный ответ (answer) каждого задания и дополнительной задачи проходит; начальный код (code0) — нет;
//   · у каждого неверного ввода из probe: [[ввод, 'ключ причины' | null]] — та причина, что ждёт практика (ввод — вместо рамки
//     у заданий с рамкой, иначе весь код);
//   · своя работа по умолчанию (ownDefault) проходит четвёртое задание и все пункты его списка; крючок — не «чисто».
// На трёх языках. --v — печатать фразы причин.
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const es = await import('/Users/mac/Projects/game/node_modules/esbuild/lib/main.js');
const T = (p) => readFileSync(join(root, 'tools', p), 'utf8');
const arg = process.argv[2] || 'all';
const V = process.argv.includes('--v');
const list = arg === 'all' ? readdirSync(here).filter((f) => /^p\d\d\.jsx$/.test(f)).map((f) => f.slice(1, 3)) : arg.split(',').map((x) => String(x).padStart(2, '0'));
const stubReact = { createElement: () => null, Fragment: 'f', useRef: () => ({}), useLayoutEffect() {}, useEffect() {}, useState: (v) => [v, () => {}], useMemo: (f) => f(), useCallback: (f) => f };
let bad = 0;
for (const nn of list) {
  const pSrc = readFileSync(join(here, 'p' + nn + '.jsx'), 'utf8');
  const head = pSrc.split('\n')[0];
  const parts = ['rxp/rp-base.jsx'].map(T).concat([pSrc], ['jsengine/jsengine-core.jsx', 'rxengine/rx-engine.jsx'].map(T));
  if (/@rxp-api/.test(head)) parts.push(T('rxengine/rx-api-data.part.jsx'), T('rxengine/rx-api.jsx'));
  if (/@rxp-icons/.test(head)) parts.push(T('react9/r9-icons.part.jsx'), "rxAddPkg('react-icons', { subs: { fa: { FaStar: R9_ICONS.FaStar, FaCoins: R9_ICONS.FaCoins, FaRegStar: R9_ICONS.FaRegStar }, gi: { GiBroadsword: R9_ICONS.GiBroadsword, GiCheckedShield: R9_ICONS.GiCheckedShield } }, root: ['IconContext', 'IconBase', 'GenIcon', 'DefaultContext', 'IconsManifest'] });");
  parts.push(T('rxp/rp-kit.jsx').replace(/export default function/, 'function'));
  const code = (await es.transform(parts.join('\n'), { loader: 'jsx' })).code;
  const F = new Function('React', 'PaperBrowser', 'LANGS', 'useStore', 'usePick', 'Icon',
    'let useRef = React.useRef, useState = React.useState, useEffect = React.useEffect, useLayoutEffect = React.useLayoutEffect, useMemo = React.useMemo, useCallback = React.useCallback;\n' + code +
    '\nreturn { PR, C, FB, META, rpRun, rpErrMsg, rpWarnMsg, rpTermMsg, rpBare, RP_CYR, setLang: (l) => { RP_LANG = l; } };');
  const E = F(stubReact, () => null, ['uz', 'ru', 'en'], () => ({}), () => (x) => x, () => null);
  const errs = [];
  const say = (m) => (m && typeof m === 'object' ? m.ru : String(m));
  // Причина, как её выберет урок (useCpTask → judge).
  const judge = (spec, codeStr, st) => {
    if (!String(codeStr).trim()) return { ok: false, msg: 'empty' };
    const R = E.rpRun(spec, codeStr);
    let g; try { g = spec.goal(R, st || {}); } catch (e) { g = 'THROW ' + e.message; }
    if (g === true || g == null) return { ok: true, R };
    let w = null; try { w = spec.why ? spec.why(R, st || {}) : null; } catch (e) { w = 'THROW ' + e.message; }
    if (w) return { ok: false, msg: w, R };
    if (R.term) return { ok: false, msg: R.err ? E.rpTermMsg(R) : g === false ? E.FB.notYet : g, R };
    if (E.RP_CYR.test(E.rpBare(codeStr))) return { ok: false, msg: E.FB.cyr, R };
    if (R.kind !== 'ok' || R.errs.some((e) => /^Uncaught /.test(e))) return { ok: false, msg: E.rpErrMsg(R), R };
    if (g && g !== false) return { ok: false, msg: g, R };
    if (R.warns.length) return { ok: false, msg: E.rpWarnMsg(R), R };
    return { ok: false, msg: E.FB.notYet, R };
  };
  const keyOf = (m, Cn) => { if (!m || typeof m !== 'object') return String(m); for (const k of Object.keys(Cn || {})) if (Cn[k] === m) return k; for (const k of Object.keys(Cn || {})) { const c = Cn[k]; if (c && c.ru && c.ru.indexOf('{') > 0 && m.ru && m.ru.indexOf(c.ru.split('{')[0]) === 0) return k; } for (const k of Object.keys(E.FB)) if (E.FB[k] === m) return 'FB.' + k; for (const k of Object.keys(E.FB)) if ( (E.FB[k] && m.ru && (m.ru.indexOf('\u2063') > 0 ? m.ru.split('\u2063')[0] === E.FB[k].ru.split('{')[0].split('\u2063')[0] : m.ru.slice(0, 30) === E.FB[k].ru.slice(0, 30)))) return 'FB.' + k; return '?' + (m.ru || '').slice(0, 50); };
  for (const L of ['uz', 'ru', 'en']) {
    E.setLang(L);
    const pk = (x) => (x && typeof x === 'object' ? (x[L] !== undefined ? x[L] : x.ru) : x);
    const store = { v: {}, get(k) { return this.v[k]; }, set(k, v) { this.v[k] = v; } };
    // крючок
    try {
      const H = E.PR.hook;
      const spec = Object.assign({ pre: [], post: [] }, H, { file: H.file || E.PR.file || 'App.jsx', acts: typeof H.acts === 'function' ? H.acts(pk) : H.acts, files: typeof H.files === 'function' ? H.files(pk) : H.files });
      const R = E.rpRun(spec, H.code(pk).join('\n'));
      if (V && L === 'uz' && R.logs && R.logs.length) console.log('  крючок, консоль:', R.logs.join(' | '));
      if (R.term ? R.ok && !H.okHook : R.clean && !H.okHook) errs.push(L + ' крючок: всё чисто, беды нет');
      if (V && L === 'uz') console.log('  крючок:', R.term ? R.rows.slice(-2).map((x) => x.t).join(' / ') : R.kind + ' ' + (R.errs[0] || R.warns[0] || R.text).slice(0, 90));
    } catch (e) { errs.push(L + ' крючок: ' + e.message); }
    E.PR.tasks.forEach((mk, i) => {
      let cfg;
      try { cfg = mk(pk, store); } catch (e) { errs.push(L + ' t' + (i + 1) + ': ' + e.stack.split('\n').slice(0, 2).join(' ')); return; }
      const Cn = E.C['t' + (i + 1)];
      const one = (spec, tag) => {
        const a = judge(spec, spec.answer, spec.slot ? { v: spec.slot.ans } : {});
        if (!a.ok) errs.push(L + ' ' + tag + ' ответ не прошёл: ' + keyOf(a.msg, Cn) + (a.R ? ' [' + a.R.kind + '] ' + ((a.R.errs || [])[0] || (a.R.warns || [])[0] || (a.R.text || '')).slice(0, 120) : ''));
        if (spec.code0 && String(spec.code0).trim()) {
          const z = judge(spec, spec.code0, spec.slot ? { v: spec.slot.v0 } : {});
          if (z.ok) errs.push(L + ' ' + tag + ' начальный код уже проходит');
          else if (V && L === 'uz') console.log('  ' + tag + ' начальный →', keyOf(z.msg, Cn));
        }
        (spec.probe || []).forEach(([inp, want]) => {
          const codeStr = spec.slot ? spec.slot.pre + inp + spec.slot.post : inp;
          const r = judge(spec, codeStr, spec.slot ? { v: inp } : {});
          const got = r.ok ? 'OK' : keyOf(r.msg, Cn);
          const w = want == null ? 'OK' : want;
          if (got !== w) errs.push(L + ' ' + tag + ' «' + inp.replace(/\n/g, '⏎').slice(0, 60) + '» → ' + got + ', ждали ' + w);
          else if (V && L === 'uz') console.log('  ' + tag + ' «' + inp.replace(/\n/g, '⏎').slice(0, 50) + '» →', got);
        });
        if (L === 'uz' && Cn) ['say', 'ask', 'ok'].forEach((k) => { if (!Cn[k]) errs.push('C.t' + (i + 1) + '.' + k + ' нет'); });
      };
      one(cfg, 't' + (i + 1));
      if (cfg.drill) one(cfg.drill, 't' + (i + 1) + '.drill');
      if (i === 3) {
        const own = Object.assign({ pre: [], post: [] }, E.PR.own ? E.PR.own(pk) : {});
        const d = E.PR.ownDefault(pk);
        const r = judge(cfg, d, {});
        if (!r.ok) errs.push(L + ' своё по умолчанию не прошло t4: ' + keyOf(r.msg, Cn));
        const R = E.rpRun(Object.assign({}, own, cfg), d);
        if (cfg.list) cfg.list.forEach((x, k) => { let ok = false; try { ok = x.ok(R); } catch (e) { ok = false; } if (!ok) errs.push(L + ' список t4, пункт ' + (k + 1) + ' не горит на своём по умолчанию'); });
      }
    });
  }
  // форма текстов
  const all = JSON.stringify(E.C) + JSON.stringify(E.META);
  if (/[‘’ʻʼ]/.test(JSON.stringify(Object.values(E.C).map((x) => JSON.stringify(x)).join('').match(/"uz":"[^"]*"/g) || []))) errs.push('uz: апостроф не ASCII');
  for (const k of Object.keys(E.C)) {
    const s = JSON.stringify(E.C[k]);
    const uz = (s.match(/"uz":"(?:[^"\\]|\\.)*"/g) || []).join(' ');
    if (/\bxato\b|noto'g'ri|\busul\b|\bavval\b/i.test(uz)) errs.push('C.' + k + ': в uz есть xato / noto\'g\'ri / usul / avval');
    if (/ — | – /.test(uz)) errs.push('C.' + k + ': тире в uz');
  }
  console.log((errs.length ? '✗ ' : '✓ ') + 'p' + nn + (errs.length ? ': ' + errs.length + ' замеч.' : ''));
  errs.forEach((e) => console.log('   ' + e));
  bad += errs.length;
  void all;
}
process.exit(bad ? 1 : 0);
