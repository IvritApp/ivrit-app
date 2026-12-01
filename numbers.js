// =====================================================
// «🔢 ЦИФРЫ» (01.12, идея мамы-тестера: «вынести цифры отдельно — выставить цифры до 10, нажимаешь и запоминаешь»)
// Раздел как «Алфавит»: доска 0–10 → нажал на цифру — крупно цифра, слово на иврите, транскрипция, перевод, звучит само.
// «🎯 Проверь себя»: 6 раундов — слышишь число (без звука — видишь слово) и нажимаешь цифру из четырёх.
// Данные — content/he/numbers.json (поле "count"; озвучка tts_build берёт их сама). store "numSeen" — какие цифры уже открывал.
// =====================================================
(function () {
  const sec = () => document.getElementById("numbers");
  let NUM = null, cur = -1;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const seen = () => store.get("numSeen", []);
  const load = () => NUM ? Promise.resolve(NUM) : fetch("content/he/numbers.json").then(r => r.json()).then(j => (NUM = j.count || []));
  const translitOn = () => !(typeof settings === "object" && settings && String(settings.translit) === "false");   // транскрипция под ивритом на доске
  const voiceOn = () => !(typeof settings === "object" && settings && +settings.voice === 0) && !(typeof noListen === "function" && noListen());

  function show() {
    if (typeof stopHomeBird === "function") stopHomeBird();
    document.querySelectorAll("body > section").forEach(s => s.hidden = s.id !== "numbers");
    window.scrollTo(0, 0);
  }

  // 01.12 (тестеры): цифры — ШАГ 0 на дорожке перед первым уроком. opts.fromPath — «Назад» ведёт на дорожку;
  // opts.next — что запустить после «Проверь себя» (первый урок). Засчитано: ≥ PASS из ROUNDS → store "numDone" (синхронизируется).
  let opts = {};
  const leave = () => { if (opts.fromPath && typeof showPath === "function") showPath(); else showHome(); };
  window.Numbers = { done: () => !!store.get("numDone", false), get fromPath() { return !!opts.fromPath; }, leave };
  window.openNumbers = function (o) {
    opts = o || {};
    show();
    sec().innerHTML = `<div class="mg-top"><button class="mg-back" id="nmBack" aria-label="Назад">‹</button><div class="mg-title">Цифры</div><span></span></div>
      <p class="task">Загрузка…</p>`;
    sec().querySelector("#nmBack").onclick = leave;
    load().then(board).catch(() => { sec().querySelector(".task").textContent = "Не получилось загрузить цифры 😕 Проверь интернет"; });
  };

  // ---------- доска 0–10 ----------
  function board() {
    qid++;                                                         // квиз (если шёл) остановлен
    const s = seen();
    sec().innerHTML = `
      <div class="mg-top"><button class="mg-back" id="nmBack" aria-label="Назад">‹</button><div class="mg-title">Цифры</div><span></span></div>
      <div class="nm-focus" id="nmFocus"><div class="nm-hint">${opts.next && !window.Numbers.done() ? "<b>Сначала цифры — потом сразу Урок 1.</b><br>" : ""}👆 Нажми на цифру — услышишь, как она звучит.<br><small>Так считают: «раз, два, три», номер телефона, автобуса. С шекелями цифры звучат чуть иначе — это будет в уроках.</small></div></div>
      <div class="nm-grid">${NUM.map((x, i) => `<button class="nm-tile${s.includes(x.n) ? " seen" : ""}${i === cur ? " on" : ""}" data-i="${i}">
        <b>${x.n}</b><span dir="rtl">${esc(x.he)}</span>${translitOn() ? `<i class="tr">${esc(x.tr)}</i>` : ""}</button>`).join("")}</div>
      <div class="nm-count">⭐ Открыто: <b id="nmSeenN">${s.length}</b> из ${NUM.length}${window.Numbers.done() ? " · ✓ проверка пройдена" : ""}</div>
      <button class="btn blue nm-quiz-go" id="nmQuiz">🎯 Проверь себя</button>
      ${opts.next && window.Numbers.done() ? `<button class="btn ghost nm-next" id="nmNext">Дальше: Урок 1 ›</button>` : ""}`;
    sec().querySelector("#nmBack").onclick = leave;
    const nx = sec().querySelector("#nmNext"); if (nx) nx.onclick = goNextStep;
    sec().querySelectorAll(".nm-tile").forEach(b => b.onclick = () => focus(+b.dataset.i));
    sec().querySelector("#nmQuiz").onclick = quiz;
    if (cur >= 0) focus(cur, true);
  }

  function focus(i, quiet) {
    const x = NUM[i]; if (!x) return;
    cur = i;
    sec().querySelectorAll(".nm-tile").forEach(b => b.classList.toggle("on", +b.dataset.i === i));
    const f = sec().querySelector("#nmFocus");
    f.innerHTML = `<div class="nm-card">
        <div class="nm-digit">${x.n}</div>
        <div class="nm-words"><div class="nm-he" dir="rtl">${esc(x.he)}</div><div class="nm-tr tr">${esc(x.tr)}</div><div class="nm-ru">${esc(x.ru)}</div></div>
        <button class="nm-spk" id="nmSpk" aria-label="Послушать">${window.SPK || "🔊"}</button>
      </div>`;
    f.classList.remove("pop"); void f.offsetWidth; f.classList.add("pop");
    const say = () => { if (typeof speak === "function") speak(x.he); };
    f.querySelector("#nmSpk").onclick = say;
    f.querySelector(".nm-card").onclick = (e) => { if (e.target.closest("#nmSpk")) return; say(); };
    if (!quiet) { say(); if (typeof vibrate === "function") vibrate("light"); }
    const s = seen();
    if (!s.includes(x.n)) {
      s.push(x.n); store.set("numSeen", s);
      const t = sec().querySelector(`.nm-tile[data-i="${i}"]`); if (t) t.classList.add("seen");
      const c = sec().querySelector("#nmSeenN"); if (c) c.textContent = s.length;
    }
  }

  function goNextStep() { const f = opts.next; opts = {}; if (f) f(); else leave(); }

  // ---------- «Проверь себя» ----------
  const ROUNDS = 6, PASS = 5;
  let qid = 0;                                                     // номер квиза: ушли (доска, «Назад») — старые таймеры молчат
  const live = (my) => my === qid && !sec().hidden;
  function quiz() {
    const my = ++qid;
    const order = shuffle(NUM.map((_, i) => i)).slice(0, ROUNDS);
    let r = 0, ok = 0, deaf = false;                              // deaf — «🔇 Не слышу»: до конца квиза слово показываем текстом
    const next = () => {
      if (!live(my)) return;
      if (r >= ROUNDS) return finish();
      const i = order[r], x = NUM[i];
      const choices = shuffle([i].concat(shuffle(NUM.map((_, j) => j).filter(j => j !== i)).slice(0, 3)));
      const ears = voiceOn() && !deaf;
      sec().innerHTML = `
        <div class="mg-top"><button class="mg-back" id="nmBack" aria-label="К цифрам">‹</button><div class="mg-title">Проверь себя</div><span class="nm-step">${r + 1}/${ROUNDS}</span></div>
        <div class="nm-qbar"><i style="width:${r / ROUNDS * 100}%"></i></div>
        <div class="nm-ask">${ears
          ? `<div class="nm-ask-t">Какую цифру ты слышишь?</div><button class="nm-big-spk" id="nmAgain" aria-label="Послушать ещё">${window.SPK || "🔊"}</button><button class="nm-deaf" id="nmDeaf">🔇 Не слышу</button>`
          : `<div class="nm-ask-t">Какая это цифра?</div><div class="nm-he big" dir="rtl">${esc(x.he)}</div><div class="nm-tr tr">${esc(x.tr)}</div>`}</div>
        <div class="nm-opts">${choices.map(j => `<button class="nm-opt" data-i="${j}">${NUM[j].n}</button>`).join("")}</div>`;
      sec().querySelector("#nmBack").onclick = board;
      const say = () => { if (live(my) && typeof speak === "function") speak(x.he); };
      if (ears) { sec().querySelector("#nmAgain").onclick = say; setTimeout(say, 250);
        sec().querySelector("#nmDeaf").onclick = () => { deaf = true; next(); }; }   // звук не играет — то же задание словом
      let done = false;
      sec().querySelectorAll(".nm-opt").forEach(b => b.onclick = () => {
        if (done) return; done = true;
        const good = +b.dataset.i === i;
        b.classList.add(good ? "good" : "bad");
        if (!good) { const right = sec().querySelector(`.nm-opt[data-i="${i}"]`); if (right) right.classList.add("good"); }
        if (good) ok++;
        if (typeof playSound === "function") playSound(good ? "right" : "wrong");
        if (typeof vibrate === "function") vibrate(good ? "success" : "error");
        if (!ears || !good) say();                                  // ошибся / без звука — пусть услышит правильное
        r++; setTimeout(next, good ? 700 : 1500);
      });
    };
    const finish = () => {
      const perfect = ok === ROUNDS, passed = ok >= PASS;
      const first = passed && !window.Numbers.done();
      if (passed) store.set("numDone", true);
      const next = passed && opts.next;                                 // из дорожки: дальше — первый урок
      sec().innerHTML = `
        <div class="mg-top"><button class="mg-back" id="nmBack" aria-label="К цифрам">‹</button><div class="mg-title">Проверь себя</div><span></span></div>
        <div class="nm-end"><div class="nm-bird" id="nmBird"></div>
          <h2>${perfect ? "Отлично! 🎉" : passed ? "Хорошо! 👍" : "Ещё немного потренируемся 💪"}</h2>
          <p>Угадано: <b>${ok} из ${ROUNDS}</b>${first ? "<br>Ты умеешь считать до 10 на иврите! Шаг 0 пройден ✓" : passed ? "" : `<br>Нужно ${PASS} из ${ROUNDS} — посмотри цифры ещё раз и попробуй снова`}</p>
          ${next ? `<button class="btn blue" id="nmNext">Дальше: Урок 1 ›</button><button class="btn ghost" id="nmMore">Ещё раз</button>`
                 : `<button class="btn blue" id="nmMore">Ещё раз</button><button class="btn ghost" id="nmBoard">К цифрам</button>`}
          ${!passed && opts.next ? `<button class="nm-skip" id="nmSkip">Пропустить — сразу к уроку 1 ›</button>` : ""}</div>`;
      if (window.HAnim) { try { HAnim.mascot(sec().querySelector("#nmBird"), perfect ? "cheer" : passed ? "happy" : "think"); } catch (e) {} }
      sec().querySelector("#nmBack").onclick = board;
      sec().querySelector("#nmMore").onclick = quiz;
      const bd = sec().querySelector("#nmBoard"); if (bd) bd.onclick = board;
      const nx = sec().querySelector("#nmNext"); if (nx) nx.onclick = goNextStep;
      const sk = sec().querySelector("#nmSkip"); if (sk) sk.onclick = goNextStep;   // не застрять на шаге 0 (цифры потом — с дорожки)
      if (first && typeof playSound === "function") playSound("finish");

    };
    next();
  }
  function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

})();
