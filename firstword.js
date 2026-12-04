// =====================================================
// ПЕРВОЕ СЛОВО (04.12, решение владельца: «вход — сначала слово, потом анкета»)
// Новичок сразу получает слово на иврите (из ролика, если пришёл по ссылке ?start=sN), говорит его сам 🎤,
// угадывает перевод — «Первое слово твоё ✓» — и только потом знакомство (имя, пол, герой, ник).
// Откуда пришёл — метка ролика: бот кладёт её в адрес кнопки (?src=s1), прямая ссылка t.me/…?startapp=s1 — start_param.
// store "src" — первая метка игрока (синхронизируется: для статистики), "firstWord" — слово уже было.
// Вызывает app.js showOnboarding(): FirstWord.run(контейнер, готово). Нет файла — знакомство как раньше.
// =====================================================
(function () {
  // слово под каждый ролик (только слова курса — у них есть живая озвучка); нет в списке — «шалом»
  const WORDS = {
    s1: { he: "חָרִיף", tr: "хариф", ru: "острый" },
    s2: { he: "לָאפָה", tr: "лафа", ru: "лафа (тонкая лепёшка)", wrong: ["вода", "дом"] },
    s3: { he: "כָּאן", tr: "кан", ru: "тут, здесь" },
    s4: { he: "תַּחֲנָה", tr: "тахана", ru: "остановка" },
    s5: { he: "יָקָר", tr: "якар", ru: "дорогой" },
    s7: { he: "נֵס", tr: "нес", ru: "чудо" },
    s10: { he: "עַגְבָנִיָּה", tr: "агвания", ru: "помидор" },
    s11: { he: "חַג שָׂמֵחַ", tr: "хаг самеах", ru: "с праздником!" },
    s12: { he: "לֹא, תּוֹדָה", tr: "ло, тода", ru: "нет, спасибо", wrong: ["да, пожалуйста", "очень дорого"] }
  };
  const BASE = { he: "שָׁלוֹם", tr: "шалом", ru: "привет" };
  // неверные варианты перевода
  const WRONG = ["вода", "спасибо", "хлеб", "дом", "хорошо", "привет", "остановка", "острый", "чудо", "помидор", "дорогой"];

  const clean = (s) => { s = String(s || "").toLowerCase(); return /^[a-z0-9-]{1,24}$/.test(s.replace(/_/g, "-")) ? s.replace(/_/g, "-") : ""; };   // «_» → «-»: как в telemetry
  function readSrc() {
    let s = "";
    try { s = clean(new URLSearchParams(location.search).get("src")); } catch (e) {}
    if (!s) { try { const tg = window.Telegram && Telegram.WebApp; s = clean(tg && tg.initDataUnsafe && tg.initDataUnsafe.start_param); } catch (e) {} }
    return s;
  }
  const src = readSrc();
  window.HIRBIS_SRC = src;                                   // telemetry.js добавит к app_open
  if (src && typeof store !== "undefined" && !store.get("profile", null) && !store.get("src", "")) store.set("src", src);   // только новичку: «откуда пришёл»

  function wordFor(s) {
    const m = String(s || "").match(/^(s\d+)/);
    const w = m && WORDS[m[1]];
    return w ? Object.assign({ roll: true }, w) : Object.assign({ roll: false }, BASE);
  }
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const sayHe = (he) => { try { if (typeof speak === "function") speak(he); } catch (e) {} };
  const bird = (t, ms) => { try { if (typeof say === "function") say(t, ms || 2200); } catch (e) {} };
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function run(el, done) {
    const w = wordFor(src);
    if (window.track) track("first_word", src || "none");
    let finished = false, stepNo = 0;
    const alive = () => el.isConnected && !finished;
    const later = (fn, ms) => { const n = stepNo; setTimeout(() => { if (alive() && n === stepNo) fn(); }, ms); };   // таймер шага не срабатывает на следующем шаге
    const ob = document.getElementById("onboarding");
    if (ob) ob.classList.add("fw-on");                     // на низком экране Хибри меньше (firstword.css)
    const show = (html) => { stepNo++; el.innerHTML = html; el.classList.remove("slide-in"); void el.offsetWidth; el.classList.add("slide-in"); };

    // 1) карточка слова: картинка, иврит, транскрипция, перевод, 🔊 сам, 🎤 «скажи сам» (не обязательно)
    function card() {
      const pic = typeof wordIcon === "function" ? (wordIcon({ he: w.he, ru: w.ru }, 120) || "") : "";
      const mic = typeof canSpeakNow === "function" && typeof listenHe === "function" && canSpeakNow();
      show(`
        <div class="fw-tag">${w.roll ? "🎬 Слово из ролика" : "✨ Твоё первое слово"}</div>
        <div class="fw-card" id="fwCard">
          ${pic ? `<div class="fw-pic">${pic}</div>` : ""}
          <div class="fw-he" dir="rtl">${esc(w.he)}</div>
          <div class="fw-tr">${esc(w.tr)}</div>
          <div class="fw-ru">${esc(w.ru)}</div>
          <button class="fw-spk" id="fwSpk" type="button" aria-label="Послушать">${window.SPK || "🔊"}</button>
        </div>
        ${mic ? `<button class="cd-mic" id="fwMic" type="button"><span>🎤</span> Скажи вслух</button><div class="cd-mic-h" id="fwMicH">Послушай — и повтори</div>` : `<p class="ob-text small">Послушай и повтори вслух 🗣️</p>`}
        <button class="btn blue" id="fwNext">Дальше</button>`);
      const spk = () => { const m = document.getElementById("fwMic"); if (m && m.classList.contains("on")) return; sayHe(w.he); };
      document.getElementById("fwSpk").onclick = (e) => { e.stopPropagation(); spk(); };
      document.getElementById("fwCard").onclick = spk;
      later(spk, 450);
      bird(w.roll ? "Слово из ролика! 🎬" : "Первое слово — сразу! 🎉", 2600);   /* облачко в одну строку — коротко */
      bindMic();
      document.getElementById("fwNext").onclick = () => { stopMic(); quiz(); };
    }
    function stopMic() { try { if (typeof window.cardMicStop === "function") window.cardMicStop(); } catch (e) {} }
    function bindMic() {
      const btn = document.getElementById("fwMic"), h = document.getElementById("fwMicH");
      if (!btn) return;
      const hint = (t, cls) => { if (h) { h.textContent = t; h.className = "cd-mic-h" + (cls ? " " + cls : ""); } };
      btn.onclick = () => {
        if (btn.classList.contains("on") || btn.classList.contains("ok")) return;
        try { if (typeof ttsReq !== "undefined") ttsReq++; if (typeof ttsPlayer !== "undefined" && ttsPlayer) ttsPlayer.pause(); if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) {}
        btn.classList.add("on"); hint("Говори…");
        listenHe(alts => {
          btn.classList.remove("on");
          if (!btn.isConnected) return;
          const target = heNorm(w.he);
          const hit = (alts || []).some(a => heSim(a, w.he) >= 0.6 || (target.length >= 2 && (" " + heNorm(a) + " ").includes(" " + target + " ")));
          if (hit) {
            btn.classList.add("ok"); btn.innerHTML = "<span>✓</span> Отлично!";
            hint("Ты уже говоришь на иврите 👏", "good");
            if (typeof playSound === "function") playSound("right");
            if (typeof vibrate === "function") vibrate("success");
            if (window.HAnim && HAnim.sparkle) HAnim.sparkle(btn, { count: 7 });
            bird("Звучит прямо как в Израиле! 🇮🇱", 2200);   /* пол ещё не знаем — без рода */
          } else hint(`Я услышал «⁨${(alts && alts[0]) || "…"}⁩». Послушай ещё раз и попробуй снова`, "bad");
        }, err => {
          btn.classList.remove("on");
          if (!btn.isConnected) return;
          if (err === "no-speech" || err === "aborted") { hint("Не расслышал — нажми 🎤 и скажи ещё раз", "bad"); return; }
          // первый экран: отказ от микрофона не выключает голос в квестах на сутки — просто прячем кнопку
          btn.remove(); hint("Голос тут не работает — просто повтори вслух 🗣️");
        });
      };
    }

    // 2) задание: «Что значит это слово?» — 3 варианта, ошибка ничего не стоит (сердечки не тратятся)
    function quiz() {
      if (!alive()) return;
      const pool = w.wrong ? w.wrong.slice() : shuffle(WRONG.filter(x => !w.ru.includes(x))).slice(0, 2);   // свои неверные варианты — где общий список сбивает (תּוֹדָה = «спасибо»)
      const opts = shuffle([w.ru].concat(pool));
      show(`
        <h1 class="ob-title">Что значит это слово?</h1>
        <button class="fw-q" id="fwQ" type="button"><span class="fw-he" dir="rtl">${esc(w.he)}</span> ${window.SPK || "🔊"}</button>
        <div class="fw-opts">${opts.map(o => `<button class="fw-opt" type="button" data-ok="${o === w.ru ? 1 : 0}">${esc(o)}</button>`).join("")}</div>`);
      document.getElementById("fwQ").onclick = () => sayHe(w.he);
      later(() => sayHe(w.he), 350);
      let locked = false;
      el.querySelectorAll(".fw-opt").forEach(b => b.onclick = () => {
        if (locked || b.classList.contains("bad")) return;
        if (b.dataset.ok === "1") {
          locked = true; b.classList.add("good");
          if (typeof playSound === "function") playSound("right");
          if (typeof vibrate === "function") vibrate("success");
          if (window.HAnim && HAnim.sparkle) HAnim.sparkle(b, { count: 8 });
          setTimeout(win, 750);
        } else {
          b.classList.add("bad");
          if (typeof playSound === "function") playSound("wrong");
          if (typeof vibrate === "function") vibrate("error");
          bird("Почти! Попробуй ещё 🙂", 1600);
        }
      });
    }

    // 3) успех — и только теперь знакомство
    function win() {
      if (!alive()) return;
      store.set("firstWord", { he: w.he, src: src || "" });
      if (window.track) track("first_word_ok", src || "none");
      show(`
        <h1 class="ob-title">Первое слово твоё! ✓</h1>
        <div class="fw-won"><span class="fw-he" dir="rtl">${esc(w.he)}</span><span class="fw-ru">— ${esc(w.ru)}</span></div>
        <p class="ob-text">Так и будем учиться: слово, голос, живые сцены. Теперь давай познакомимся — чтобы я говорил с тобой правильно.</p>
        <button class="btn blue" id="fwGo">Познакомимся 👋</button>`);
      if (window.HAnim && HAnim.confetti) HAnim.confetti({ size: "small" });
      if (typeof playSound === "function") playSound("finish");
      bird("Ялла! 🎉", 1800);
      document.getElementById("fwGo").onclick = () => { finished = true; if (ob) ob.classList.remove("fw-on"); done(); };
    }

    card();
  }

  window.FirstWord = { run, wordFor, src: () => src, WORDS };
})();
