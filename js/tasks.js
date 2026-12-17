'use strict';
/* ===== Структура экзамена telc Deutsch B2 ===== */
const PARTS = [
  { id: 'l1', mod: 'lesen', sec: 'lesen', name: 'Leseverstehen · Teil 1', short: 'Lesen 1', from: 1, n: 5, pts: 5, ref: 'Überschriften',
    instr: 'Lesen Sie zuerst die zehn Überschriften. Lesen Sie dann die fünf Texte und entscheiden Sie, welche Überschrift (a–j) am besten zu welchem Text (1–5) passt.',
    ru: 'Глобальное понимание: к каждому из 5 газетных текстов подберите один из 10 заголовков. 5 заголовков лишние.' },
  { id: 'l2', mod: 'lesen', sec: 'lesen', name: 'Leseverstehen · Teil 2', short: 'Lesen 2', from: 6, n: 5, pts: 5, ref: 'Texte',
    instr: 'Lesen Sie zuerst die beiden Artikel. Entscheiden Sie dann bei den Aufgaben 6–10, welche Lösung (a, b oder c) richtig ist.',
    ru: 'Детальное понимание: две статьи на одну тему и 5 вопросов с выбором a/b/c.' },
  { id: 'l3', mod: 'lesen', sec: 'lesen', name: 'Leseverstehen · Teil 3', short: 'Lesen 3', from: 11, n: 10, pts: 2.5, ref: 'Info-Texte',
    instr: 'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Info-Texte (a–l). Welcher Info-Text passt zu welcher Situation? Sie können jeden Info-Text nur einmal verwenden. Manchmal gibt es keine Lösung. Markieren Sie dann x.',
    ru: 'Выборочное понимание: 10 ситуаций и 12 информационных текстов. Каждый текст используется один раз; если подходящего нет — отметьте x.' },
  { id: 's1', mod: 'sprachbausteine', sec: 'sb', name: 'Sprachbausteine · Teil 1', short: 'Sprachb. 1', from: 21, n: 10, pts: 1.5,
    instr: 'Lesen Sie den Text und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke 21–30 passt.',
    ru: 'Грамматика: личное письмо с 10 пропусками, для каждого выберите один из трёх вариантов.' },
  { id: 's2', mod: 'sprachbausteine', sec: 'sb', name: 'Sprachbausteine · Teil 2', short: 'Sprachb. 2', from: 31, n: 10, pts: 1.5, ref: 'Wörter',
    instr: 'Lesen Sie den Text und entscheiden Sie, welches Wort aus dem Kasten (a–o) in die Lücken 31–40 passt. Sie können jedes Wort nur einmal verwenden. Nicht alle Wörter passen in den Text.',
    ru: 'Лексика: газетный текст, 10 пропусков и 15 слов. Каждое слово — один раз, 5 слов лишние.' },
  { id: 'h1', mod: 'hoeren', sec: 'hoeren', name: 'Hörverstehen · Teil 1', short: 'Hören 1', from: 41, n: 5, pts: 5, plays: 1, read: 30,
    instr: 'Sie hören eine Nachrichtensendung. Sie hören die Sendung nur einmal. Entscheiden Sie beim Hören, ob die Aussagen 41–45 richtig (+) oder falsch (–) sind. Lesen Sie zuerst die Aufgaben 41–45. Sie haben dazu 30 Sekunden Zeit.',
    ru: 'Глобальное понимание: выпуск новостей звучит только ОДИН раз, 5 утверждений по порядку сообщений. Перед началом — 30 секунд на чтение.' },
  { id: 'h2', mod: 'hoeren', sec: 'hoeren', name: 'Hörverstehen · Teil 2', short: 'Hören 2', from: 46, n: 10, pts: 2.5, plays: 1, read: 60,
    instr: 'Sie hören ein Rundfunk-Interview. Sie hören das Interview nur einmal. Entscheiden Sie beim Hören, ob die Aussagen 46–55 richtig (+) oder falsch (–) sind. Lesen Sie zuerst die Aufgaben 46–55. Sie haben dazu 60 Sekunden Zeit.',
    ru: 'Детальное понимание: радиоинтервью звучит только ОДИН раз, 10 утверждений richtig/falsch. Перед началом — 1 минута на чтение.' },
  { id: 'h3', mod: 'hoeren', sec: 'hoeren', name: 'Hörverstehen · Teil 3', short: 'Hören 3', from: 56, n: 5, pts: 5, plays: 1,
    instr: 'Sie hören fünf kurze Texte. Sie hören diese Texte nur einmal. Entscheiden Sie beim Hören, ob die Aussagen 56–60 richtig (+) oder falsch (–) sind.',
    ru: 'Выборочное понимание: 5 объявлений и советов, каждое звучит только ОДИН раз.' }
];
const PART = Object.fromEntries(PARTS.map(p => [p.id, p]));
const MODS = {
  lesen: { name: 'Leseverstehen', ru: 'Чтение', icon: '📖', max: 75, desc: '3 части · 20 заданий · 75 баллов' },
  sprachbausteine: { name: 'Sprachbausteine', ru: 'Грамматика и лексика', icon: '🧩', max: 30, desc: '2 части · 20 пропусков · 30 баллов' },
  hoeren: { name: 'Hörverstehen', ru: 'Аудирование', icon: '🎧', max: 75, desc: '3 части · 20 заданий · 75 баллов' },
  schreiben: { name: 'Schriftlicher Ausdruck', ru: 'Письмо', icon: '✍️', max: 45, desc: 'E-Mail на выбор: запрос или жалоба · 30 минут · 45 баллов' },
  sprechen: { name: 'Mündliche Prüfung', ru: 'Устная часть', icon: '🗣️', max: 75, desc: '3 части · около 15 минут · 75 баллов' }
};

