// =====================================================
// ПОВТОРЕНИЕ ПОСЛЕ КВЕСТА: если в квесте разговор шёл тяжело — 4 урока-выжимки по словам уровня и по твоим ошибкам
// Уроки собираются прямо в приложении из уроков уровня + слабых фраз квеста (store "weak_q-…")
// id урока: "rev-<уровень>-<номер>", например rev-a1-4-2
// =====================================================
(function () {
  const TITLES = ["Выжимка: слова (1/2)", "Выжимка: слова (2/2)", "Фразы для разговора", "Работа над ошибками"];
  const EX = [["choose_translation", 0], ["listen", 1], ["choose_hebrew", 2], ["build_phrase", 0], ["choose_translation", 3], ["blitz"], ["match_pairs"], ["listen", 4], ["build_phrase", 1], ["choose_hebrew", 5], ["build_phrase", 2], ["listen", 0]];
  const N = TITLES.length;
  function levelById(id) { const ch = course && course.chapters[0]; return ch ? ch.levels.find(l => l.id === id) : null; }
  async function levelData(lvl) {
    const one = (id) => (typeof getLesson === "function" ? getLesson(id) : fetch(`content/${COURSE_LANG}/lessons/${id}.json`).then(r => r.json())).catch(() => null);   // getLesson — с кэшем
    const all = await Promise.all(lvl.lessons.map(one));
    const words = [], phrases = [], seen = new Set();
    all.filter(Boolean).forEach(d => {
      d.words.slice(0, d.newCount || d.words.length).forEach(w => { if (!seen.has(w.he)) { seen.add(w.he); words.push(w); } });
      (d.phrases || []).forEach(p => phrases.push(p));
    });
    return { words, phrases };
  }
  const shuf = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // какие слова встречаются в трудных фразах — их ставим первыми
  function weakFirst(words, weak) {
    const strip = s => String(s).replace(/[֑-ׇ]/g, "").replace(/\{[mf]:([^}]*)\}/g, "$1");
    const txt = strip(weak.map(x => x.he).join(" "));
    const first = [], rest = [];
    for (const w of words) (txt.includes(strip(w.he).split(" ")[0]) ? first : rest).push(w);
    return first.concat(rest);
  }
  function byMark(words, marks) {
    if (!marks) return words;
    const repeat = [], fresh = [], known = [];
    for (const w of words) {
      const mark = marks.get(w);
      (mark === "r" ? repeat : mark === "k" ? known : fresh).push(w);
    }
    return repeat.concat(fresh, known);
  }
  window.buildReview = async function (levelId, k) {
    const lvl = levelById(levelId);
    if (!lvl) throw new Error("no level");
    const { words, phrases } = await levelData(lvl);
    const weak = store.get("weak_q-" + lvl.quest, []);
    // 22.11 (wordmarks.js): «повторить» — в самое начало, «уже знаю» — в конец
    const WM = window.WordMarks && window.WordMarks.snapshot();
    const ordered = byMark(weakFirst(words, weak), WM);
    let ws, ps;
    const kn = (w) => !!(WM && WM.known(w));                          // 09.12 (мама-тестер): «Запомнил» — только чтобы добрать до 6 слов
    const half = Math.ceil(ordered.length / 2);
    if (k === 0) { ws = ordered.slice(0, Math.min(10, half)); ps = phrases.slice(0, 3); }
    else if (k === 1) { ws = ordered.slice(half, half + 10); ps = phrases.slice(3, 6); }
    else if (k === 2) { const u = ordered.filter(w => !kn(w)); ws = shuf(u).concat(shuf(ordered.filter(kn))).slice(0, 10); ps = shuf(phrases).slice(0, 3); }
    else { ws = ordered.slice(0, 10); ps = (weak.length ? weak : phrases).slice(-3); }
    if (ws.length < 6) { const rest = shuf(words.filter(w => !ws.includes(w))); ws = ws.concat(rest.filter(w => !kn(w)), rest.filter(kn)).slice(0, 8); }
    if (!ps.length) ps = phrases.slice(0, 2);
    // работа над ошибками: трудные фразы квеста — в начало и в «собери фразу»
    const exs = EX.filter(([t, v]) => t !== "build_phrase" || v < ps.length).map(([t, v]) => {
      const e = { type: t };
      if (t === "build_phrase") e.phrase = v; else if (v !== undefined) e.word = Math.min(v, ws.length - 1);
      return e;
    });
    return { id: `rev-${levelId}-${k + 1}`, level: "A1", title: `🔁 ${TITLES[k]}`, words: ws, newCount: Math.min(ws.length, 8), exercises: exs, phrases: ps, review: true };
  };
  // ---------- ПОВТОРЕНИЕ ПОСЛЕ УРОВНЯ (02.12, решение владельца; замок — path.js gatePassed) ----------
  // Слова, которые игрок плохо запомнил (WordMarks «🔁 Повторить» — с ошибкой или отмеченные сам, из ВСЕХ пройденных уровней),
  // + слова этого уровня (сначала не «Запомнил»), чтобы набралось не меньше 8. Каждое слово — задание, потом «найди пары»,
  // слабые слова — ещё раз другим заданием. Сердечки не тратит (review). id "gate-<уровень>" → done → открыт следующий уровень.
  let gateBusy = false;
  window.startGate = async function (levelId) {
    const lvl = levelById(levelId);
    if (!lvl) return showToast("Не получилось собрать повторение 😕");
    if (gateBusy) return;                                             // двойное нажатие — не запускаем дважды
    gateBusy = true;
    const fromPath = !document.getElementById("path").hidden;
    let words;
    try { words = (await levelData(lvl)).words; } catch (e) { words = []; } finally { gateBusy = false; }
    if (fromPath && document.getElementById("path").hidden) return;    // пока грузилось, игрок ушёл с дорожки — урок не открываем
    const WM = window.WordMarks && window.WordMarks.snapshot(), G = (s) => (typeof g === "function" ? g(s) : s);
    const norm = WM ? WM.norm : (s) => s;
    const flat = (w) => Object.assign({}, w, { he: G(w.he), tr: G(w.tr), ru: G(w.ru) });
    const seen = new Set(), take = (w) => !seen.has(norm(w.he)) && seen.add(norm(w.he));
    const weak = (WM ? WM.repeatList().slice(-10).reverse() : []).map(w => Object.assign(flat(w), { _rep: true })).filter(take);
    const pool = shuf(words).map(flat);
    // 09.12 (мама-тестер): «Запомнил» добираем, только если иначе меньше 4 слов
    const unk = pool.filter(w => !(WM && WM.known(w))).filter(take).slice(0, Math.max(0, 8 - weak.length));
    const pad = weak.length + unk.length >= 4 ? unk : unk.concat(pool.filter(w => WM && WM.known(w)).filter(take).slice(0, 4 - weak.length - unk.length));
    const ws = weak.concat(pad);
    if (ws.length < 4) return showToast("Не получилось собрать повторение — проверь интернет 😕");
    const T = ["choose_translation", "listen", "choose_hebrew"];
    const ex = ws.map((_, i) => ({ type: T[i % 3], word: i }));
    ex.push({ type: "match_pairs" });
    weak.forEach((_, i) => ex.push({ type: T[(i + 1) % 3], word: i }));      // плохо запомненные — второй раз, другим заданием
    const n = course.chapters[0].levels.indexOf(lvl) + 1;
    if (window.track) track("repeat_start", "gate-" + levelId);
    startLesson({ id: "gate-" + levelId, level: "A1", title: `🔁 Повторение уровня ${n}`, words: ws, newCount: ws.length, phrases: [], exercises: ex, review: true });
  };

  window.reviewCount = N;
  window.reviewTitles = TITLES;
  // уровень помечен «нужно повторение» после трудного квеста
  window.reviewNeeded = (levelId) => store.get("review_" + levelId, false);
  window.reviewDoneN = (levelId) => Array.from({ length: N }, (_, k) => `rev-${levelId}-${k + 1}`).filter(id => doneLessons().includes(id)).length;
  window.startReview = function (levelId, k) {
    if (k == null) { k = 0; while (k < N - 1 && doneLessons().includes(`rev-${levelId}-${k + 1}`)) k++; }
    buildReview(levelId, k).then(d => startLesson(d)).catch(() => showToast("Не получилось собрать повторение 😕"));
  };
})();
