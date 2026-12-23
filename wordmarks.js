// =====================================================
// «ЗАПОМНИЛ / ПОВТОРИТЬ» (22.11, просьба владельца)
// 1) Карточка «✨ Новое слово»: кнопка «Уже знаю — пропустить» → слово помечено «знаю», задание с ним в этой части пропускается.
// 2) Конец урока: «Какие слова ты запомнил?» — у каждого слова ✓ Запомнил / 🔁 Повторить (слово с ошибкой — сразу 🔁).
// 3) «Знаю» — эти слова больше не гоняем в собранных частях (4…N) и в повторении; «Повторить» — ставим первыми,
//    а на дорожке появляется «🔁 Повтори слова (N)» — отдельное короткое занятие из этих слов (сердечки не тратит).
// store "wordMarks" = { "<иврит без огласовок>": "k" | {m:"r", he, tr, ru, audio} } — синхронизируется сам (sync.js).
// =====================================================
(function () {
  const KEY = "wordMarks";
  // 09.12: ключ без ' ״ ׳ " — как strip() в parts.js (иначе «Запомнил» у צ'יפס не находился во фразах); старый ключ читаем тоже
  const base = (he) => String(typeof g === "function" ? g(he || "") : he || "").replace(/[֑-ׇ]/g, "");
  const norm = (he) => base(he).replace(/[?!.,״"׳']/g, "").trim();
  const normOld = (he) => base(he).replace(/[?!.,]/g, "").trim();
  const all = () => store.get(KEY, {});
  const raw = (s, he) => {
    const k = norm(he);
    if (k in s) return s[k];
    const old = normOld(he);
    if (old in s) return s[old];
    if (/[״"׳']/.test(old)) return undefined;
    const alias = Object.keys(s).find(x => /[״"׳']/.test(x) && norm(x) === k);
    return alias ? s[alias] : undefined;
  };
  function readMark(s, w) { const v = raw(s, w.he); return v === "k" ? "k" : v && v.m === "r" ? "r" : ""; }
  function get(w) { return readMark(all(), w); }
  function set(w, m) {
    const s = all(), k = norm(w.he);
    if (!k) return;
    for (const key of Object.keys(s)) if (key !== k && norm(key) === k) delete s[key];                                   // старый ключ (с апострофом) — переезжает на новый
    if (m === "k") s[k] = "k";
    else if (m === "r") {
      // from — из какого урока слово (03.12: в других уроках подписываем «🔁 Повторяем: из урока …»)
      // (слово из прошлого урока, _rep/_old, НЕ получает название текущего урока — тестер 09.12)
      const old = s[k] && s[k].from, cur = typeof lesson !== "undefined" && lesson && !lesson.review && !lesson.practice && !w._rep && !w._old ? lesson.title : "";
      s[k] = { m: "r", he: w.he, tr: w.tr, ru: w.ru, audio: w.audio || undefined, from: w._from || old || cur || undefined };
    }
    else delete s[k];
    store.set(KEY, s);
  }
  const known = (w) => get(w) === "k";
  const repeat = (w) => get(w) === "r";
  const repeats = (s) => Object.values(s).filter(v => v && v.m === "r" && v.he && readMark(s, v) === "r");
  function repeatList() { return repeats(all()); }
  // Снимок на одну сборку повторения. Следующий запуск заново читает отметки игрока.
  function snapshot() {
    const s = all();
    return { norm, get: w => readMark(s, w), known: w => readMark(s, w) === "k", repeatList: () => repeats(s) };
  }
  // 09.12 (мама-тестер): подмешанное «Повторить» уходит из повтора после ДВУХ верных ответов (в разных частях/уроках), а не одного лёгкого
  function hit(w) {
    const s = all(), k = norm(w.he), v = raw(s, w.he);
    if (!v || v.m !== "r") return;
    if ((v.ok || 0) + 1 >= 2) { delete s[k]; delete s[normOld(w.he)]; }
    else { delete s[normOld(w.he)]; s[k] = Object.assign({}, v, { ok: (v.ok || 0) + 1 }); }
    store.set(KEY, s);
  }

  // One policy for lessons, restored queues, retries, practice and reviews.
  // Only whole tokens. Prefixes and function words need their own explicit mark.
  const recentKey = "hirbis.sentenceHistory.v1";
  let recent = {};
  try { recent = JSON.parse(localStorage.getItem(recentKey) || "{}") || {}; } catch (_) {}
  function record(p) {
    if (!p || !p._extra && !p._target) return;
    const id = norm(p.he), key = p._target || "_known";
    recent[key] = (recent[key] || []).filter(x => x !== id).concat(id);
    try { localStorage.setItem(recentKey, JSON.stringify(recent)); } catch (_) {}
  }
  function rotate(examples, key = "_known") {
    const history = recent[key] || [];
    return examples.slice().sort((a,b) => history.indexOf(norm(a.he)) - history.indexOf(norm(b.he)));
  }
  function sentences(target, examples) {
    const key = norm(target.he), marks = snapshot(), out = [], seen = new Set();
    if (!key || marks.known(target)) return out;
    for (const p of examples) {
      if (!p || !p.he || !p.ru) continue;
      const id = norm(p.he).replace(/\s+/g, " ");
      if (seen.has(id) || id === key || !(" " + id + " ").includes(" " + key + " ")) continue;
      const rest = (" " + id + " ").replace(" " + key + " ", " ").trim();
      if (!rest || !rest.split(/\s+/).every(he => marks.known({ he }))) continue;
      seen.add(id); out.push(Object.assign({}, p, { _target: key }));
    }
    return rotate(out, key);
  }
  function validPhrase(p) {
    if (!p || !p.he) return false;
    const he = norm(p.he);
    if (!he.includes(" ") && known(p)) return false;
    if (p._target) return sentences({ he: p._target }, [p]).length > 0;
    if (p._extra) return he.split(/\s+/).every(he => known({ he }));
    return true;
  }
  function pool(l, pairs) {
    const marks = snapshot(), he = new Set(), ru = new Set();
    const words = pairs && (l.part === 0 || l.part === 1) ? l.words.slice(0, l.newCount) : l.words;
    return words.filter(w => {
      const key = norm(w.he);
      if (marks.known(w) || he.has(key) || ru.has(w.ru)) return false;
      he.add(key); ru.add(w.ru); return true;
    });
  }
  function plan(l, exercises, fill = true) {
    const marks = snapshot(), words = pool(l, false), cards = new Set();
    const out = [];
    for (const e of exercises) {
      if (e.phrase != null) {
        if (l.phrases && validPhrase(l.phrases[e.phrase])) out.push(e);
      } else if (e.word != null) {
        const w = l.words[e.word];
        if (!w || marks.known(w)) continue;
        if (words.length < 2 || !words.includes(w)) {
          if (!cards.has(e.word)) out.push({ type: "card", word: e.word });
          cards.add(e.word);
        } else out.push(e);
      } else if (e.type === "match_pairs" ? pool(l,true).length >= 2 :
                 e.type === "blitz" ? words.length >= 4 : true) out.push(e);
    }
    if (fill && !out.some(e => e.type !== "phrase_card")) {
      (l.phrases || []).forEach((p, phrase) => { if (out.length < 3 && validPhrase(p)) out.push({ type: "build_phrase", phrase }); });
    }
    return out;
  }

  function restoreWord() {
    const marks = all();
    const keys = Object.keys(marks).filter(he => marks[he] === "k");
    const dialog = document.createElement("dialog");
    dialog.style.cssText = "background:var(--bg);color:var(--text);border:0;border-radius:18px;width:min(90vw,400px);max-height:75vh";
    const close = document.createElement("button");
    close.className = "btn ghost"; close.textContent = "Закрыть";
    close.onclick = () => dialog.close();
    dialog.appendChild(close);
    const title = document.createElement("h3");
    title.textContent = "Какое слово вернуть в уроки?";
    dialog.appendChild(title);
    keys.forEach(he => {
      const b = document.createElement("button");
      b.className = "btn ghost"; b.textContent = he; b.dir = "rtl";
      b.onclick = () => {
        set({ he }, ""); dialog.close();
        showToast("Слово вернётся в задания");
        showPath();
      };
      dialog.appendChild(b);
    });
    dialog.onclose = () => dialog.remove();
    document.body.appendChild(dialog); dialog.showModal();
  }

  // ---------- 1) карточка нового слова: «Уже знаю» ----------
  function wrapCard() {
    const orig = window.showWordCard;
    if (!orig || orig._wm) return;
    window.showWordCard = function (ex) {
      orig(ex);
      const w = lesson && lesson.words[ex.word], box = document.getElementById("cd-btns");
      if (!w || !box) return;
      const again = document.createElement("button");
      again.className = "btn ghost wm-skip"; again.id = "cd-repeat";
      again.textContent = "Ещё не запомнил" + g("{m:}{f:а}");
      again.onclick = function () {
        if (this.disabled) return;
        box.querySelectorAll("button").forEach(x => x.disabled = true);
        set(w, "r"); lesson._keepRepeat = lesson._keepRepeat || {};
        lesson._keepRepeat[norm(w.he)] = true;
        if (window.cardMicStop) cardMicStop();
        goNext();
      };
      box.appendChild(again);
      const b = document.createElement("button");
      b.className = "btn ghost wm-skip"; b.id = "cd-skip";
      b.textContent = "Уже знаю — пропустить";
      box.appendChild(b); box.classList.add("has-skip");   // кнопки столбиком (без :has — для старых телефонов)
      b.onclick = function () {
        if (this.disabled) return;
        box.querySelectorAll("button").forEach(x => x.disabled = true);   // и «Запомнил, дальше» тоже — иначе двойной goNext
        set(w, "k");
        if (typeof showToast === "function") showToast("Слово останется в предложениях ✓");
        if (window.cardMicStop) cardMicStop();                          // 🎤 на карточке мог ещё слушать
        playSound("pop"); vibrate("light"); goNext();
      };
    };
    window.showWordCard._wm = true;
  }

  // ---------- 2) конец урока ----------
  // какие слова были в этом занятии (без фраз): из заданий урока + все новые слова частей «знакомство»
  function lessonWords(l) {
    const idx = new Set();
    (l.exercises || []).forEach(e => { if (e.word != null && e.type !== "build_phrase") idx.add(e.word); });
    Object.keys(l._missed || {}).forEach(i => { if (l.words && l.words[+i]) idx.add(+i); });   // ошибки в «парах» и блице (09.12)
    const seen = new Set();
    return [...idx].sort((a, b) => a - b).map(i => ({ i, w: l.words[i] }))
      .filter(x => x.w && !known(x.w) && !seen.has(norm(x.w.he)) && seen.add(norm(x.w.he)));
  }
  function finishBox(l, el) {
    if (!el || !l || String(l.id).startsWith("exam-")) return;
    const list = lessonWords(l);
    if (!list.length) return;
    const missed = l._missed || {};
    // слово с ошибкой — сразу «повторить» (игрок может передумать);
    // в «🔁 Повтори слова» слово без ошибки уходит из списка повторения (отметить снова можно кнопками ниже)
    // автоотметки — ОДИН раз за занятие (иначе «Готово» в окне снова перетирало выбор игрока — отзыв тестерши)
    if (!l._wmAuto) { l._wmAuto = true;
      list.forEach(x => { if (l._keepRepeat && l._keepRepeat[norm(x.w.he)]) return;
        if (missed[x.i]) set(x.w, "r");
        else if (l.id === "repeat" && repeat(x.w)) set(x.w, "");          // «🔁 Повтори слова» без ошибки — сразу из повтора
        else if (repeat(x.w) && !l.practice && !String(l.id).startsWith("exam-")) hit(x.w); }); }   // «Повторить» уходит после 2 верных ответов (в любом уроке)
    // 03.12 (мама-тестер: «в конце выдаёт слова, которые не учили»): слова этого урока — сверху, подмешанные повторения — отдельно
    const isRep = (x) => x.w._rep || x.w._old;
    const own = list.filter(x => !isRep(x)), rep = list.filter(isRep);
    const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    const row = (x) => {
      const m = get(x.w);
      return `<div class="wm-row" data-i="${x.i}">
        <div class="wm-w"><b dir="rtl">${x.w.he}</b><span>${x.w.ru}</span>${x.w._from ? `<span class="wm-from">из урока «${esc(typeof g === "function" ? g(x.w._from) : x.w._from)}»</span>` : ""}</div>
        <button class="wm-b ok${m === "k" ? " on" : ""}" data-m="k">✓ Запомнил${typeof g === "function" ? g("{m:}{f:а}") : ""}</button>
        <button class="wm-b rep${m === "r" ? " on" : ""}" data-m="r">🔁 Повторить</button>
      </div>`;
    };
    el.innerHTML = `<div class="wm-h">Какие слова ты уже запомнил${typeof g === "function" ? g("{m:}{f:а}") : ""}?</div>
      <div class="wm-sub">«Запомнил${typeof g === "function" ? g("{m:}{f:а}") : ""}» — больше не будем их гонять. «Повторить» — вернутся в следующих уроках и в «🔁 Повтори слова».</div>
      <div class="wm-list">${own.map(row).join("")}</div>
      ${rep.length ? `<div class="wm-h2">🔁 Повторяли из прошлых уроков</div><div class="wm-list">${rep.map(row).join("")}</div>` : ""}
      <button class="wm-all" id="wmAll">✓ Запомнил${typeof g === "function" ? g("{m:}{f:а}") : ""} все</button>`;
    el.hidden = false;
    const paint = (r, m) => r.querySelectorAll(".wm-b").forEach(b => b.classList.toggle("on", b.dataset.m === m));
    el.querySelectorAll(".wm-row").forEach(r => {
      const x = list.find(y => y.i === +r.dataset.i);
      r.querySelector(".wm-w").onclick = () => speak(x.w.he, { audio: x.w.audio });
      r.querySelectorAll(".wm-b").forEach(b => b.onclick = () => {
        const m = get(x.w) === b.dataset.m ? "" : b.dataset.m;     // повторное нажатие — снять выбор
        set(x.w, m); paint(r, m); vibrate("light");
      });
    });
    el.querySelector("#wmAll").onclick = () => {
      list.forEach(x => set(x.w, "k"));
      el.querySelectorAll(".wm-row").forEach(r => paint(r, "k"));
      vibrate("success");
    };
  }

  // 23.11 (отзыв тестера: блок внизу итога незаметен) — то же самое отдельным окном поверх итога; «Готово» закрывает.
  // Возвращает Promise — app.js показывает экран серии только после него.
  function askSheet(l) {
    return new Promise(res => {
      if (!l || String(l.id).startsWith("exam-") || !lessonWords(l).length) return res();
      if (typeof lessonView !== "undefined" && lessonView.hidden) return res();   // уже ушли из урока («Назад» во время праздника)
      if (typeof lesson !== "undefined" && lesson !== l) return res();          // уже идёт ДРУГОЙ урок — окно прошлой части не показываем (тестер 02.12)
      const inline0 = document.getElementById("wmBox"); if (inline0) inline0.hidden = true;   // вопрос — один раз, в окне (не дублировать в итоге)
      const w = document.createElement("div");
      w.className = "wm-sheet";
      w.innerHTML = `<div class="wm-sheet-card"><div class="wm" id="wmSheetBox"></div><button class="btn blue" id="wmSheetOk">Готово</button></div>`;
      w._done = res;                                                   // «Назад» Telegram закрывает окно и отпускает экран серии (app.js)
      document.body.appendChild(w);
      finishBox(l, w.querySelector("#wmSheetBox"));
      requestAnimationFrame(() => w.classList.add("show"));
      w.querySelector("#wmSheetOk").onclick = () => {
        w.classList.remove("show"); setTimeout(() => w.remove(), 250);
        res();
      };
    });
  }
  // слова «🔁 Повторить» из ДРУГИХ уроков — их parts.js подмешивает в следующие уроки (не больше n)
  // 09.12: 2 самых свежих + остальные вперемешку (раньше — всегда одни и те же 3 последних, старые не доходили)
  function repeatFor(words, n) {
    n = n || 3;
    const have = new Set((words || []).map(w => norm(w.he)));
    const list = repeatList().filter(v => !have.has(norm(v.he)));
    const fresh = list.slice(-2), rest = list.slice(0, -2);
    for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; }
    return fresh.reverse().concat(rest).slice(0, n);
  }

  // ---------- 3) занятие «🔁 Повтори слова» ----------
  function startRepeat() {
    const ws = repeatList().slice(-12);
    if (!ws.length) { showToast("Слов для повторения пока нет 👍"); return; }
    // для неверных вариантов нужны ещё слова — берём из последнего пройденного урока (и из первого урока — про запас)
    const last = doneLessons().filter(id => /^a1-\d+-\d+$/.test(id)).pop() || "a1-1-1";
    const get1 = (id) => getLesson(id).catch(() => ({ words: [] }));
    Promise.all([get1(last), get1("a1-1-1")]).then(([d1, d2]) => {
      const have = new Set(ws.map(w => norm(w.he)));
      const pool = (d1.words || []).concat(d2.words || []).map(w => Object.assign({}, w, { he: g(w.he), tr: g(w.tr), ru: g(w.ru) }));
      const pad = pool.filter(w => !known(w) && !have.has(norm(w.he)) && have.add(norm(w.he))).slice(0, Math.max(0, 6 - ws.length) + 3);
      const words = ws.concat(pad);

      if (window.track) track("repeat_start");
      const T = ["choose_translation", "listen", "choose_hebrew"];
      const ex = [];
      ws.forEach((_, i) => ex.push({ type: T[i % 3], word: i }));
      if (ws.length >= 2) ex.push({ type: "match_pairs" });
      ws.forEach((_, i) => ex.push({ type: T[(i + 1) % 3], word: i }));
      startLesson({ id: "repeat", level: "A1", title: "🔁 Повтори слова", words, newCount: ws.length, phrases: [], exercises: ex, review: true });
    });
  }
  // кнопка на дорожке (path.js зовёт после отрисовки)
  function pathHTML() {
    const n = repeatList().length;
    return n ? `<button class="p-soon p-repeat" id="p-repeat"><b>🔁 Повтори слова</b><span>${n}</span></button>` : "";
  }

  window.WordMarks = { get, set, known, repeat, repeatList, snapshot, finishBox, startRepeat, pathHTML, norm, askSheet, repeatFor, hit, pool, plan, restoreWord, sentences, record, rotate };
  wrapCard();
  window.addEventListener("DOMContentLoaded", wrapCard);
})();