/* ===== Ключи ===== */
function itemOf(ex, n) {
  if (n <= 5) return ex.lesen.teil1.texts[n - 1];
  if (n <= 10) return ex.lesen.teil2.items[n - 6];
  if (n <= 20) return ex.lesen.teil3.situations[n - 11];
  if (n <= 30) return ex.sprachbausteine.teil1.items[n - 21];
  if (n <= 40) return { answer: ex.sprachbausteine.teil2.answers[n - 31], explain: (ex.sprachbausteine.teil2.explains || [])[n - 31] };
  if (n <= 45) return ex.hoeren.teil1.items[n - 41];
  if (n <= 55) return ex.hoeren.teil2.items[n - 46];
  return ex.hoeren.teil3.texts[n - 56];
}
function keyOf(ex, n) { const a = itemOf(ex, n).answer; return typeof a === 'boolean' ? (a ? 'r' : 'f') : String(a); }
function scorePart(ex, pid, ans) {
  const p = PART[pid]; let c = 0;
  for (let n = p.from; n < p.from + p.n; n++) if (ans[n] != null && ans[n] === keyOf(ex, n)) c++;
  return { correct: c, total: p.n, pts: c * p.pts, max: p.n * p.pts };
}
const answered = (pid, ans) => { const p = PART[pid]; let c = 0; for (let n = p.from; n < p.from + p.n; n++) if (ans[n] != null && ans[n] !== '') c++; return c; };

/* ===== Контекст текущего задания ===== */
let ctx = null;
function newCtx(o) { ctx = Object.assign({ ans: {}, rv: false, exam: false, audio: {}, plays: {}, onChange() {}, save() {} }, o); return ctx; }

