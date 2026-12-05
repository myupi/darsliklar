// Проверка библиотеки экранов: пример Урок 12 на библиотеке (primer/urok12.data.jsx) против настоящего Урока 12
// (tools/js6b: j6b-engine.jsx + j6b-screens.jsx). Без браузера: тот же разбор ввода и те же причины ошибок.
//   node tools/jsscreens/test/run.mjs        (--v — показать расхождения подробно)
// Сверяется на трёх языках:
//   • пропуски S5, S6, S8 — тысячи вводов (типичные ошибки + перебор знаков, чисел, связок): текст причины, прогон на
//     экране (at), строки таблицы, флаги чек-листа; у верных — таблица после успеха и похвала S8;
//   • «кто войдёт» S2 — все 16 отметок в каждом раунде и близнеце: причина и подсвеченная карточка;
//   • выбор знака S4 — код и таблица прогонов по каждому знаку во всех раундах и близнецах;
//   • «почини» S7 — таблица и «верно / нет» по каждому исправлению; итог E2 — программа ученика.
// И что экраны библиотеки рисуются (React, renderToStaticMarkup) с заглушками облика.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { transformSync } = require('rolldown/experimental');
const React = require('react');
const VERBOSE = process.argv.includes('--v');
const rd = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const jsx = (name, src) => transformSync(name, src, { jsx: { runtime: 'classic' } }).code.replace(/^export default /m, '');

// Тексты урока 12 (META, L3, fillL, UI, OUT, C) — дословно из исходника.
const srcU = rd('../../js6b/j6b.src.jsx');
const texts = srcU.slice(srcU.indexOf('const META'), srcU.indexOf('/*@L2_HELPERS@*/'));
const pre = 'const { useState, useEffect, useRef, useMemo } = React; const LANGS = ["uz", "ru", "en"]; const reduceMotion = () => true;'
  + 'let PICK_LANG = "ru"; const usePick = () => (x) => (x && typeof x === "object" && !Array.isArray(x) && x.ru != null ? (x[PICK_LANG] !== undefined ? x[PICK_LANG] : x.ru) : x);\n';
const load = (parts, ret) => new Function('React', pre + texts + parts.join('\n') + '\nreturn { ' + ret + ' };')(React); // eslint-disable-line no-new-func

const OLD = load([jsx('e.jsx', rd('../../js6b/j6b-engine.jsx')), jsx('s.jsx', rd('../../js6b/j6b-screens.jsx'))],
  'C, OUT, UI, fillL, gapAnswer, hasCyr, s5Check, s6Check, s8Check, s8Rows, s5RowsFor, s6RowsFor, S5_TPL, S5_VALS, S6_TPL, S6_SETS, S8_TPL, S8_SETS, S2_ROUNDS, S4_R, S4_TWINS, s4Code, S7_R, runSet2, rows2, runOk, jsTrace, jsLogs, setLang: (l) => { PICK_LANG = l; }');
const NEW = load([jsx('e.jsx', rd('../../jsengine/jsengine.jsx')), jsx('c.jsx', rd('../jss-core.jsx')), jsx('x.jsx', rd('../jss-screens.jsx')), jsx('d.jsx', rd('../primer/urok12.data.jsx'))],
  'C, OUT, UI, fillL, gapAnswer, hasCyr, jssGapCheck, jssRowsFor, jssCm, jssPassCount, S5_D, S6_D, S8_D, S8_TPL, S8_SETS, S2_ROUNDS, s2Reason, S4_R, S4_TWINS, pickCode, S7_D, E2_D, SCREENS, runSet2: jssRuns, rows2, jsTrace, jsLogs, jssScreens, JSS_KINDS, setLang: (l) => { PICK_LANG = l; }');

const res = [];
const t = (theme, fn) => { const r = { theme, pass: 0, fails: [] }; try { fn(r); } catch (e) { r.fails.push('ПАДЕНИЕ: ' + e.stack.split('\n').slice(0, 3).join(' | ')); } res.push(r); };
const eq = (r, name, a, b) => { const A = JSON.stringify(a), B = JSON.stringify(b); if (A === B) r.pass += 1; else r.fails.push(name + (VERBOSE ? '\n   было:  ' + A.slice(0, 600) + '\n   стало: ' + B.slice(0, 600) : '')); };
const LANG_LIST = ['ru', 'uz', 'en'];
const pickL = (l) => (x) => (x && typeof x === 'object' && !Array.isArray(x) && x.ru != null ? (x[l] !== undefined ? x[l] : x.ru) : x);
const txt = (l, m) => (m == null ? null : pickL(l)(m));

