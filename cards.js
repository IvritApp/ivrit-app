// =====================================================
// КАРТОЧКИ СЛОВ — первый шаг каждого уровня.
// Все новые слова уровня (из его 7 уроков) делятся на 5–6 частей по 6–10 карточек.
// Карточка: спереди слово на иврите + картинка + звук, нажал — переворот: перевод и транскрипция.
// «✓ Запомнил» — карточка улетает вправо, «🔁 Ещё раз» — уходит в конец стопки.
// Урок 1 уровня открывается, когда пройдены все части (у тех, кто уже проходил уроки уровня, — не обязательно).
//
// Прогресс: часть = "cards-<уровень>-<номер>" в store "done"; весь уровень — store "cardsDone" (список уровней).
// =====================================================
(function () {
  const cache = {};                                   // уровень → { words, parts }

  function levelById(id) {
    const ch = course && course.chapters[0];
    return ch ? ch.levels.find(l => l.id === id) : null;
  }
  // все НОВЫЕ слова уровня по порядку уроков, без повторов
  async function levelWords(lvl) {
    if (cache[lvl.id]) return cache[lvl.id];
    const all = await Promise.all(lvl.lessons.map(id => fetch(`content/${COURSE_LANG}/lessons/${id}.json`).then(r => r.json()).catch(() => null)));
    const words = [], seen = new Set();
    all.filter(Boolean).forEach(d => d.words.slice(0, d.newCount || d.words.length).forEach(w => {
      if (!seen.has(w.he)) { seen.add(w.he); words.push(w); }
    }));
    // 5 частей, если слов немного, иначе 6; поровну, по порядку уроков
    const n = words.length <= 40 ? 5 : 6, parts = [];
    for (let k = 0; k < n; k++) parts.push(words.slice(Math.round(k * words.length / n), Math.round((k + 1) * words.length / n)));
    return (cache[lvl.id] = { words, parts: parts.filter(p => p.length) });
  }

  const partId = (lvlId, k) => `cards-${lvlId}-${k + 1}`;
  const partDone = (lvlId, k) => doneLessons().includes(partId(lvlId, k));
  const levelCardsDone = (lvlId) => store.get("cardsDone", []).includes(lvlId);

  // Нужно ли сначала пройти карточки (тогда уроки уровня закрыты)
  window.cardsNeeded = function (lvl) {
    if (!lvl || !lvl.lessons || testMode() || levelCardsDone(lvl.id)) return false;
    return !lvl.lessons.some(id => doneLessons().includes(id));   // уже проходил уроки уровня — не заставляем
  };

  // Блок на дорожке (над кружками уроков). Число частей подставляется, когда слова загрузятся.
  window.cardsBlockHTML = function (lvl, need) {
    const all = levelCardsDone(lvl.id);
    return `<button class="cd-path${need ? " need" : ""}${all ? " done" : ""}" id="cd-path">
      <span class="cd-path-ico">${all ? "✓" : "📇"}</span>
      <span class="cd-path-txt"><b>Карточки слов</b><small id="cd-path-sub">${need ? "Начни отсюда: новые слова уровня" : all ? "Все слова уровня просмотрены · можно повторить" : "Новые слова уровня"}</small>
      <span class="cd-dots" id="cd-dots"></span></span>
    </button>`;
  };
  window.cardsMount = function (lvl) {
    const btn = document.getElementById("cd-path");
    if (!btn) return;
    btn.onclick = () => startCards(lvl.id);
    levelWords(lvl).then(({ words, parts }) => {
      if (!btn.isConnected) return;
      const dn = parts.filter((_, k) => partDone(lvl.id, k)).length;
      const sub = document.getElementById("cd-path-sub");
      if (sub && !levelCardsDone(lvl.id)) sub.textContent = `${words.length} новых слов · ${dn ? `пройдено ${dn} из ${parts.length}` : `${parts.length} частей по 3 минуты`}`;
      const next = parts.findIndex((_, k) => !partDone(lvl.id, k));
      document.getElementById("cd-dots").innerHTML = parts.map((_, k) =>
        `<i class="${partDone(lvl.id, k) ? "on" : k === next ? "cur" : ""}" data-k="${k}"></i>`).join("");
      // можно открыть любую пройденную часть или следующую
      btn.querySelectorAll(".cd-dots i").forEach(i => i.onclick = (e) => {
        const k = +i.dataset.k;
        if (partDone(lvl.id, k) || k === next) { e.stopPropagation(); startCards(lvl.id, k); }
      });
    }).catch(() => {});
  };

  // ---------- Экран карточек ----------
  let S = null;                                       // состояние текущей части

  window.startCards = async function (lvlId, k) {
    const lvl = levelById(lvlId);
    if (!lvl) return;
    stopHomeBird(); hideFeedback();
    document.querySelectorAll("body > section").forEach(sec => sec.hidden = sec.id !== "lesson");
    if (tg && tg.BackButton) tg.BackButton.show();
    bar.style.width = "0%"; bar.classList.remove("hot", "max", "run");
    comboBox.innerHTML = ""; comboBox.className = "combo";
    if (window.showLoading) showLoading(screen, "Раскладываем карточки"); else screen.innerHTML = `<p class="task">Загрузка…</p>`;
    setIconHero(lvl.lessons[0]);
    let data;
    try { data = await levelWords(lvl); } catch (e) { screen.textContent = "Не удалось загрузить слова 😕"; return; }
    if (k == null) { k = data.parts.findIndex((_, i) => !partDone(lvlId, i)); if (k < 0) k = 0; }
    const words = data.parts[k].map(w => Object.assign({}, w, { he: g(w.he), tr: g(w.tr), ru: g(w.ru) }));
    if (window.WordMarks) {
      const marks = WordMarks.snapshot();
      for (let i = words.length - 1; i >= 0; i--) if (marks.known(words[i])) words.splice(i, 1);
    }
    S = { lvl, k, total: data.parts.length, words, queue: words.map((_, i) => i), learned: 0, again: {}, busy: false };
    if (!words.length) { finishPart(); return; }
    askTranslit(() => { renderShell(); nextCard(true); });
  };

  function renderShell() {
    screen.className = "";
    screen.innerHTML = `
      <div class="cd-wrap">
        <div class="cd-head">Карточки слов · часть ${S.k + 1} из ${S.total}</div>
        <div class="cd-sub" id="cd-sub">Послушай слово и нажми на карточку</div>
        <div class="cd-deck" id="cd-deck"><div class="cd-stack s2"></div><div class="cd-stack s1"></div></div>
        <div class="cd-count" id="cd-count"></div>
        <div class="cd-btns" id="cd-btns"></div>
      </div>`;
  }

  function progress() {
    bar.style.width = (S.learned / Math.max(1, S.words.length) * 100) + "%";
    const c = document.getElementById("cd-count");
    if (c) c.textContent = `Запомнено ${S.learned} из ${S.words.length}`;
    const deck = document.getElementById("cd-deck");
    if (deck) deck.dataset.left = Math.min(2, S.queue.length - 1);   // сколько карточек «в стопке» за текущей
  }

  function cardHTML(w) {
    const pic = typeof wordIcon === "function" ? wordIcon(w, 104) : "";
    return `<div class="cd-card enter" id="cd-card" role="button" tabindex="0" aria-label="Перевернуть карточку">
      <div class="cd-inner">
        <div class="cd-face cd-front">
          ${pic ? `<div class="cd-pic">${pic}</div>` : `<div class="cd-pic none">🐦</div>`}
          <div class="cd-he" dir="rtl">${w.he}</div>
          <button class="cd-say" id="cd-say" aria-label="Послушать">${SPK}</button>
          <div class="cd-tap">нажми, чтобы перевернуть</div>
        </div>
        <div class="cd-face cd-back">
          <div class="cd-ru">${w.ru}</div>
          <div class="cd-tr tr">${w.tr}</div>
          <div class="cd-he-sm" dir="rtl">${w.he}</div>
          <button class="cd-say" id="cd-say2" aria-label="Послушать">${SPK}</button>
        </div>
      </div>
    </div>`;
  }

  function nextCard(first) {
    while (S.queue.length && window.WordMarks && WordMarks.known(S.words[S.queue[0]])) S.queue.shift();
    progress();
    if (!S.queue.length) { finishPart(); return; }
    const w = S.words[S.queue[0]];
    const deck = document.getElementById("cd-deck");
    deck.insertAdjacentHTML("beforeend", cardHTML(w));
    const card = document.getElementById("cd-card");
    S.flipped = false; S.busy = false;
    requestAnimationFrame(() => requestAnimationFrame(() => card.classList.remove("enter")));
    const sayIt = (e) => { if (e) e.stopPropagation(); speak(w.he, { audio: w.audio }); };
    document.getElementById("cd-say").onclick = sayIt;
    document.getElementById("cd-say2").onclick = sayIt;
    setTimeout(() => sayIt(), first ? 450 : 250);
    card.onclick = () => flip(card);
    card.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(card); } };
    swipe(card);
    const sub = document.getElementById("cd-sub");
    if (sub) sub.textContent = S.again[S.queue[0]] ? "Это слово уже было, вспомнишь перевод?" : "Послушай слово и нажми на карточку";
    buttons(false);
  }

  function buttons(open) {
    const b = document.getElementById("cd-btns");
    if (!open) {
      b.innerHTML = `<button class="btn blue cd-flipbtn" id="cd-flip">Показать перевод</button>`;
      document.getElementById("cd-flip").onclick = () => flip(document.getElementById("cd-card"));
      return;
    }
    b.innerHTML = `<button class="cd-again" id="cd-again">🔁 Ещё раз</button><button class="cd-know" id="cd-know">✓ Запомнил${g("{m:}{f:а}")}</button>`;
    document.getElementById("cd-again").onclick = () => answer(false);
    document.getElementById("cd-know").onclick = () => answer(true);
  }

  function flip(card) {
    if (!card || S.busy) return;
    S.flipped = !S.flipped;
    card.classList.toggle("flipped", S.flipped);
    vibrate("light");
    if (S.flipped) { buttons(true); document.getElementById("cd-sub").textContent = g("Запомнил{m:}{f:а}? Если нет — вернётся в конце"); }
  }

  // Смахнуть перевёрнутую карточку: вправо — запомнил, влево — ещё раз
  function swipe(card) {
    let x0 = null, dx = 0;
    card.addEventListener("pointerdown", (e) => { if (!S.flipped || S.busy) return; x0 = e.clientX; dx = 0; card.classList.add("drag"); });
    card.addEventListener("pointermove", (e) => {
      if (x0 === null) return;
      dx = e.clientX - x0;
      card.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
      card.classList.toggle("hint-yes", dx > 50); card.classList.toggle("hint-no", dx < -50);
    });
    const end = () => {
      if (x0 === null) return;
      x0 = null; card.classList.remove("drag", "hint-yes", "hint-no");
      if (Math.abs(dx) > 90) { card._swiped = true; answer(dx > 0); }   // улетает оттуда, куда дотащили
      else card.style.transform = "";                                   // не дотащили — пружиной назад
    };
    card.addEventListener("pointerup", end); card.addEventListener("pointercancel", end);
    // после смахивания не считаем это нажатием (переворотом)
    card.addEventListener("click", (e) => { if (card._swiped) { e.stopImmediatePropagation(); } }, true);
  }

  function answer(know) {
    if (S.busy) return;
    S.busy = true;
    const card = document.getElementById("cd-card");
    const i = S.queue.shift();
    if (know) {
      if (window.WordMarks) WordMarks.set(S.words[i], "k");
      S.learned++;
      vibrate("success"); playSound("right");
      if (window.HAnim && HAnim.sparkle) HAnim.sparkle(card, { count: 7 });
      card.classList.add("out-yes");
    } else {
      S.again[i] = (S.again[i] || 0) + 1;
      S.queue.push(i);                                  // вернётся в конце части
      vibrate("light"); playSound("pop");
      card.classList.add("out-no");
    }
    document.getElementById("cd-btns").innerHTML = "";
    setTimeout(() => { card.remove(); nextCard(false); }, 380);
  }

  // ---------- Карточка «Новое слово» ВНУТРИ урока (шаг { type: "card", word: i }) ----------
  // Показываем слово: картинка, иврит, звук → нажал — перевод → «Запомнил, дальше». Отметка хранится между уроками.
  // 18.11: иврит и русский — РЯДОМ на одной карточке (так лучше запоминается), без переворота
  window.showWordCard = function (ex) {
    const w = lesson.words[ex.word];
    if (!w) { goNext(); return; }
    const pic = typeof wordIcon === "function" ? wordIcon(w, 96) : "";
    // 27.11 (отзыв тестерши): повтори слово ГОЛОСОМ — 🎤, распознавание he-IL (quest.js). Не обязательно: «дальше» можно и без этого
    const mic = typeof canSpeakNow === "function" && typeof listenHe === "function" && canSpeakNow();
    screen.innerHTML = `
      <div class="cd-wrap cd-inlesson">
        <div class="cd-newtag">✨ Новое слово</div>
        <div class="cd-pair" id="cd-pair">
          ${pic ? `<div class="cd-pair-pic">${pic}</div>` : ""}
          <div class="cd-pair-row">
            <div class="cd-pair-he"><span class="cd-pair-lang">иврит</span><b dir="rtl">${w.he}</b><span class="tr">${w.tr}</span></div>
            <div class="cd-pair-eq">=</div>
            <div class="cd-pair-ru"><span class="cd-pair-lang">русский</span><b>${w.ru}</b></div>
          </div>
          <button class="cd-say cd-pair-say" id="cd-say" aria-label="Послушать ещё раз">${SPK}</button>
        </div>
        ${mic ? `<button class="cd-mic" id="cd-mic" type="button"><span>🎤</span> Скажи вслух</button><div class="cd-mic-h" id="cd-mic-h">Послушай — и повтори сам${g("{m:}{f:а}")}</div>`
              : `<div class="cd-pair-tip">Послушай и повтори вслух 🗣️</div>`}
        <div class="cd-btns" id="cd-btns"><button class="btn blue" id="cd-go">Запомнил${g("{m:}{f:а}")}, дальше</button></div>
      </div>`;
    const sayIt = () => { const m = document.getElementById("cd-mic"); if (m && m.classList.contains("on")) return;   // идёт запись — не говорим в микрофон
      speak(w.he, { audio: w.audio }); const b = document.getElementById("cd-say"); if (b) { b.classList.remove("ping"); void b.offsetWidth; b.classList.add("ping"); } };
    if (mic) bindMic(w);
    document.getElementById("cd-say").onclick = sayIt;
    document.getElementById("cd-pair").onclick = (e) => { if (!e.target.closest("#cd-say")) sayIt(); };   // внутри кнопки — SVG, e.target может быть <path>
    setTimeout(sayIt, 350);
    // двойное нажатие не должно пропускать следующее задание
    document.getElementById("cd-go").onclick = function () {
      if (this.disabled) return;
      document.querySelectorAll("#cd-btns button").forEach(x => x.disabled = true);   // вместе с «Уже знаю» (wordmarks.js)
      if (window.WordMarks) WordMarks.set(w, "k");
      cardMicStop(); playSound("pop"); vibrate("light"); goNext();
    };
  };
  // ушли с карточки — микрофон выключить (иначе он пишет ещё несколько секунд на следующем задании)
  window.cardMicStop = function () { try { if (typeof qRec !== "undefined" && qRec) qRec.abort(); } catch (e) {} };

  // 🎤 на карточке слова: сказал похоже (≥ 0.6 или слово целиком внутри фразы) — «Отлично!», иначе — «Я услышал… ещё раз»
  function bindMic(w) {
    const btn = document.getElementById("cd-mic"), h = document.getElementById("cd-mic-h");
    if (!btn) return;
    const say = (t, cls) => { if (h) { h.textContent = t; h.className = "cd-mic-h" + (cls ? " " + cls : ""); } };
    btn.onclick = () => {
      if (btn.classList.contains("on") || btn.classList.contains("ok")) return;
      try { if (typeof ttsReq !== "undefined") ttsReq++; if (typeof ttsPlayer !== "undefined" && ttsPlayer) ttsPlayer.pause(); if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) {}   // иначе микрофон слышит наш же голос (ttsReq++ — отменить и слово, которое ещё грузится)
      btn.classList.add("on"); say("Говори…");
      const alive = () => btn.isConnected;
      listenHe(alts => {
        btn.classList.remove("on");
        if (!alive()) return;
        const target = heNorm(w.he);
        const hit = (alts || []).some(a => heSim(a, w.he) >= 0.6 || (target.length >= 2 && (" " + heNorm(a) + " ").includes(" " + target + " ")));
        if (hit) {
          btn.classList.add("ok"); btn.innerHTML = "<span>✓</span> Отлично!";
          say("Ты сказал" + g("{m:}{f:а}") + " правильно 👏", "good");
          playSound("right"); vibrate("success");
          if (window.HAnim && HAnim.sparkle) HAnim.sparkle(btn, { count: 7 });
        } else say(`Я услышал «⁨${(alts && alts[0]) || "…"}⁩». Послушай ещё раз и попробуй снова`, "bad");
      }, err => {
        btn.classList.remove("on");
        if (!alive()) return;
        if (err === "no-speech" || err === "aborted") { say("Не расслышал — нажми 🎤 и скажи ещё раз", "bad"); return; }
        // микрофон не дали / не работает — сутки без голоса (как в квестах), кнопку прячем
        store.set("nospeak_until", Date.now() + 86400000);
        btn.remove(); say(err === "not-allowed" || err === "service-not-allowed" ? "Микрофон не разрешён — просто повтори вслух 🗣️" : "Голос тут не работает — просто повтори вслух 🗣️");
      });
    };
  }

  // ---------- Карточка «Новая фраза» (23.11, аудит новичка): шаг { type: "phrase_card", phrase: i } ----------
  // Перед первой «Собери фразу» с этой фразой: фраза целиком (звук, транскрипция, перевод) + разбор по словам.
  // Показывается один раз на фразу (store "phrasesSeen"), parts.js вставляет шаг сам.
  const plain = (s) => String(s || "").replace(/[֑-ׇ]/g, "").replace(/[?!.,״"׳']/g, "").trim();
  // 03.12 (мама-тестер): фраза меняется по роду — показываем обе формы, у каждой человечек; своя форма — подсвечена
  const pickG = (t, male) => String(t || "").replace(/\{m:([^}]*)\}/g, male ? "$1" : "").replace(/\{f:([^}]*)\}/g, male ? "" : "$1");
  function genderHTML(p) {
    const r = p && p._raw;
    if (!r) return "";
    const m = { he: pickG(r.he, true), tr: pickG(r.tr, true), ru: pickG(r.ru, true) }, f = { he: pickG(r.he, false), tr: pickG(r.tr, false), ru: pickG(r.ru, false) };
    if (m.he === f.he) return "";                                     // иврит одинаковый — меняется только перевод, обе формы не нужны
    const me = profile && profile.gender === "f" ? "f" : "m";
    const esc = (s) => String(s).replace(/"/g, "&quot;");
    // «ты» (אַתָּה / אַתְּ, לְךָ, שֶׁלְּךָ, повелительное / будущее 2-го лица на ת…) — форма зависит от того, К КОМУ обращаются; иначе — кто говорит
    const fPart = (String(r.he).match(/\{f:([^}]*)\}/g) || []).join(" ").replace(/[֑-ׇ]/g, "");
    const toYou = p.to === "you" || /אַתָּה|אַתְּ|אתה/.test(r.he) || /(^|[\s{:])(את|לך|שלך|ממך|אותך|עלייך|עליך)(?=[\s}?!.,]|$)/.test(fPart) || /(^|[\s{:])ת\S+י(?=[\s}?!.,]|$)/.test(fPart);
    const who = (k) => toYou ? (k === "m" ? "Парню" : "Девушке") : (k === "m" ? "Говорит парень" : "Говорит девушка");
    // голос кнопки (04.12): «говорит парень/девушка» — голосом этого пола; «тебе» — голосом ведущего (он и обращается)
    const one = (x, k) => `<button type="button" class="cd-gf${k === me ? " me" : ""}" data-he="${esc(x.he)}" data-v="${toYou ? "" : k}">
        <span class="cd-gf-who">${k === "m" ? "🙋‍♂️" : "🙋‍♀️"}<small>${who(k)}${k === me ? (toYou ? " · тебе" : " · ты") : ""}</small></span>
        <b dir="rtl">${x.he}</b><span class="tr">${x.tr || ""}</span><span class="cd-gf-ru">${x.ru}</span></button>`;
    return `<div class="cd-gfs">${one(m, "m")}${one(f, "f")}</div>`;
  }
  window.showPhraseCard = function (ex) {
    const p = (lesson.phrases || [])[ex.phrase];
    if (!p) { goNext(); return; }
    const seen = store.get("phrasesSeen", []);
    if (!seen.includes(plain(p.he))) store.set("phrasesSeen", seen.concat(plain(p.he)).slice(-400));
    // разбор: слово фразы → слово урока (и без приставок ו/ה/ב/ל/ש: «וּטְחִינָה» = «и» + «тхина»)
    const PREF = { "ו": "и", "ה": "(артикль)", "ב": "в", "ל": "к, для", "ש": "что" };
    const words = lesson.words || [];
    // служебные слова, которых может не быть в словах урока
    const FUNC = { "עם": "с", "בלי": "без", "אני": "я", "אתה": "ты", "זה": "это", "שלי": "мой", "שלך": "твой", "שלו": "его", "שלה": "её", "לי": "мне", "לך": "тебе", "זאת": "это", "לא": "не, нет", "כן": "да", "מה": "что", "איפה": "где",
      "יש": "есть", "אין": "нет (не имеется)", "גם": "тоже", "פה": "здесь", "כאן": "тут", "תודה": "спасибо", "בבקשה": "пожалуйста", "מאוד": "очень", "של": "(чей) — у, от" };
    const find = (t) => words.find(w => plain(w.he) === t) || (FUNC[t] ? { ru: FUNC[t] } : null);
    const parts = p.he.split(/\s+/).filter(Boolean).map(tok => {
      const t = plain(tok);
      // את: אַתְּ = «ты» (девушке), אֶת — служебное слово перед «тем самым» предметом (различаем по огласовке)
      if (t === "את") return { tok, ru: /אֶ/.test(tok) ? "(слово אֶת)" : "ты" };
      let w = find(t), pre = "";
      if (!w && t.length > 2 && PREF[t[0]]) { w = find(t.slice(1)); if (w) pre = PREF[t[0]]; }
      if (!w && t.length > 3 && t[0] === "ו" && PREF[t[1]]) { w = find(t.slice(2)); if (w) pre = "и + " + PREF[t[1]]; }
      return { tok, ru: w ? (pre ? pre + " + " : "") + w.ru : "" };
    });
    screen.innerHTML = `
      <div class="cd-wrap cd-inlesson">
        <div class="cd-newtag">💬 Новая фраза</div>
        <div class="cd-pair cd-phrase" id="cd-pair">
          <b class="cd-ph-he" dir="rtl">${p.he}</b>
          <span class="tr cd-ph-tr">${p.tr || ""}</span>
          <div class="cd-ph-ru">${p.ru}</div>
          <button class="cd-say cd-pair-say" id="cd-say" aria-label="Послушать ещё раз">${SPK}</button>
        </div>
        ${genderHTML(p)}
        ${parts.some(x => x.ru) ? `<div class="cd-ph-words" dir="rtl">${parts.map(x => `<span class="cd-ph-w"><b>${x.tok.replace(/[?!.,]/g, "")}</b><small dir="ltr">${x.ru || "…"}</small></span>`).join("")}</div>
        <div class="cd-pair-tip">Иврит читаем справа налево ← первое слово справа</div>` : `<div class="cd-pair-tip">Послушай и повтори вслух 🗣️</div>`}
        <div class="cd-btns" id="cd-btns"><button class="btn blue" id="cd-go">Понятно, дальше</button></div>
      </div>`;
    const sayIt = () => { speak(p.he, { audio: p.audio }); const b = document.getElementById("cd-say"); if (b) { b.classList.remove("ping"); void b.offsetWidth; b.classList.add("ping"); } };
    document.getElementById("cd-say").onclick = sayIt;
    document.getElementById("cd-pair").onclick = (e) => { if (!e.target.closest("#cd-say")) sayIt(); };
    document.querySelectorAll(".cd-gf").forEach(b => b.onclick = () => speak(b.dataset.he, b.dataset.v ? { voice: b.dataset.v } : undefined));
    setTimeout(sayIt, 350);
    document.getElementById("cd-go").onclick = function () {
      if (this.disabled) return; this.disabled = true;
      playSound("pop"); vibrate("light"); goNext();
    };
  };

  // ---------- Конец части ----------
  function finishPart() {
    const { lvl, k, total, words } = S;
    const id = partId(lvl.id, k);
    const firstTime = !doneLessons().includes(id);
    markDone(id);
    const parts = cache[lvl.id].parts;
    const allNow = parts.every((_, i) => partDone(lvl.id, i));
    const levelFirst = allNow && !levelCardsDone(lvl.id);
    if (levelFirst) {
      store.set("cardsDone", store.get("cardsDone", []).concat(lvl.id));
      store.set("pathCur", id);                         // на дорожке у «Урок 1» сломается замок
    }
    bar.style.width = "100%";
    const nextK = parts.findIndex((_, i) => !partDone(lvl.id, i));
    const hard = words.filter((_, i) => S.again[i]).length;
    screen.innerHTML = `
      <div class="cd-end">
        <div class="cd-end-bird" id="cd-bird">${window.HAnim ? "" : `<img src="assets/udod.png" alt="Хирби">`}</div>
        <h2>${levelFirst ? "Все слова уровня — твои! 🎉" : `Часть ${k + 1} из ${total} готова!`}</h2>
        <p class="cd-end-sub">${levelFirst ? "Теперь эти слова встретятся в уроках. Урок 1 открыт!"
          : !words.length ? "Все слова этой части уже знакомы" : `${words.length} новых слов${hard ? " · повторено: " + hard : " · все с первого раза 💪"}`}</p>
        <div class="cd-chips">${words.map((w, i) => `<span class="cd-chip" style="--i:${i}"><b dir="rtl">${w.he}</b>${w.ru}</span>`).join("")}</div>
        <div class="cd-end-btns">
          ${levelFirst ? `<button class="btn blue" id="cd-go">К урокам 🎯</button>`
            : nextK >= 0 ? `<button class="btn blue" id="cd-go">Дальше: часть ${nextK + 1}</button>`
            : `<button class="btn blue" id="cd-go">К урокам</button>`}
          <button class="link-btn" id="cd-path-back">Вернуться на дорожку</button>
        </div>
      </div>`;
    if (window.HAnim) {
      const m = HAnim.mascot(document.getElementById("cd-bird"), levelFirst ? "cheer" : "happy", { size: 130 });
      if (m && m.talk) setTimeout(() => m.talk(1200), 300);
      if (levelFirst && HAnim.confetti) HAnim.confetti({ size: "big" });
      else if (HAnim.confetti && firstTime) HAnim.confetti({ size: "small" });
    }
    playSound("finish");
    vibrate("success");
    const go = document.getElementById("cd-go");
    go.onclick = () => { if (!levelFirst && nextK >= 0) startCards(lvl.id, nextK); else showPath(); };
    document.getElementById("cd-path-back").onclick = () => showPath();
    S = null;
  }
})();