/* ===== Элементы заданий ===== */
function choice(n, values, labels, cls) {
  const key = ctx.rv ? keyOf(ctx.ex, n) : null;
  return `<div class="${cls}" data-q="${n}">` + values.map((v, i) => {
    let c = cls === 'opts' ? 'opt' : 'chip';
    if (ctx.ans[n] === v) c += ' on';
    if (ctx.rv) { if (v === key) c += ' good'; else if (ctx.ans[n] === v) c += ' bad'; }
    return `<button type="button" class="${c}" data-v="${v}"${ctx.rv ? ' disabled' : ''}>${labels[i]}</button>`;
  }).join('') + '</div>';
}
function qstate(n) { if (!ctx.rv) return ''; return ctx.ans[n] === keyOf(ctx.ex, n) ? ' is-good' : ' is-bad'; }
function mark(n) { if (!ctx.rv) return ''; return ctx.ans[n] === keyOf(ctx.ex, n) ? '<span class="mk good">✓</span>' : `<span class="mk bad">${ctx.ans[n] == null ? '—' : '✗'}</span>`; }
function expl(n, extra) {
  if (!ctx.rv) return '';
  const e = itemOf(ctx.ex, n).explain;
  return (e || extra) ? `<div class="expl">${extra ? `<b>${extra}</b> ` : ''}<span data-t>${esc(e || '')}</span></div>` : '';
}
function split(ref, work, label) {
  return `<div class="split"><aside class="refwrap" id="ref">${ref}</aside><div class="work">${work}</div></div>` +
    (label ? `<button type="button" class="fab" data-act="sheetOpen">📋 ${label}</button>` : '');
}
function gapText(text, fn) {
  return esc(text).split(/\n{2,}/).map(p => `<p>${p.replace(/\n/g, '<br>').replace(/\{(\d+)\}/g, (m, n) => fn(+n))}</p>`).join('');
}
function segsOf(x) { return Array.isArray(x.script) ? x.script : [{ v: x.v || 'f', t: x.script }]; }
function player(id, segs, max, label) {
  ctx.audio[id] = { segs, max: ctx.exam ? max : Infinity };
  return `<div class="player" data-audio="${id}"><button type="button" class="btn play" data-act="play" data-id="${id}"></button><span class="plays"></span>${label ? `<span class="plabel">${esc(label)}</span>` : ''}</div>`;
}
function refreshPlayers() {
  $$('.player').forEach(el => {
    const id = el.dataset.audio, a = ctx.audio[id]; if (!a) return;
    const b = $('.play', el), used = ctx.plays[id] || 0, playing = TTS.playingId === id;
    el.classList.toggle('playing', playing);
    if (playing) { b.innerHTML = ctx.exam ? '🔊 Идёт запись…' : '⏹ Стоп'; b.disabled = !!ctx.exam; }
    else if (ctx.exam) {
      const left = a.max - used;
      b.innerHTML = left > 0 ? '▶ Слушать' : '✓ Прослушано'; b.disabled = left <= 0 || !!TTS.playingId || !!ctx.hold;
      $('.plays', el).textContent = left > 0 ? `осталось: ${left} из ${a.max}` : '';
    } else { b.innerHTML = '▶ Слушать'; b.disabled = false; }
  });
}
function playAudio(id) {
  const a = ctx.audio[id]; if (!a) return;
  if (TTS.playingId === id) { if (!ctx.exam) { TTS.stop(); refreshPlayers(); } return; }
  if (ctx.exam) {
    if (TTS.playingId) return;
    const used = ctx.plays[id] || 0; if (used >= a.max) return;
    ctx.plays[id] = used + 1; ctx.save();
  }
  TTS.playingId = id;
  TTS.speak(a.segs, () => { refreshPlayers(); }, ctx.ex.id + '/' + id);
  refreshPlayers();
}
function transcript(segs) {
  if (!ctx.rv) return '';
  return `<details class="script"><summary>Транскрипт</summary>${segs.map(s => `<p${segs.length > 1 ? ` class="turn ${s.v}"` : ''}>${esc(s.t)}</p>`).join('')}</details>`;
}
const RF = [['r', 'f'], ['Richtig (+)', 'Falsch (–)']];