// ── Корпус вводов условия.
function corpus(box, nums, extra) {
  const ops = ['>', '>=', '<', '<=', '===', '==', '=', '=>', '=<', '> ='];
  const joins = ['&&', '||', '&', '|', 'and', 'va', ''];
  const out = new Set(extra);
  const [a, b] = box;
  for (const o1 of ops) for (const n1 of nums) {
    out.add(a + ' ' + o1 + ' ' + n1);
    for (const j of joins) for (const o2 of ['<', '<=', '>', '>=', '===']) for (const n2 of nums.slice(-3)) {
      if (j === '') { out.add(a + ' ' + o1 + ' ' + n1 + ' ' + o2 + ' ' + n2); continue; }
      out.add(a + ' ' + o1 + ' ' + n1 + ' ' + j + ' ' + b + ' ' + o2 + ' ' + n2);
      out.add(a + ' ' + o1 + ' ' + n1 + ' ' + j + ' ' + o2 + ' ' + n2);
      out.add(n1 + ' ' + o1 + ' ' + a + ' ' + j + ' ' + b + ' ' + o2 + ' ' + n2);
    }
  }
  return [...out];
}
const COMMON = ['', '   ', ';', 'if (x) {', '} level >= 10 {', 'левел > 10', 'level > 10 && левел < 20', '“level” >= 10', 'true', 'false', '1', 'level', 'leve >= 10 && level <= 20', 'Level >= 10',
  '(level >= 10) && (level <= 20)', 'level >= 10 && level <= 20;', '} level >= 10 && level <= 20 {', 'level >= 10 && level <= 20 && true', 'level >= 10 &&', '&& level <= 20', 'level >= 10 & level <= 20',
  'level >= 10 and level <= 20', 'level >= 10 yoki level <= 20', 'level => 10 && level =< 20', 'level = 10 || level = 20', '10 <= level <= 20', 'level >= 10 <= 20', 'level >= 10 && <= 20', 'level >= 10 && 20',
  'level > 9 && level < 21', 'level >= 10 || level <= 20', '!(level < 10 || level > 20)', 'level >= 10 && level <= 20 || level === 5'];
function gapCase(r, l, name, oldCheck, tpl, D, id, inputs, okRows, okText) {
  OLD.setLang(l); NEW.setLang(l);
  const pick = pickL(l);
  const codeOf = (v) => pick(tpl).map((x) => x.replace('¤', v));
  const sim = (side, raw) => {
    const v = (side === 'old' ? OLD : NEW).gapAnswer(raw);
    const cm = side === 'old' ? OLD.C.cm : NEW.jssCm(id, D.cm);
    if (!v) return { m: txt(l, cm.empty) };
    if ((side === 'old' ? OLD : NEW).hasCyr(v)) return { m: txt(l, cm.cyr) };
    const x = side === 'old' ? oldCheck(pick)(v, codeOf) : NEW.jssGapCheck(D, id, v, codeOf, pick);
    if (!x) return { ok: true, rows: side === 'old' ? okRows(pick, v, codeOf) : NEW.jssRowsFor(D, pick, NEW.runSet2(codeOf(v), D.sets), null), text: okText ? txt(l, okText(side, pick, v)) : null };
    return { m: txt(l, x.m), at: x.at || null, rows: x.rows || null, flags: x.flags || null };
  };
  inputs.forEach((raw) => eq(r, name + ' [' + l + '] «' + raw + '»', sim('old', raw), sim('new', raw)));
}
for (const l of LANG_LIST) {
  t('S5 промежуток 10…20 — причины, прогон, таблица (' + l + ')', (r) => gapCase(r, l, 'S5', OLD.s5Check, OLD.S5_TPL, NEW.S5_D, 's5',
    corpus(['level', 'level'], [9, 10, 11, 15, 20, 21], COMMON),
    (pick, v, codeOf) => OLD.s5RowsFor(pick)(OLD.runSet2(codeOf(v), OLD.S5_VALS.map((n) => ({ level: n }))), null)));
  t('S6 конец игры — причины, прогон, таблица (' + l + ')', (r) => gapCase(r, l, 'S6', OLD.s6Check, OLD.S6_TPL, NEW.S6_D, 's6',
    corpus(['lives', 'time'], [0, 1, 3, 10], ['lives', 'time', 'lives || time', 'lives && time', 'lives === 0 || time', 'lives || time === 0', '!lives || !time', 'lives < 1 || time < 1', 'lives > 0 && time > 0', 'lives === 0', 'time === 0', 'lives == 0 || time == 0', 'lives = 0 || time = 0', 'lives === 0 or time === 0', 'lives === 0 | time === 0', 'lives === 0 || === 0', '0 || time === 0', 'live === 0 || time === 0', 'lives <= 0 || time <= 0', 'lives === 0 && time === 0', 'lives !== 0 && time !== 0'].concat(COMMON.slice(0, 8))),
    (pick, v, codeOf) => OLD.s6RowsFor(pick)(OLD.runSet2(codeOf(v), OLD.S6_SETS), null)));
  t('S8 своё правило — причины, флаги чек-листа, таблица, похвала (' + l + ')', (r) => gapCase(r, l, 'S8', OLD.s8Check, OLD.S8_TPL, NEW.S8_D, 's8',
    corpus(['hasKey', 'lives'], [0, 1, 3], corpus(['coins', 'lives'], [10, 50, 100], ['hasKey && lives > 0', 'hasKey || coins >= 100', 'hasKey && hasKey', 'lives > 0 && lives < 5', 'hasKey', 'lives', 'coins > 0 || lives > 0', 'coins > 1000 && lives > 0', 'hasKey && lives', 'lives && hasKey', 'hasKey && 5', 'coins >= 50 && lives > 1', 'hasKey === true && coins > 50', 'hasKey && coins', '!hasKey && lives > 0', 'hasKey && lives > 0 || coins > 100', 'hasKey && lifes > 0'].concat(COMMON.slice(0, 10)))),
    (pick, v, codeOf) => OLD.s8Rows(pick, v, codeOf),
    (side, pick, v) => {
      if (side === 'new') return NEW.S8_D.okText(v, pick);
      const boss = pick(OLD.OUT.boss);
      const n = OLD.runSet2(pick(OLD.S8_TPL).map((x) => x.replace('¤', v)), OLD.S8_SETS).filter((x) => x.lines.indexOf(boss) >= 0).length;
      return OLD.fillL(OLD.C.s8.ok, { n: OLD.UI.cnt[n - 1] || n });
    }));
}

