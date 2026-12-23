// =====================================================
// ЧАСТИ УРОКА: каждый урок = 3–6 коротких частей (как в Duolingo — кольцо вокруг кружка урока).
// Часть 1 и 2 — ЗНАКОМСТВО: каждое новое слово сначала карточкой («✨ Новое слово»), сразу за ней задание с ним
// (первая половина слов — в части 1, вторая — в части 2). Часть 3 — задания из файла урока.
// Части 4…N собираются здесь: больше «на слух», «собери фразу», блиц, иногда слова прошлых уроков.
// На дорожке — кольцо из отрезков вокруг кружка (1 отрезок = 1 часть), нажал — окошко «НАЧАТЬ».
// Сколько частей — по числу и сложности новых слов (длинные слова и выражения из нескольких слов — сложнее).
//
// Прогресс: store "parts" = { "<урок>": сколько частей пройдено }, урок пройден (done) после последней части.
// Золотой урок — все части без ошибок: store "partsGold" = { "<урок>": [номера идеальных частей] }.
// =====================================================
(function () {
  const cache = {};
  window.getLesson = function (id) {
    if (!cache[id]) cache[id] = fetch(`content/${COURSE_LANG}/lessons/${id}.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .catch(e => { delete cache[id]; throw e; });
    return cache[id];
  };

  // (ключ «phrasesSeen» должен совпадать с plain() в cards.js: без огласовок и знаков ?!.,״"׳')
  const strip = (s) => String(s || "").replace(/[֑-ׇ]/g, "").replace(/\{[mf]:([^}]*)\}/g, "$1").replace(/[?!.,״"׳']/g, "").trim();

  // Сколько частей в уроке: 3 базовые + за количество слов + за сложные слова + за много фраз
  window.partsCount = function (data) {
    const n = data.newCount || data.words.length;
    const hard = data.words.slice(0, n).filter(w => { const s = strip(w.he); return s.includes(" ") || s.length >= 6; }).length;
    const ph = (data.phrases || []).length;
    return Math.min(6, 3 + (n >= 6 ? 1 : 0) + (hard >= 2 ? 1 : 0) + (hard >= 4 || ph >= 3 ? 1 : 0));
  };

  // Порядок заданий частей 4…6 (чем дальше, тем больше «на слух» и «собери фразу»).
  // 01.12 (отзыв тестера «долго мусолит одно и то же»): 7 заданий вместо 9–10 — на те же 7 слов этого хватает,
  // а «живое» повторение идёт фразами из прошлых уроков (knownPhrases).
  const PLAN = [
    null,
    ["choose_hebrew", "listen", "match_pairs", "build_phrase", "choose_translation", "listen", "choose_hebrew"],
    ["listen", "build_phrase", "choose_hebrew", "match_pairs", "listen", "build_phrase", "blitz"],
    ["build_phrase", "listen", "choose_hebrew", "build_phrase", "match_pairs", "listen", "blitz"],
    ["listen", "build_phrase", "choose_hebrew", "listen", "build_phrase", "match_pairs", "blitz"],
    ["build_phrase", "listen", "choose_hebrew", "build_phrase", "listen", "match_pairs", "blitz"]
  ];
  const shuf = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function buildExercises(data, k) {
    const n = data.newCount || data.words.length;
    let fresh = Array.from({ length: n }, (_, i) => i);
    let old = Array.from({ length: data.words.length - n }, (_, i) => n + i);
    fresh = fresh.filter(i => !isKnown(data.words[i]));
    old = old.filter(i => !isKnown(data.words[i]));
    const oldRep = old.filter(i => isRepeat(data.words[i]));
    const rep = (list) => { const s = shuf(list); return s.filter(i => isRepeat(data.words[i])).concat(s.filter(i => !isRepeat(data.words[i]))); };
    // каждая часть начинает с других слов; с 3-й части иногда попадаются слова прошлых уроков
    let bag = [];
    const nextWord = (avoid) => {
      // 09.12: «Повторить» из прошлых уроков — ПЕРВЫМИ (в конце мешка до них не доходило: в части 3–5 слотов на слова);
      // мало новых незнакомых — добираем остальными словами-повторениями урока
      if (!bag.length) {
        let tail = [];
        if (fresh.length < 3) tail = shuf(old.filter(i => !oldRep.includes(i)));      // мало новых — все остальные слова-повторения урока
        else if (!oldRep.length) tail = shuf(old).slice(0, 2);                       // как раньше: пара слов-повторений урока
        bag = shuf(oldRep).slice(0, 3).concat(rep(fresh), tail);
      }
      let i = bag.findIndex(x => x !== avoid);
      if (i < 0) i = 0;
      return bag.splice(i, 1)[0];
    };
    const phrases = (data.phrases || []).length;
    let ph = k % Math.max(1, phrases), last = -1;
    return PLAN[Math.min(k, PLAN.length - 1)].map(t => {
      if (t === "build_phrase") {
        if (!phrases) t = "choose_hebrew";
        else { const e = { type: t, phrase: ph % phrases }; ph++; return e; }
      }
      if (t === "match_pairs" || t === "blitz") return { type: t };
      const w = nextWord(last); last = w;
      return w == null ? null : { type: t, word: w };
    }).filter(Boolean);
  }

  // ---------- прогресс ----------
  window.partsDoneOf = function (id, total) {
    if (doneLessons().includes(id)) return total;                 // урок уже пройден (в том числе до появления частей)
    return Math.min(total, (store.get("parts", {})[id] || 0));
  };
  function setPartsDone(id, v) { const m = store.get("parts", {}); m[id] = Math.max(m[id] || 0, v); store.set("parts", m); }
  function markPartGold(id, k, total) {
    const m = store.get("partsGold", {}), list = m[id] || [];
    if (!list.includes(k)) list.push(k);
    m[id] = list; store.set("partsGold", m);
    return list.length >= total;
  }

  // Знакомство с новыми словами: КАРТОЧКА слова → сразу простое задание с ним (ведём за руку)
  // 22.11: слова, которые игрок отметил «уже знаю» (wordmarks.js), в знакомстве пропускаем (при пустом списке остаются фразы)
  const isKnown = (w) => !!(window.WordMarks && w && WordMarks.known(w));
  const isRepeat = (w) => !!(window.WordMarks && w && WordMarks.repeat(w));
  function introExercises(data, from, to) {
    const out = [];
    const idx = Array.from({ length: to - from }, (_, j) => from + j);
    const unknown = idx.filter(i => !isKnown(data.words[i]));
    for (const i of unknown) {
      out.push({ type: "card", word: i });
      out.push({ type: (i - from) % 2 ? "listen" : "choose_translation", word: i });
    }
    if (to >= 3) out.push({ type: "match_pairs" });               // пары — из уже показанных слов
    return out;
  }

  // ---------- запуск части ----------
  // Часть 1 — первая половина новых слов (карточка + задание), часть 2 — вторая половина + «собери фразу»,
  // часть 3 — задания из файла урока, части 4…N — собираются (buildExercises), всё сложнее.
  window.startLessonPart = function (id, k) {
    // 09.12 (критик): сборка может идти дольше 4 с (медленная сеть) — замок держим до запуска (не дольше 12 с), а через 1,2 с говорим «Готовим урок»
    if (starting && Date.now() - starting < 12000) return;
    const my = starting = Date.now();
    setTimeout(() => { if (starting === my && typeof showToast === "function") showToast("Готовим урок… ⏳"); }, 1200);
    // 01.12: урок собирается до 1,5 с (фразы прошлых уроков) — если игрок за это время ушёл на другой экран, урок не открываем
    const onScreen = () => { const s = [...document.querySelectorAll("body > section")].find(x => !x.hidden); return s ? s.id : ""; };
    const from = onScreen();
    getLesson(id).then(raw => {
      const data = JSON.parse(JSON.stringify(raw));
      const total = partsCount(data);
      if (k == null) k = partsDoneOf(id, total) % total;
      k = Math.max(0, Math.min(total - 1, k));
      const n = data.newCount || data.words.length, half = Math.ceil(n / 2);
      if (k === 0) { data.exercises = introExercises(data, 0, half); data.newCount = half; }
      else if (k === 1) {
        data.exercises = introExercises(data, half, n);
        if ((data.phrases || []).length) data.exercises.push({ type: "build_phrase", phrase: 0 });
        data.newCount = n;
      }
      else if (k >= 3) data.exercises = buildExercises(data, k - 2);
      // 23.11 (отзыв тестера): в части 3 (задания из файла) тоже не гоняем слова «Запомнил»
      if (k === 2) {
        data.exercises = data.exercises.filter(e => e.word == null || !isKnown(data.words[e.word]));
      }
      // слова «🔁 Повторить» из прошлых уроков переезжают сюда: до 4 штук, по заданию на каждое (вперемешку)
      if (window.WordMarks && WordMarks.repeatFor) {
        const addRep = (wi, j) => {
          // в знакомстве (части 1–2) пара «карточка → задание» не рвётся: ставим перед «найди пары» в конце
          const mp = data.exercises.findIndex(e => e.type === "match_pairs");
          const at = k <= 1 ? (mp >= 0 ? mp : data.exercises.length) : Math.min(data.exercises.length, 1 + j * 3);
          data.exercises.splice(at, 0, { type: j % 2 ? "listen" : "choose_translation", word: wi });
        };
        // 09.12 (мама: «не запомнила в прошлом уроке — а повторять не даёшь»): слово «Повторить» могло быть в этом уроке
        // «старым» (после newCount) — repeatFor его пропускал, а задания с ним в части не было. Теперь даём задание и на него.
        const used = new Set(data.exercises.filter(e => e.word != null).map(e => e.word));
        // критик 09.12: _rep — ВСЕМ словам «Повторить» урока (иначе слово, которое уже есть в заданиях, не уходило из повтора само)
        // (только «старые» слова урока — после newCount; свои новые слова учитывает finishBox → hit())
        data.words.forEach((w, i) => { if (i >= n && isRepeat(w)) w._rep = true; });
        // не раздувать часть (владелец 01.12: «долго мусолит»): повторений в знакомстве ≤2, дальше ≤3
        const cap = k <= 1 ? 2 : 3;
        let j = 0;
        for (let i = n; i < data.words.length && j < 2; i++) {
          if (!isRepeat(data.words[i]) || used.has(i)) continue;
          addRep(i, j++); used.add(i);
        }
        WordMarks.repeatFor(data.words, cap - j).forEach(v => {
          data.words.push({ he: v.he, tr: v.tr, ru: v.ru, audio: v.audio, _rep: true, _from: v.from });
          addRep(data.words.length - 1, j++);
        });
      }
      data.part = k; data.partsTotal = total;
      // 23.11 (аудит новичка): перед первой «Собери фразу» с новой фразой — карточка «💬 Новая фраза» (один раз на фразу).
      // Вставляем ПОСЛЕ слов прошлых уроков — чтобы чужое слово не встало между карточкой фразы и её заданием.
      const run = () => {
        if (window.WordMarks) data.exercises = WordMarks.plan(data, data.exercises);
        const phSeen = store.get("phrasesSeen", []), phHere = new Set();
        for (let i = 0; i < data.exercises.length; i++) {
          const e = data.exercises[i];
          if (e.type !== "build_phrase" || phHere.has(e.phrase)) continue;
          const p = (data.phrases || [])[e.phrase];
          if (!p || phSeen.includes(strip(g(p.he)))) continue;
          phHere.add(e.phrase);
          data.exercises.splice(i, 0, { type: "phrase_card", phrase: e.phrase }); i++;
        }
        starting = 0;
        if (onScreen() !== from) return;                            // ушёл, пока собирали — не затягиваем в урок
        if (k === 0) showTip(id, () => startLesson(data)); else startLesson(data);
      };
      // сеть медленная — каждую добавку ждём не дольше 1,5 с
      // 09.12: 1,5 → 2,5 с — на мобильном интернете фразы прошлых уроков часто не успевали (и их было 0)
      const cut = (p) => Promise.race([p, new Promise(res => setTimeout(() => res([]), 2500))]).catch(() => []);
      const extras = [];
      // 23.11: с 4-й части — 2 слова из ПРОШЛЫХ пройденных уроков (чтобы старое не забывалось)
      // 09.12: 2 → 1 слово (место отдали фразам из выученных слов — часть не длиннее)
      if (k >= 3) extras.push(cut(oldLessonWords(id, 1, data.words)).then(list => {
        list.forEach((v, j) => {
          data.words.push({ he: v.he, tr: v.tr, ru: v.ru, audio: v.audio, _old: true, _from: v._from });
          data.exercises.splice(Math.min(data.exercises.length, 2 + j * 4), 0, { type: j % 2 ? "choose_hebrew" : "listen", word: data.words.length - 1 });
        });
      }));
      // 01.12 (владелец): слова «Запомнил» отдельно больше не спрашиваем, но они ЖИВУТ В ПРЕДЛОЖЕНИЯХ —
      // с 3-й части 1–2 «Собери фразу» из пройденных уроков, где есть запомненное слово
      // 03.12 (мама-тестер: «больше коротких предложений из выученных слов»): часть 1–2 — 1 фраза, часть 3 — 2, дальше — 3
      // До трёх дополнительных сборок при знакомстве, затем до четырёх.
      extras.push(cut(knownPhrases(id, k <= 1 ? 3 : 4, data.phrases, data.exercises)).then(list => {
        data.phrases = data.phrases || [];
        list.forEach((p, j) => {
          data.phrases.push({ he: p.he, tr: p.tr, ru: p.ru, audio: p.audio, _target: p._target, _extra: true, _old: !!p._from, _from: p._from });
          // в знакомстве (части 1–2) — перед «найди пары», чтобы не разорвать пару «карточка → задание»
          const mp = data.exercises.findIndex(e => e.type === "match_pairs");
          const at = k <= 1 ? (mp >= 0 ? mp : data.exercises.length) : Math.min(data.exercises.length, Math.round(data.exercises.length * (j + 1) / (list.length + 1)));
          data.exercises.splice(at, 0, { type: "build_phrase", phrase: data.phrases.length - 1 });
        });
      }));
      Promise.all(extras).then(run).catch(() => { starting = 0; });
    }).catch(() => { starting = 0; startLesson(id); });           // нет файла / нет сети — как раньше
  };
  let starting = 0;                                               // часть уже запускается (двойное нажатие не запустит урок дважды)

  // n случайных новых слов из других пройденных уроков главы (не «Запомнил», без повторов по переводу с текущими словами)
  function oldLessonWords(cur, n, curWords) {
    const ids = shuf(doneLessons().filter(x => /^a1-\d+-\d+$/.test(x) && x !== cur)).slice(0, n + 2);
    if (!ids.length) return Promise.resolve([]);
    return Promise.all(ids.map(x => getLesson(x).catch(() => null))).then(ls => {
      const out = [], seenRu = new Set((curWords || []).map(w => w.ru));      // не повторять слова этого урока
      for (const l of ls) {
        if (!l || out.length >= n) continue;
        const pool = shuf(l.words.slice(0, l.newCount || l.words.length)).filter(w => !isKnown(w) && !/\{[mf]:/.test(w.ru || "") && !seenRu.has(w.ru));
        if (pool.length) { out.push(Object.assign({}, pool[0], { _from: g(l.title || "") })); seenRu.add(pool[0].ru); }
      }
      return out;
    });
  }

  // Дополнительные фразы требуют явной отметки для каждого слова, кроме цели.
  function knownPhrases(cur, n, curPhrases = [], exercises = []) {
    if (!window.WordMarks) return Promise.resolve([]);
    const marks = WordMarks.snapshot();
    const clean = (he) => strip(g(he || "")).replace(/[?!.,״"׳']/g, "").replace(/\s+/g, " ").trim();
    const here = new Set(exercises.filter(e => e.type === "build_phrase" && curPhrases[e.phrase])
      .map(e => clean(curPhrases[e.phrase].he)));
    // 03.12 (мама-тестер: «в магазине — мебель, не в тему»): сначала уроки ЭТОГО уровня, потом прошлого, остальное — в конце
    const lv = (x) => +(String(x).split("-")[1] || 0), L = lv(cur);
    const near = (x) => lv(x) === L ? 0 : lv(x) === L - 1 ? 1 : 2;
    const completed = doneLessons().filter(x => /^a\d+-\d+-\d+$/.test(x) && x !== cur)
      .sort((a, b) => near(a) - near(b));
    // Reuse every already loaded lesson and request at most eight more.
    const ids = completed.filter((id, i) => i < 8 || cache[id]);
    const short = (p) => clean(p.he).split(" ").length <= 5;          // короткие предложения — запоминаются лучше
    return Promise.all(ids.map(x => getLesson(x).catch(() => null))).then(ls => {
      const out = [], candidates = curPhrases.filter(short);
      for (const l of ls) if (l) for (const p of l.phrases || []) {
        if (p.he && short(p)) candidates.push(Object.assign({}, p, { _from: g(l.title || "") }));
      }
      for (const w of marks.repeatList().reverse()) {
        if (out.length >= n) break;
        const generated = window.generatePractice ? window.generatePractice(w) : [];
        const p = WordMarks.sentences(w, candidates.concat(generated))
          .find(p => !here.has(clean(p.he)));
        if (p) { out.push(p); here.add(clean(p.he)); }
      }
      for (const p of WordMarks.rotate(candidates)) {
        if (out.length >= n) break;
        const id = clean(p.he);
        if (!here.has(id) && id.includes(" ") && id.split(" ").every(he => marks.known({ he }))) {
          out.push(p); here.add(id);
        }
      }
      return out;
    });
  }

  // 23.11: «Совет» перед первой частью урока (как в Duolingo) — коротко о грамматике для полного новичка.
  // Тексты — content/he/tips.json; каждый показывается один раз (store "tipsSeen"); нет файла / сети — урок начинается сразу.
  let TIPS = null, tipCall = 0;
  function showTip(id, go) {
    const seen = store.get("tipsSeen", []);
    const old = document.getElementById("tipSheet"); if (old) old.remove();
    if (seen.includes(id)) { go(); return; }
    const my = ++tipCall;                                          // пока грузится файл, нажали другой урок — старый вызов ничего не делает
    const load = TIPS ? Promise.resolve(TIPS) : fetch("content/he/tips.json").then(r => r.json()).then(j => (TIPS = j.tips || {}));
    load.then(tips => {
      if (my !== tipCall) return;
      const t = tips[id];
      if (!t) { go(); return; }
      const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
      const w = document.createElement("div");
      w.className = "tip-wrap"; w.id = "tipSheet";
      w.innerHTML = `<div class="tip-card"><div class="tip-badge">💡 Совет</div><h3>${esc(t.h)}</h3><p>${esc(t.p)}</p>
        <div class="tip-ex">${(t.ex || []).map((e, i) => `<button class="tip-row" type="button" data-i="${i}"><span class="tip-he" dir="rtl">${esc(g(e.he))}</span><span class="tip-tr tr">${esc(g(e.tr))}</span><span class="tip-ru">${esc(g(e.ru))}</span><span class="tip-spk">${window.SPK || "🔊"}</span></button>`).join("")}</div>
        <button class="btn blue tip-go" type="button">Понятно, начать</button></div>`;
      document.body.appendChild(w);
      requestAnimationFrame(() => w.classList.add("show"));
      w.querySelectorAll(".tip-row").forEach(b => b.onclick = () => speak(g(t.ex[+b.dataset.i].he)));
      w._done = () => { if (!w.isConnected) return; store.set("tipsSeen", seen.concat(id)); w.remove(); go(); };
      w.querySelector(".tip-go").onclick = () => w._done();
    }).catch(() => go());
  }


  // Вызывается из showFinish (app.js) вместо markDone/markPerfect для уроков с частями.
  // Возвращает { lessonDone, gold, next } — next = номер следующей части или -1.
  window.finishLessonPart = function (lessonData, perfect) {
    const id = lessonData.id, k = lessonData.part, total = lessonData.partsTotal;
    const before = partsDoneOf(id, total);
    if (k + 1 > before) setPartsDone(id, k + 1);
    // 04.12: сколько частей урока РЕАЛЬНО сыграно (сундук — за каждую; пропуск «Уже знаю» сундуков не даёт — сервер eco_parts_map)
    const pp = store.get("partsPlayed", {}) || {};
    if (!(pp[id] >= k + 1)) { pp[id] = k + 1; store.set("partsPlayed", pp); }
    const allGold = perfect ? markPartGold(id, k, total) : false;
    const nowDone = partsDoneOf(id, total) >= total;
    if (nowDone) markDone(id);
    if (allGold && nowDone) markPerfect(id);
    const next = nowDone ? -1 : partsDoneOf(id, total);
    return { lessonDone: nowDone, justDone: nowDone && before < total, gold: allGold && nowDone, next };
  };

  // ---------- дорожка: кольцо из отрезков вокруг кружка урока (как в Duolingo) ----------
  // Один отрезок = одна часть. Пройденные — зелёные (у золотого урока — золотые), остальные — серые.
  const R = 45, C = 2 * Math.PI * R;
  function ringSVG(total, dn, gold) {
    const gap = total > 1 ? 7 : 0, seg = C / total - gap;
    return `<svg class="p-ring" viewBox="0 0 100 100" aria-hidden="true">${Array.from({ length: total }, (_, i) =>
      `<circle cx="50" cy="50" r="${R}" class="p-ring-s${i < dn ? (gold ? " gold" : " on") : ""}" style="--i:${i}"
        stroke-dasharray="${seg.toFixed(2)} ${C.toFixed(2)}" transform="rotate(${(-90 + i * 360 / total + (gap / C) * 180).toFixed(2)} 50 50)"/>`).join("")}</svg>`;
  }
  window.partsDecorate = function (lvl, pathEl) {
    lvl.lessons.forEach(id => getLesson(id).then(data => {
      const total = partsCount(data), dn = partsDoneOf(id, total);
      const btn = pathEl.querySelector(`.p-node[data-lesson="${id}"]`);
      if (!btn || !btn.isConnected || btn.querySelector(".p-ring")) return;
      btn.dataset.parts = total; btn.dataset.pdone = dn; btn.dataset.title = g(data.title || "");
      btn.insertAdjacentHTML("beforeend", ringSVG(total, dn, perfectLessons().includes(id)));
    }).catch(() => {}));
  };

  // ---------- окошко под кружком: «Урок 2 · Доброе утро! · Часть 2 из 4 · НАЧАТЬ» ----------
  window.partsPopover = function (btn, k, run) {
    const track = btn.closest(".p-track");
    const old = track && track.querySelector(".p-pop");
    if (old) { const same = old._for === btn; old.remove(); if (same) return; }   // повторное нажатие — закрыть
    const id = btn.dataset.lesson;
    getLesson(id).then(data => {
      const total = partsCount(data), dn = partsDoneOf(id, total), done = doneLessons().includes(id);
      const gold = (store.get("partsGold", {})[id] || []);
      const next = done ? 0 : dn;
      const pop = document.createElement("div");
      pop.className = "p-pop" + (done ? " done" : "");
      pop._for = btn;
      pop.innerHTML = `
        <div class="p-pop-h">Урок ${k + 1} · ${esc(g(data.title || ""))}</div>
        <div class="p-pop-sub">${done ? "Пройден! Можно повторить любую часть" : dn ? `Часть ${dn + 1} из ${total}` : `${total} ${total < 5 ? "части" : "частей"} · начни с новых слов`}</div>
        <div class="p-pop-parts">${Array.from({ length: total }, (_, i) =>
          `<button class="p-pop-p${i < dn ? " on" : ""}${gold.includes(i) ? " gold" : ""}${i === next && !done ? " now" : ""}" data-k="${i}"${!done && i > dn ? " disabled" : ""}>${gold.includes(i) ? "★" : i + 1}</button>`).join("")}</div>
        <button class="p-pop-go" id="pPopGo">${done ? "ПОВТОРИТЬ" : dn ? "ПРОДОЛЖИТЬ" : "НАЧАТЬ"}</button>`;
      track.appendChild(pop);
      // ставим окошко под кружком, но не за краем экрана; стрелка смотрит на кружок
      const tr = track.getBoundingClientRect(), br = btn.getBoundingClientRect();
      const w = Math.min(300, tr.width - 8), cx = br.left + br.width / 2 - tr.left;
      const left = Math.max(4, Math.min(tr.width - w - 4, cx - w / 2));
      pop.style.width = w + "px"; pop.style.left = left + "px"; pop.style.top = (br.bottom - tr.top + 14) + "px";
      pop.style.setProperty("--ax", (cx - left) + "px");
      requestAnimationFrame(() => { pop.classList.add("show"); setTimeout(() => pop.scrollIntoView && pop.scrollIntoView({ block: "nearest", behavior: "smooth" }), 120); });
      if (typeof vibrate === "function") vibrate("light");
      pop.querySelector("#pPopGo").onclick = () => { pop.remove(); run(next); };
      pop.querySelectorAll(".p-pop-p:not([disabled])").forEach(b => b.onclick = () => { pop.remove(); run(+b.dataset.k); });
      // нажатие мимо окошка — закрыть
      setTimeout(() => document.addEventListener("pointerdown", function off(e) {
        if (!pop.isConnected) return document.removeEventListener("pointerdown", off, true);
        if (!pop.contains(e.target) && e.target !== btn && !btn.contains(e.target)) { pop.remove(); document.removeEventListener("pointerdown", off, true); }
      }, true), 0);
    }).catch(() => run());
  };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  // ---------- ЭКЗАМЕН ГЛАВЫ (21.11): 40 заданий (~15 минут) по словам и фразам всей главы, можно поймать огонь 15х ----------
  // id урока "exam-<глава>" (в done после сдачи). Слова — по 3 с каждого уровня, фразы — по одной.
  window.startExam = function (ch) {
    const ids = [].concat(...ch.levels.map(l => l.lessons || []));
    Promise.all(ids.map(id => getLesson(id).catch(() => null))).then(all => {
      const byLvl = ch.levels.map(l => all.filter((d, i) => d && (l.lessons || []).includes(ids[i])));
      const words = [], phrases = [], seen = new Set();
      byLvl.forEach(list => {
        const pool = shuf([].concat(...list.map(d => d.words.slice(0, d.newCount || d.words.length))));
        pool.filter(w => !seen.has(w.he) && seen.add(w.he)).slice(0, 3).forEach(w => words.push(w));
        const ph = shuf([].concat(...list.map(d => d.phrases || [])));
        if (ph[0]) phrases.push(ph[0]);
      });
      const W = shuf(words).slice(0, 28), P = shuf(phrases).slice(0, 9);
      if (W.length < 4) { showToast("Не получилось собрать экзамен — проверь интернет 😕"); return; }
      const T = ["choose_translation", "listen", "choose_hebrew", "build_phrase", "choose_translation", "listen", "match_pairs", "choose_hebrew",
        "build_phrase", "listen", "choose_translation", "choose_hebrew", "build_phrase", "blitz", "listen", "choose_hebrew",
        "choose_translation", "build_phrase", "match_pairs", "listen",
        "choose_hebrew", "build_phrase", "listen", "choose_translation", "match_pairs", "choose_hebrew", "build_phrase", "listen",
        "choose_translation", "choose_hebrew", "blitz", "build_phrase", "listen", "choose_translation", "match_pairs", "choose_hebrew",
        "build_phrase", "listen", "choose_translation", "build_phrase"];
      let wi = 0, pi = 0;
      const ex = T.map(t => t === "build_phrase" ? (P.length ? { type: t, phrase: (pi++) % P.length } : { type: "choose_hebrew", word: (wi++) % W.length })
        : t === "match_pairs" || t === "blitz" ? { type: t } : { type: t, word: (wi++) % W.length });
      startLesson({ id: "exam-" + ch.id, level: ch.id, title: ch.exam.title, words: W, newCount: W.length, phrases: P, exercises: ex, exam: true });
    }).catch(() => showToast("Не получилось собрать экзамен 😕"));
  };

  // Пройденный урок: выбрать, какую часть повторить
  window.partsPicker = function (id) {
    getLesson(id).then(data => {
      const total = partsCount(data), gold = (store.get("partsGold", {})[id] || []);
      const old = document.getElementById("ptSheet"); if (old) old.remove();
      const s = document.createElement("div");
      s.id = "ptSheet";
      s.innerHTML = `<div class="pt-card"><div class="pt-h">${g(data.title)}</div><div class="pt-sub">Какую часть повторить?</div>
        <div class="pt-grid">${Array.from({ length: total }, (_, i) => `<button class="pt-b${gold.includes(i) ? " gold" : ""}" data-k="${i}" style="--i:${i}"><b>${gold.includes(i) ? "★" : i + 1}</b><span>Часть ${i + 1}</span></button>`).join("")}</div>
        <button class="btn ghost" id="ptClose">Закрыть</button></div>`;
      document.body.appendChild(s);
      requestAnimationFrame(() => s.classList.add("show"));
      const close = () => { s.classList.remove("show"); setTimeout(() => s.remove(), 250); };
      s.onclick = (e) => { if (e.target === s) close(); };
      s.querySelector("#ptClose").onclick = close;
      s.querySelectorAll(".pt-b").forEach(b => b.onclick = () => { close(); startLessonPart(id, +b.dataset.k); });
    }).catch(() => startLesson(id));
  };
})();