/* ===== Рендер частей ===== */
const R = {
  l1(ex) {
    const t = ex.lesen.teil1;
    const ref = `<div class="card refcard"><h4>Überschriften a–j</h4><ol class="letters">${t.headlines.map((h, i) => `<li><b>${LET[i]}</b><span>${esc(h)}</span></li>`).join('')}</ol></div>`;
    const work = t.texts.map((x, i) => { const n = i + 1; return `<div class="card q${qstate(n)}"><div class="qhead"><span class="qn">${n}</span>${mark(n)}</div><div class="prose">${paras(x.text)}</div>${choice(n, LET.slice(0, 10).split(''), LET.slice(0, 10).split(''), 'chips')}${expl(n, ctx.rv ? `${x.answer}) ${esc(t.headlines[LET.indexOf(x.answer)])}` : '')}</div>`; }).join('');
    return split(ref, work, 'Überschriften');
  },
  l2(ex) {
    const t = ex.lesen.teil2;
    const ref = t.texts.map(x => `<div class="card refcard article"><h3>${esc(x.title)}</h3><div class="prose">${paras(x.text)}</div></div>`).join('');
    const work = t.items.map((it, i) => { const n = i + 6; return `<div class="card q${qstate(n)}"><div class="qhead"><span class="qn">${n}</span><span class="qt">${esc(it.q)}</span>${mark(n)}</div>${choice(n, ['0', '1', '2'], it.options.map((o, j) => `<b>${LET[j]}</b><span>${esc(o)}</span>`), 'opts')}${expl(n)}</div>`; }).join('');
    return split(ref, work, 'Texte');
  },
  l3(ex) {
    const t = ex.lesen.teil3, vals = [...LET.slice(0, 12).split(''), 'x'];
    const ref = `<div class="ads">${t.ads.map((a, i) => `<div class="card ad"><b class="adl">${LET[i]}</b><h4>${esc(a.title)}</h4><p>${esc(a.text)}</p></div>`).join('')}</div>`;
    const work = t.situations.map((s, i) => { const n = i + 11; return `<div class="card q${qstate(n)}"><div class="qhead"><span class="qn">${n}</span><span class="qt">${esc(s.text)}</span>${mark(n)}</div>${choice(n, vals, vals, 'chips')}${expl(n, ctx.rv ? (s.answer === 'x' ? 'x — подходящего текста нет.' : `${s.answer}) ${esc(t.ads[LET.indexOf(s.answer)].title)}.`) : '')}</div>`; }).join('');
    return split(ref, work, 'Info-Texte');
  },
  s1(ex) {
    const t = ex.sprachbausteine.teil1;
    const body = gapText(t.text, n => {
      const it = t.items[n - 21]; if (!it) return '';
      if (!ctx.rv) return `<select class="gap" data-q="${n}"><option value="">${n} ▾</option>${it.options.map((o, j) => `<option value="${j}"${ctx.ans[n] === String(j) ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
      const ok = ctx.ans[n] === String(it.answer), mine = ctx.ans[n] != null && ctx.ans[n] !== '' ? it.options[+ctx.ans[n]] : '—';
      return `<span class="gapr ${ok ? 'good' : 'bad'}"><sup>${n}</sup>${ok ? '' : `<s>${esc(mine)}</s> `}<b>${esc(it.options[it.answer])}</b></span>`;
    });
    const list = ctx.rv ? `<div class="card"><h4>Разбор</h4>${t.items.map((it, i) => `<div class="exrow${qstate(i + 21)}"><span class="qn sm">${i + 21}</span><div><b>${esc(it.options[it.answer])}</b> <span class="muted">(${it.options.map(esc).join(' / ')})</span><br><span data-t>${esc(it.explain || '')}</span></div></div>`).join('')}</div>` : '';
    return `<div class="card letter prose">${body}</div>${list}`;
  },
  s2(ex) {
    const t = ex.sprachbausteine.teil2;
    const ref = `<div class="card refcard"><h4>Wörter a–o</h4><ul class="wordbox">${t.words.map((w, i) => `<li data-w="${LET[i]}"><b>${LET[i]}</b> ${esc(w)}</li>`).join('')}</ul></div>`;
    const body = gapText(t.text, n => {
      const key = t.answers[n - 31]; if (!key) return '';
      if (!ctx.rv) return `<select class="gap" data-q="${n}"><option value="">${n} ▾</option>${t.words.map((w, j) => `<option value="${LET[j]}"${ctx.ans[n] === LET[j] ? ' selected' : ''}>${LET[j]}) ${esc(w)}</option>`).join('')}</select>`;
      const ok = ctx.ans[n] === key, mine = ctx.ans[n] ? t.words[LET.indexOf(ctx.ans[n])] : '—';
      return `<span class="gapr ${ok ? 'good' : 'bad'}"><sup>${n}</sup>${ok ? '' : `<s>${esc(mine)}</s> `}<b>${esc(t.words[LET.indexOf(key)])}</b></span>`;
    });
    const list = ctx.rv ? `<div class="card"><h4>Разбор</h4>${t.answers.map((a, i) => `<div class="exrow${qstate(i + 31)}"><span class="qn sm">${i + 31}</span><div><b>${a}) ${esc(t.words[LET.indexOf(a)])}</b><br><span data-t>${esc((t.explains || [])[i] || '')}</span></div></div>`).join('')}</div>` : '';
    return split(ref, `<div class="card letter prose"><h3>${esc(t.title)}</h3>${body}</div>${list}`, 'Wörter');
  },
  h1(ex) {
    const t = ex.hoeren.teil1, segs = t.script;
    return `<div class="card sticky-audio"><p class="mb8">${esc(t.intro)}</p>${player('h1', segs, 1)}${transcript(segs)}</div>` + t.items.map((x, i) => { const n = i + 41; return `<div class="card q slim${qstate(n)}"><div class="qhead"><span class="qn">${n}</span><span class="qt">${esc(x.statement)}</span>${mark(n)}</div>${choice(n, RF[0], RF[1], 'chips rf')}${expl(n)}</div>`; }).join('');
  },
  h2(ex) {
    const t = ex.hoeren.teil2, segs = t.script;
    return `<div class="card sticky-audio"><p class="mb8">${esc(t.intro)}</p>${player('h2', segs, 1)}${transcript(segs)}</div>` + t.items.map((x, i) => { const n = i + 46; return `<div class="card q slim${qstate(n)}"><div class="qhead"><span class="qn">${n}</span><span class="qt">${esc(x.statement)}</span>${mark(n)}</div>${choice(n, RF[0], RF[1], 'chips rf')}${expl(n)}</div>`; }).join('');
  },
  h3(ex) {
    const t = ex.hoeren.teil3;
    return t.texts.map((x, i) => { const n = i + 56, segs = segsOf(x); return `<div class="card q${qstate(n)}"><div class="qhead"><span class="qn">${n}</span><span class="qt">${esc(x.statement)}</span>${mark(n)}</div>${player('h3-' + i, segs, 1, x.context)}${choice(n, RF[0], RF[1], 'chips rf')}${expl(n)}${transcript(segs)}</div>`; }).join('');
  }
};
function renderPart(ex, pid) { ctx.ex = ex; ctx.audio = {}; return `<div class="part part-${pid}">${R[pid](ex)}</div>`; }
function afterRender() { refreshPlayers(); markUsedWords(); }
function markUsedWords() {
  const box = $$('.wordbox li'); if (!box.length || !ctx) return;
  const used = new Set(); for (let n = 31; n <= 40; n++) if (ctx.ans[n]) used.add(ctx.ans[n]);
  box.forEach(li => li.classList.toggle('used', used.has(li.dataset.w)));
  $$('.sheet .wordbox li').forEach(li => li.classList.toggle('used', used.has(li.dataset.w)));
}