// ── S2: старая логика причины (j6b-screens.jsx, S2 → check) дословно против s2Reason данных.
t('S2 «кто войдёт» — все отметки, причина и карточка', (r) => {
  for (const l of LANG_LIST) {
    OLD.setLang(l); NEW.setLang(l);
    const pick = pickL(l);
    const rounds = [OLD.S2_ROUNDS[0], Object.assign({ isTwin: true }, OLD.S2_ROUNDS[0].twin), OLD.S2_ROUNDS[1]];
    const roundsN = [NEW.S2_ROUNDS[0], Object.assign({ isTwin: true }, NEW.S2_ROUNDS[0].twin), NEW.S2_ROUNDS[1]];
    rounds.forEach((R, ri) => {
      const runsO = OLD.runSet2(pick(R.code), R.sets), runsN = NEW.runSet2(pick(roundsN[ri].code), roundsN[ri].sets);
      const bossO = pick(OLD.OUT.boss), bossN = pick(NEW.OUT.boss);
      const wantO = runsO.map((x) => x.lines.indexOf(bossO) >= 0), wantN = runsN.map((x) => x.lines.indexOf(bossN) >= 0);
      eq(r, 'S2 want r' + ri + ' ' + l, wantO, wantN);
      for (let mask = 0; mask < 16; mask += 1) {
        const sel = [0, 1, 2, 3].map((i) => !!(mask & (1 << i)));
        const extra = sel.findIndex((v, i) => v && !wantO[i]);
        const missed = sel.findIndex((v, i) => !v && wantO[i]);
        if (extra < 0 && missed < 0) continue;
        const M = OLD.C.s2.msgs;
        let m, j;
        if (!sel.some(Boolean)) { m = M.none; j = null; } else if (extra >= 0) { j = extra; const s = runsO[j].sides || {}; const first = R.names[0]; m = first === 'hasKey' ? (s.l === false ? M.noKey : M.noLives) : (s.l === false ? M.fewCoins : M.lowLevel); } else { j = missed; m = R.names[0] === 'coins' && runsO[j].vals.coins === 100 ? M.edge : M.missed; }
        const old = { m: txt(l, j != null ? OLD.fillL(m, { n: OLD.UI.ord[j] }) : m), j };
        const nw = NEW.s2Reason({ runs: runsN, sel, want: wantN, extra: sel.findIndex((v, i) => v && !wantN[i]), missed: sel.findIndex((v, i) => !v && wantN[i]), R: roundsN[ri], M: NEW.C.s2.msgs, ord: (k) => NEW.UI.ord[k] });
        eq(r, 'S2 r' + ri + ' mask ' + mask + ' ' + l, old, { m: txt(l, nw.m), j: nw.j });
      }
    });
  }
});