/* ===== Schreiben ===== */
const W_CRIT = [
  { id: 'I', name: 'Aufgabenbewältigung', ru: 'Содержание: 3 пункта из списка или 2 пункта и один свой аспект',
    lv: ['Раскрыты 3 пункта (или 2 и свой аспект)', 'Раскрыты 2 пункта (или 1 и свой аспект)', 'Раскрыт только 1 пункт', 'Не раскрыт ни один пункт'] },
  { id: 'II', name: 'Kommunikative Gestaltung', ru: 'Стиль и связность: Betreff, обращение, формальный тон, разнообразие слов и связок',
    lv: ['Уверенный B2: формальный стиль выдержан, слова и связки разнообразны, есть Betreff, обращение и прощание', 'В целом B2: стиль подходит, но слова и связки иногда повторяются', 'Скорее B1: простые фразы, связок мало', 'A2 или ниже: отдельные простые предложения'] },
  { id: 'III', name: 'Formale Richtigkeit', ru: 'Грамотность: грамматика, порядок слов, орфография, пунктуация',
    lv: ['Систематических ошибок нет, только случайные', 'Немного ошибок, понимание не страдает', 'Ошибок заметно много, но смысл в основном ясен', 'Много ошибок даже в простых конструкциях'] }
];
const LV = ['A', 'B', 'C', 'D'], LV_PTS = { A: 5, B: 3, C: 1, D: 0 };
function writeScore(rate) {
  if (!rate || W_CRIT.some(c => !rate[c.id])) return null;
  return W_CRIT.reduce((s, c) => s + LV_PTS[rate[c.id]], 0) * 3;
}
const wTask = (ex, i) => ex.schreiben.aufgaben[i];
const W_HOW = ['Behandeln Sie darin entweder', 'drei der folgenden Punkte', 'oder', 'zwei der folgenden Punkte und einen weiteren Aspekt Ihrer Wahl.'];
// pick == null — обе задачи с кнопками выбора (как на экзамене: сначала быстро выбрать A или B)
function writeTaskHTML(ex, pick) {
  const one = i => { const w = wTask(ex, i); return `<div class="card"><h3>Aufgabe ${'AB'[i]}: ${esc(w.kind)}</h3><p>${esc(w.source)}</p><div class="mail prose"><b>${esc(w.ad.title)}</b>${paras(w.ad.text)}</div><p class="mt12">${esc(w.situation)}</p><p>${W_HOW[0]}<br>a) <b>${W_HOW[1]}</b><br>${W_HOW[2]}<br>b) <b>${W_HOW[3]}</b></p><ul class="points">${w.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul><p class="de-instr">Überlegen Sie sich vor dem Schreiben eine passende Reihenfolge der Punkte, einen passenden Betreff, eine passende Anrede, Einleitung und einen passenden Schluss. Schreiben Sie mindestens 150 Wörter.</p>${pick == null ? `<button type="button" class="btn primary" data-act="wPick" data-i="${i}">Выбрать Aufgabe ${'AB'[i]}</button>` : '<button type="button" class="btn ghost sm" data-act="wUnpick">Выбрать другое задание</button>'}</div>`; };
  return pick == null ? `<div class="note">Прочитайте оба задания и быстро выберите одно — время уже идёт.</div><div class="grid two">${one(0)}${one(1)}</div>` : one(+pick);
}
function writeChecks(text) {
  const t = text || '', n = words(t), head = t.slice(0, 260), tail = t.slice(-220);
  return [
    [n >= 150, `Объём: ${n} слов`, n >= 150 ? 'достаточно' : 'нужно не меньше 150 слов'],
    [/Betreff|^[^\n]{8,80}\n\s*\n?\s*(Sehr geehrte|Guten Tag|Liebes)/i.test(head), 'Тема письма (Betreff)', 'например: Beschwerde über …'],
    [/(Sehr geehrte[rs]?|Guten Tag|Liebes)\s/i.test(head), 'Обращение (Anrede)', 'Sehr geehrte Damen und Herren,'],
    [/(Mit freundlichen Grüßen|Freundliche Grüße|Beste Grüße|Viele Grüße)/i.test(tail), 'Прощание и подпись', 'Mit freundlichen Grüßen'],
    [(t.match(/\b(da|obwohl|sodass|jedoch|außerdem|daher|deshalb|dennoch|trotzdem|falls|sofern|während|nachdem|zudem|allerdings|weil|dass|damit)\b/gi) || []).length >= 4, 'Не меньше четырёх связок', 'da, sodass, jedoch, daher, außerdem …'],
    [/(hätte|wäre|würde|könnte|möchte)/i.test(t), 'Вежливые формы (Konjunktiv II)', 'Könnten Sie mir bitte …, Ich wäre Ihnen dankbar, wenn …']
  ];
}
function ratingHTML(crits, rate, group) {
  return crits.map(c => `<div class="crit"><div class="crit-h"><b>${c.id ? c.id + '. ' : ''}${c.name}</b><span class="muted">${c.ru}</span></div><div class="lvls" data-rate="${group}" data-crit="${c.key || c.id}">${LV.map((l, i) => `<button type="button" class="lvl${rate[c.key || c.id] === l ? ' on' : ''}" data-v="${l}"><b>${l}</b><span>${c.lv[i]}</span></button>`).join('')}</div></div>`).join('');
}
function writeEvalHTML(ex, text, rate, pick) {
  const checks = writeChecks(text), sc = writeScore(rate), w = wTask(ex, pick || 0);
  return `<div class="card"><h3>Ваш текст</h3><div class="mytext prose">${text && text.trim() ? paras(text) : '<p class="muted">Текст не написан.</p>'}</div>
    <ul class="checks">${checks.map(c => `<li class="${c[0] ? 'ok' : 'no'}"><b>${c[0] ? '✓' : '!'}</b> ${c[1]} <span class="muted">— ${c[2]}</span></li>`).join('')}</ul>
    <button type="button" class="btn ghost sm" data-act="copyAI">📋 Скопировать запрос для проверки в ИИ-чате</button></div>
  <details class="card model" open><summary><b>Образец ответа (Musterlösung)</b></summary><div class="prose mail">${paras(w.model)}</div><p class="muted" data-t>${esc(w.covered)}</p></details>
  <div class="card"><h3>Оцените письмо по критериям telc</h3><p class="muted">Экзаменаторы ставят A–D по трём критериям (A = 5, B = 3, C = 1, D = 0 баллов), сумма умножается на 3. Сравните свой текст с образцом и оцените честно. Если текст совсем не по теме, на экзамене ставят D по всем трём критериям.</p>
    ${ratingHTML(W_CRIT, rate, 'w')}
    <div class="scoreline" id="wScore">${sc == null ? 'Отметьте все три критерия' : `Schreiben: <b>${sc} / 45</b>`}</div></div>`;
}
function aiPrompt(ex, text, pick) {
  const w = wTask(ex, pick || 0);
  return `Du bist telc-Prüfer für Deutsch B2. Bewerte meine E-Mail nach den telc-Kriterien I Aufgabenbewältigung, II Kommunikative Gestaltung, III Formale Richtigkeit (jeweils A, B, C oder D; 5/3/1/0 Punkte, Summe mal 3), nenne die Punktzahl von 45, korrigiere alle Fehler und erkläre sie kurz auf ${I18N.aiLang()}.\n\nAufgabe (${w.kind}): ${w.source}\n${w.ad.title}\n${w.ad.text}\n\n${w.situation}\nDrei dieser Punkte oder zwei und ein eigener Aspekt, mindestens 150 Wörter: ${w.points.join(' ')}\n\nMeine E-Mail:\n${text}`;
}

/* ===== Sprechen ===== */
const P_CRIT = [
  { key: 'a', name: 'Ausdrucksfähigkeit', ru: 'Словарный запас, умение выразить мысль', lv: ['Говорю свободно, слов хватает', 'Иногда не хватает слов, но выкручиваюсь', 'Часто ищу слова, много пауз', 'Не могу выразить мысль'] },
  { key: 'b', name: 'Aufgabenbewältigung', ru: 'Выполнение задачи: участие в разговоре, реакция на партнёра', lv: ['Задача полностью выполнена, активно веду разговор', 'Задача выполнена, но реагирую не всегда', 'Задача выполнена частично', 'Задача не выполнена'] },
  { key: 'c', name: 'Formale Richtigkeit', ru: 'Грамматика', lv: ['Ошибок мало', 'Ошибки есть, но понимание не страдает', 'Ошибки мешают пониманию', 'Почти непонятно'] },
  { key: 'd', name: 'Aussprache und Intonation', ru: 'Произношение и интонация', lv: ['Произношение чёткое', 'Заметный акцент, но всё понятно', 'Местами трудно понять', 'Понять очень трудно'] }
];
// Официальные баллы: каждая из трёх частей оценивается отдельно, максимум 25
const SP_TEILE = [['1', 'Teil 1', 1], ['2', 'Teil 2', 1], ['3', 'Teil 3', 1]];
const SP_PTS = { a: { A: 7, B: 5, C: 3, D: 0 }, d: { A: 4, B: 2, C: 1, D: 0 } };
const spPts = (key, l) => (SP_PTS[key] || SP_PTS.a)[l];
function speakScore(rate) {
  if (!rate || SP_TEILE.some(t => P_CRIT.some(c => !rate[c.key + t[0]]))) return null;
  return SP_TEILE.reduce((s, t) => s + P_CRIT.reduce((q, c) => q + spPts(c.key, rate[c.key + t[0]]), 0) * t[2], 0);
}
function speakRatingHTML(rate) {
  return P_CRIT.map(c => `<div class="crit"><div class="crit-h"><b>${c.name}</b><span class="muted">${c.ru}</span></div><ul class="lvkey">${LV.map((l, i) => `<li><b>${l}</b><span>${c.lv[i]}</span></li>`).join('')}</ul>${SP_TEILE.map(t => `<div class="lvrow"><span>${t[1]}</span><div class="lvls" data-rate="p" data-crit="${c.key + t[0]}">${LV.map(l => `<button type="button" class="lvl${rate[c.key + t[0]] === l ? ' on' : ''}" data-v="${l}" aria-label="${t[1]}: ${l}"><b>${l}</b><small>${spPts(c.key, l) * t[2]}</small></button>`).join('')}</div></div>`).join('')}</div>`).join('');
}
function sayBtn(id, segs, label) {
  ctx.audio[id] = { segs, max: Infinity };
  return `<div class="say"><div class="player mini" data-audio="${id}"><button type="button" class="btn play" data-act="play" data-id="${id}"></button></div><details><summary>${label}</summary><p>${segs.map(s => esc(s.t)).join(' ')}</p></details></div>`;
}
function recorderHTML(key) {
  return `<div class="recorder" data-rec="${key}"><button type="button" class="btn rec" data-act="rec" data-key="${key}">● Записать свой ответ</button><span class="rectime"></span><div class="recs"></div></div>`;
}
const SP_THEMEN = [
  ['Ein Buch, das Sie gelesen haben', 'Thema, Autor/in, Ihre Meinung usw.'], ['Ein Film, den Sie gesehen haben', 'Thema und Handlung, Schauspieler, Ihre Meinung usw.'],
  ['Eine Reise, die Sie unternommen haben', 'Ziel, Zeit, Land und Leute, Sehenswürdigkeiten usw.'], ['Eine Musikveranstaltung, die Sie besucht haben', 'Musikrichtung, Musiker, Ort, persönliche Vorlieben usw.'],
  ['Ein Sportereignis, das Sie besucht haben', 'Sportart, Ort, Personen, Ergebnis usw.'], ['Eine Person, die in Ihrem Leben wichtig war', 'wer, wann, warum wichtig usw.'],
  ['Eine wichtige Erfahrung, die Sie gemacht haben', 'was, wann, wo, mit wem, warum wichtig usw.']
];
const themenHTML = () => `<ul class="points">${SP_THEMEN.map(x => `<li>${x[0]} <span class="muted">(${x[1]})</span></li>`).join('')}</ul>`;
function speakHTML(ex) {
  const p = ex.sprechen, saveExam = ctx.exam, v = p.teil1.partnerTalk.v; ctx.exam = false; ctx.audio = {};
  const h = `<section class="card sp"><h3>Einander kennenlernen <span class="tag">≈ 1 Min · не оценивается</span></h3>
    <p class="de-instr">Stellen Sie sich Ihrer Partnerin / Ihrem Partner vor. Sie können zum Beispiel darüber sprechen, warum Sie Deutsch lernen, welche Interessen Sie haben oder wie Sie sich auf die Prüfung vorbereitet haben.</p>
    ${p.kennen.questions.map((q, i) => sayBtn('p0-' + i, [{ v, t: q }], `Вопрос ${i + 1} — показать текст`)).join('')}
    ${recorderHTML('t0')}</section>
  <section class="card sp"><h3>Teil 1 · Über Erfahrungen sprechen <span class="tag">≈ 5 Min · 25 баллов</span></h3>
    <p class="de-instr">Berichten Sie Ihrer Partnerin / Ihrem Partner über Ihre Erfahrungen zu einem der folgenden Themen. Sie haben dazu ca. 1½ Minuten Zeit. Beantworten Sie danach die Fragen Ihrer Partnerin / Ihres Partners.</p>
    <div class="handout"><span class="muted">Themen zur Auswahl</span>${themenHTML()}</div>
    <p class="hint"><b>Шаг 1.</b> Выберите тему и рассказывайте около полутора минут — свободно, не по бумаге.</p>
    ${recorderHTML('t1a')}
    <p class="hint"><b>Шаг 2.</b> Партнёр задаёт вопросы к вашему рассказу. Вопросы здесь подобраны к теме образца.</p>
    <p class="muted">Thema: <b>${SP_THEMEN[p.teil1.topicIndex][0]}</b></p>
    ${p.teil1.questions.map((q, i) => sayBtn('p1-' + i, [{ v, t: q }], `Вопрос ${i + 1} — показать текст`)).join('')}
    ${recorderHTML('t1b')}
    <p class="hint"><b>Шаг 3.</b> Теперь рассказывает партнёр. Слушайте, не перебивая, и задайте несколько вопросов.</p>
    ${sayBtn('p1-talk', [{ v, t: p.teil1.partnerTalk.text }], `Рассказ партнёра (${esc(p.teil1.partnerTalk.who)}) — показать`)}
    ${recorderHTML('t1c')}
    <details class="model"><summary>Какие вопросы можно было задать</summary><ul class="points">${p.teil1.followUps.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>
    <details class="model"><summary>Образец рассказа</summary><p class="muted">${SP_THEMEN[p.teil1.topicIndex][0]}</p><div class="prose">${paras(p.teil1.model)}</div></details></section>
  <section class="card sp"><h3>Teil 2 · Diskussion <span class="tag">≈ 5 Min · 25 баллов</span></h3>
    <p class="de-instr">Lesen Sie den Text. Diskutieren Sie mit Ihrer Partnerin / Ihrem Partner über den Inhalt, bringen Sie Ihre Erfahrungen ein und äußern Sie Ihre Meinung. Begründen Sie Ihre Argumente. Sprechen Sie über mögliche Lösungen.</p>
    <div class="handout"><b>${esc(p.teil2.title)}</b><p class="muted">${esc(p.teil2.subtitle)}</p><div class="prose">${paras(p.teil2.text)}</div></div>
    <p class="hint"><b>Шаг 1.</b> Кратко передайте содержание текста и назовите аргументы, которые вам интересны, — не дольше минуты.</p>
    ${recorderHTML('t2a')}
    <p class="hint"><b>Шаг 2.</b> Дискуссия: слушайте реплики партнёра по порядку, возражайте, приводите примеры, предложите решение.</p>
    ${p.teil2.partnerLines.map((l, i) => sayBtn('p2-' + i, [l], `Реплика партнёра ${i + 1} — показать текст`)).join('')}
    ${recorderHTML('t2b')}
    <details class="model"><summary>Образец диалога</summary><div class="prose">${paras(p.teil2.model)}</div></details></section>
  <section class="card sp"><h3>Teil 3 · Gemeinsam etwas planen <span class="tag">≈ 5 Min · 25 баллов</span></h3>
    <p class="de-instr">${esc(p.teil3.situation)}</p>
    <details class="model"><summary>Подсказки: о чём договориться (на экзамене их нет)</summary><ul class="points">${p.teil3.hints.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>
    <p class="hint">Планируйте вместе с партнёром: слушайте его реплики по порядку и отвечайте — соглашайтесь, возражайте, предлагайте своё. В конце подведите итог.</p>
    ${p.teil3.partnerLines.map((l, i) => sayBtn('p3-' + i, [l], `Реплика партнёра ${i + 1} — показать текст`)).join('')}
    ${recorderHTML('t3')}
    <details class="model"><summary>Образец диалога</summary><div class="prose">${paras(p.teil3.model)}</div></details></section>`;
  ctx.exam = saveExam;
  return h;
}
async function toggleRec(btn) {
  const wrap = btn.closest('.recorder');
  if (!Rec.supported) return toast('Запись не поддерживается этим браузером');
  if (Rec.mr) {
    if (Rec.btn !== btn) return toast('Сначала остановите текущую запись');
    clearInterval(Rec.timer); const r = await Rec.stop();
    btn.classList.remove('live'); btn.textContent = '● Записать ещё раз'; $('.rectime', wrap).textContent = '';
    if (r) $('.recs', wrap).insertAdjacentHTML('afterbegin', `<div class="recitem"><audio controls src="${r.url}"></audio><span class="muted">${fmtTime(r.sec)}</span></div>`);
    return;
  }
  try { TTS.stop(); refreshPlayers(); await Rec.start(); }
  catch (e) { return toast(location.protocol === 'file:' ? 'Микрофон работает только при открытии по ссылке (https)' : 'Нет доступа к микрофону — разрешите его в браузере'); }
  Rec.btn = btn; btn.classList.add('live'); btn.textContent = '■ Остановить запись';
  const t = $('.rectime', wrap); t.textContent = '0:00';
  Rec.timer = setInterval(() => { t.textContent = fmtTime((Date.now() - Rec.since) / 1000); }, 500);
}