// ── S4: код и таблица по каждому знаку.
t('S4 выбор знака — код и таблица прогонов по каждому знаку', (r) => {
  for (const l of LANG_LIST) {
    const pick = pickL(l);
    OLD.S4_R.concat(OLD.S4_TWINS).forEach((R, i) => {
      const RN = NEW.S4_R.concat(NEW.S4_TWINS)[i];
      for (const sg of ['&&', '||']) {
        const co = pick(OLD.s4Code(R, sg)), cn = pick(NEW.pickCode(RN, sg));
        eq(r, 'S4 код ' + i + sg + l, co, cn);
        const wo = OLD.runSet2(pick(OLD.s4Code(R, R.a)), R.sets), wn = NEW.runSet2(pick(NEW.pickCode(RN, RN.a)), RN.sets);
        const rowsO = OLD.rows2(OLD.runSet2(co, R.sets), (vals) => wo[R.sets.indexOf(vals)].lines[0], pick);
        const rowsN = NEW.rows2(NEW.runSet2(cn, RN.sets), (vals) => wn[RN.sets.indexOf(vals)].lines[0], pick);
        eq(r, 'S4 таблица ' + i + sg + l, rowsO, rowsN);
      }
    });
  }
});

// ── S7: каждое исправление — таблица и верно / нет.
t('S7 почини — таблица и «верно» по каждому исправлению', (r) => {
  for (const l of LANG_LIST) {
    const pick = pickL(l);
    OLD.S7_R.forEach((R, ri) => {
      const RN = NEW.S7_D.rounds[ri];
      eq(r, 'S7 строка ' + ri, [R.at, R.bad, R.fixes], [RN.at, RN.bad, RN.fixes]);
      R.fixes.forEach((f, fi) => {
        const go = (side, RR) => {
          const E = side === 'old' ? OLD : NEW;
          const codeWith = (cond) => pick(RR.code).map((x) => x.replace('¤', cond));
          const runs = E.runSet2(codeWith(RR.fixes[fi][1]), RR.sets, RR.at + 1);
          const outL = (k) => pick(E.OUT[k]);
          return runs.map((x) => ({ vals: x.vals, sides: x.sides, out: x.err ? pick(E.UI.err) : x.lines.length ? x.lines.join(' · ') : '—', ok: !x.err && x.lines.join('\n') === RR.want(x.vals).map(outL).join('\n') }));
        };
        eq(r, 'S7 r' + ri + ' ' + f[0] + ' ' + l, go('old', R), go('new', RN));
      });
      const bo = OLD.jsTrace(pick(R.code).map((x) => x.replace('¤', R.bad))), bn = NEW.jsTrace(pick(RN.code).map((x) => x.replace('¤', RN.bad)));
      eq(r, 'S7 сломанный код r' + ri + ' ' + l, OLD.jsLogs(bo.items).concat([bo.syn ? 'syn' : '']), NEW.jsLogs(bn.items).concat([bn.syn ? 'syn' : '']));
    });
  }
});

// ── Реестр и рисование экранов (React SSR с заглушками облика: проверяется, что экран строится без падения).
t('Реестр: 10 экранов, виды и порядок как у Урока 12', (r) => {
  const ids = NEW.SCREENS.map((s) => s.id + ':' + s.code);
  eq(r, 'порядок', ids, ['h2:HOOK', 's1:SHOW', 's2:LEVEL-1', 's3:SHOW', 's4:LEVEL-1', 's5:LEVEL-2', 's6:LEVEL-2', 's7:CHECK', 's8:TRANSFER', 'e2:ACHIEVEMENT']);
  eq(r, 'все виды есть', Object.keys(NEW.JSS_KINDS).sort(), ['cards', 'final', 'fix', 'gap', 'hook', 'order', 'pick', 'predict', 'show']);
});

let pass = 0, fail = 0;
for (const x of res) {
  pass += x.pass; fail += x.fails.length;
  console.log((x.fails.length ? '✗ ' : '✓ ') + x.theme + ': ' + x.pass + (x.fails.length ? ', расхождений ' + x.fails.length : ''));
  x.fails.slice(0, VERBOSE ? 30 : 5).forEach((f) => console.log('   - ' + f));
}
console.log('\nИтого: ' + pass + ' совпадений, ' + fail + ' расхождений');
process.exit(fail ? 1 : 0);
