// =====================================================
// ИВЕНТ «ХАНУКА» (04–12.12.2026): 8 свечей = 8 дней. План — док «Hirbis: план A2 и ивент «Ханука»».
// Карточка на главной (#go-hanukkah) только в дни ивента (тестировщику — всегда), экран #hanukkah:
// ханукия на окне (assets/event/hanukkah: bg_window + menorah_0…8), полоска 8 дней, слово дня и «задание свечи».
// Задания (content/he/hanukkah.json): 1 урок · 2 счёт свечей · 3 волчок · 4 пекарня · 5 рецепт латкес ·
// 6 ханукальные деньги · 7 история (комикс) · 8 поздравление. Пропустил день — «дозажечь» за ❄️ (один раз за ивент).
// Прогресс: store "hanukkah" = {c: {"2026-12-04": 1, …}, fix: "дата дозажжённой", seen, opened} — синхронизируется,
// сервер (players_api.py hk_catch_up) за каждую свечу даёт 350 🥐, за все 8 — сундук «Ханука» и значок 🕎.
// Тестировщик выбирает день сам; его свечи пишутся в "hk_test" (NOSYNC) — настоящий ивент не трогают.
// =====================================================
(function () {
  const IMG = "assets/event/hanukkah/";
  const DATES = [4, 5, 6, 7, 8, 9, 10, 11].map(d => "2026-12-" + String(d).padStart(2, "0"));
  const LAST = "2026-12-12";                                       // 9-й день: новых свечей нет, можно дозажечь и забрать награду
  const START = Date.UTC(2026, 11, 4);
  const sec = () => document.getElementById("hanukkah");
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const G = (s) => (typeof g === "function" ? g(s) : String(s || ""));
  const SPK = () => window.SPK || "🔊";
  let DATA = null, testDay = 0, inTask = false, tid = 0;

  const isTester = () => typeof testMode === "function" && testMode();
  const KEY = () => (isTester() && testDay ? "hk_test" : "hanukkah");
  function dayNo() {                                                // 1…8 — день свечи, 9 — 12.12, ≤0 — ещё не началось, ≥10 — закончилось
    if (isTester() && testDay) return testDay;
    const d = new Date(Date.now() + 3 * 3600e3);                    // по Москве
    return Math.floor((Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - START) / 864e5) + 1;
  }
  const todayDate = () => { const n = dayNo(); return n >= 1 && n <= 8 ? DATES[n - 1] : n === 9 ? LAST : ""; };
  const active = () => { const n = dayNo(); return n >= 1 && n <= 9; };
  function st() {
    const s = store.get(KEY(), {}) || {};
    return { c: (s.c && typeof s.c === "object") ? s.c : {}, fix: s.fix || "", seen: !!s.seen, opened: !!s.opened };
  }
  const save = (s) => store.set(KEY(), s);
  const litN = (s) => DATES.filter(d => (s || st()).c[d]).length;
  const missed = (s) => { const t = todayDate(); return DATES.filter(d => d < t && !s.c[d]); };
  const freezes = () => { const s = store.get("streak", {}) || {}; return s.freezes == null ? 1 : +s.freezes || 0; };
  const voiceOn = () => !(typeof settings === "object" && settings && +settings.voice === 0);
  const say = (he, voice) => { if (voiceOn() && typeof speak === "function") speak(G(he), voice ? { voice } : undefined); };
  const canMic = () => typeof canSpeakNow === "function" && canSpeakNow() && typeof listenHe === "function";
  const load = () => DATA ? Promise.resolve(DATA) : fetch("content/he/hanukkah.json").then(r => r.json()).then(j => (DATA = j));
  const testing = () => KEY() === "hk_test";                        // тест: настоящие очки и заморозки не трогаем
  // голос продавца (mp3 ttsPlayer / голос устройства) — стоп, иначе микрофон услышит его; распознавание — стоп при уходе
  function hush() {
    try { if (typeof ttsReq !== "undefined") ttsReq++; if (typeof ttsPlayer !== "undefined" && ttsPlayer) ttsPlayer.pause(); } catch (e) {}
    try { if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel(); } catch (e) {}
  }
  function stopRec() { try { if (typeof qRec !== "undefined" && qRec) qRec.abort(); } catch (e) {} }

  function show() {
    if (typeof stopHomeBird === "function") stopHomeBird();
    document.querySelectorAll("body > section").forEach(s => s.hidden = s.id !== "hanukkah");
    window.scrollTo(0, 0);
  }
  const top = (title) => `<div class="mg-top"><button class="mg-back" id="hkBack" aria-label="Назад">‹</button><div class="mg-title">${title}</div><span></span></div>`;
  function bindBack(fn) { const b = sec().querySelector("#hkBack"); if (b) b.onclick = fn || leave; }
  function leave() { tid++; inTask = false; stopRec(); hush(); if (typeof showHome === "function") showHome(); }
  function back() { if (inTask) { tid++; inTask = false; stopRec(); hush(); main(); } else leave(); }

  // ---------- карточка на главной ----------
  function paintCard() {
    const b = document.getElementById("go-hanukkah"); if (!b) return;
    const on = active() || isTester();
    b.hidden = !on; if (!on) return;
    const s = st(), n = litN(s), t = todayDate(), img = b.querySelector("img");
    if (img && !img.getAttribute("src")) img.src = IMG + "menorah_8.webp";
    const d = b.querySelector("#hkDesc");
    if (d) d.textContent = !active() ? "Тест: ивент с 4 по 12 декабря" : n >= 8 ? "Все 8 свечей горят! 🎁 Награда ждёт" :
      t && t !== LAST && !s.c[t] ? `Свеча ${dayNo()} ждёт — зажги! 🕯 (горит ${n} из 8)` : `Горит ${n} из 8 · завтра новая свеча`;
    b.classList.toggle("hk-hot", !!(active() && t && t !== LAST && !s.c[t]));
  }

  // ---------- главный экран ивента ----------
  function open() { show(); sec().innerHTML = top("Ханука") + `<p class="task">Загрузка…</p>`; bindBack();
    load().then(() => { const s = st(); if (!s.seen) intro(); else main(); })
      .catch(() => { sec().querySelector(".task").textContent = "Не получилось загрузить 😕 Проверь интернет"; }); }

  function intro() {
    inTask = false;
    sec().innerHTML = top("Ханука") + `<div class="hk-intro">
      <img class="hk-intro-men" src="${IMG}menorah_8.webp" alt="">
      <h2>Ханука — праздник света 🕎</h2>
      <p>8 вечеров в Израиле зажигают свечи на ханукии — каждый вечер на одну больше.</p>
      <p>У нас так же: <b>каждый день — новое слово и короткое задание</b>. ${G("{m:Выполнил}{f:Выполнила}")} — свеча зажглась, <b>+350 🥐</b>.</p>
      <p>Зажги все 8 — получишь <b>сундук «Ханука»</b> и значок <b>🕎 «Чудо Хануки»</b>.</p>
      <button class="btn blue" id="hkGo">Поехали!</button></div>`;
    bindBack();
    sec().querySelector("#hkGo").onclick = () => { const s = st(); s.seen = true; save(s); main(); };
  }

  function menorahHTML(n, cls) {
    return `<div class="hk-stage${cls ? " " + cls : ""}"><img class="hk-bg" src="${IMG}bg_window.webp" alt="">
      <img class="hk-men" id="hkMen" src="${IMG}menorah_${n}.webp" alt="Ханукия: горит свечей — ${n}"></div>`;
  }

  function main() {
    inTask = false; tid++;
    const s = st(), n = litN(s), dn = dayNo(), t = todayDate(), miss = missed(s);
    const dayCard = () => {
      if (!active()) return `<div class="hk-card"><b>Ивент начнётся 4 декабря</b><small>Тестировщик: выбери день внизу</small></div>`;
      if (n >= 8) return finalHTML(s);
      if (dn <= 8 && !s.c[t]) return dayHTML(dn, t, `Свеча ${dn} из 8`);
      return `<div class="hk-card"><div class="hk-ok">✓ ${dn <= 8 ? `Свеча ${dn} горит!` : "Сегодня последний день Хануки"}</div>
        <small>${dn < 8 ? "Завтра — новая свеча и новое слово." : dn === 8 ? "Это была последняя свеча." : miss.length ? "Новых свечей больше нет — но пропущенную можно дозажечь." : ""}</small></div>`;
    };
    // пропущенные дни — отдельной карточкой (видна и до, и после сегодняшней свечи)
    const missCard = () => {
      if (!active() || n >= 8 || !miss.length) return "";
      const fixable = !s.fix && (freezes() > 0 || testing());
      return `<div class="hk-card hk-miss">Пропущено свечей: ${miss.length}. ${s.fix ? "Дозажечь можно было один раз — уже использовано." :
        fixable ? `Одну можно дозажечь за ❄️ заморозку серии (у тебя ${freezes()}). Заморозка спишется, только когда свеча загорится.<button class="btn ghost" id="hkFix">Дозажечь день ${DATES.indexOf(miss[0]) + 1} за ❄️ 1</button>` :
        "Дозажечь можно за ❄️ заморозку серии — но заморозок нет."}</div>`;
    };
    sec().innerHTML = top("Ханука") + menorahHTML(n) + `
      <div class="hk-strip">${DATES.map((d, i) => `<span class="hk-d${s.c[d] ? " lit" : d === t ? " now" : d < t ? " miss" : ""}"><i>${s.c[d] ? "🕯" : d < t ? "·" : i + 1}</i><small>${+d.slice(8)}.12</small></span>`).join("")}</div>
      ${dayCard()}${missCard()}
      ${isTester() ? `<div class="hk-test">🧪 День: ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `<button data-d="${k}" class="${dayNo() === k && testDay ? "on" : ""}">${k}</button>`).join("")}<button data-d="0" class="${testDay ? "" : "on"}">как есть</button><button id="hkReset">сброс</button></div>` : ""}`;
    bindBack();
    bindDay();
    // «дозажечь»: заморозка списывается только когда свеча зажглась (light) — ушёл из задания, ничего не потерял
    const fx = sec().querySelector("#hkFix");
    if (fx) fx.onclick = () => { const d = miss[0]; if (freezes() > 0 || testing()) task(DATES.indexOf(d) + 1, d); };
    sec().querySelectorAll(".hk-test [data-d]").forEach(b => b.onclick = () => { testDay = +b.dataset.d; main(); paintCard(); });
    const rs = sec().querySelector("#hkReset"); if (rs) rs.onclick = () => {
      store.set("hk_test", { seen: true });
      const m = store.get("eco_mock", null);                          // мок экономики: сундук «Ханука» можно получить снова
      if (m) { delete m.hkSeen; delete m.hkDone; m.chests = (m.chests || []).filter(c => c.kind !== "hanukkah"); m.items = (m.items || []).filter(i => i !== "badge_hanukkah"); store.set("eco_mock", m); }
      main();
    };
    const fo = sec().querySelector("#hkChest"); if (fo) fo.onclick = () => openChest(fo);
  }

  // слово дня + кнопка задания
  function dayHTML(k, date, label) {
    const D = DATA.days[k - 1], w = D.word;
    return `<div class="hk-card"><div class="hk-lbl">${label}</div>
      <div class="hk-word"><div class="hk-he" dir="rtl">${esc(G(w.he))}</div><div class="tr">${esc(w.tr)}</div><div class="hk-ru">${esc(w.ru)}</div>
        <div class="hk-wbtn"><button class="hk-spk" id="hkSpk" aria-label="Послушать">${SPK()}</button>${canMic() ? `<button class="hk-mic" id="hkMic">🎤 Скажи</button>` : ""}</div>
        <div class="hk-micres" id="hkMicRes"></div></div>
      <div class="hk-task">Задание свечи: <b>${esc(G(D.task.title))}</b></div>
      <button class="btn blue" id="hkTask" data-k="${k}" data-date="${date}">Зажечь свечу 🕯</button></div>`;
  }
  function bindDay() {   // кнопки карточки дня (если она есть)
    const b = sec().querySelector("#hkTask"); if (!b) return;
    const k = +b.dataset.k, D = DATA.days[k - 1];
    b.onclick = () => task(k, b.dataset.date);
    const sp = sec().querySelector("#hkSpk"); if (sp) sp.onclick = () => say(D.word.he);
    const mc = sec().querySelector("#hkMic"); if (mc) mc.onclick = () => micCheck(mc, [D.word.he], sec().querySelector("#hkMicRes"));
    setTimeout(() => { if (!sec().hidden && sec().querySelector("#hkSpk")) say(D.word.he); }, 400);
  }
  // 🎤: сказать фразу из списка → индекс самой похожей (≥ 0.55) или -1
  function micCheck(btn, list, out, cb) {
    if (!canMic()) return;
    hush();
    btn.classList.add("on"); btn.disabled = true; if (out) out.textContent = "Говори…";
    listenHe((alts) => {
      btn.classList.remove("on"); btn.disabled = false;
      let best = -1, sc = 0;
      list.forEach((he, i) => alts.forEach(a => { const v = heSim(a, G(he)); if (v > sc) { sc = v; best = i; } }));
      const ok = sc >= 0.55;
      if (out) out.textContent = ok ? "Отлично! 👏" : "Не расслышал — попробуй ещё раз";
      if (typeof vibrate === "function") vibrate(ok ? "success" : "warning");
      if (cb) cb(ok ? best : -1);
    }, (err) => {
      btn.classList.remove("on"); btn.disabled = false;
      if (err === "aborted") { if (out) out.textContent = ""; return; }   // остановили сами («🙊», уход с экрана)
      if (out) out.textContent = err === "no-speech" ? "Ничего не слышно — нажми и говори" : "Микрофон не работает — отвечай кнопками";
      if (cb) cb(-1, err);
    });
  }

  // ---------- свеча зажглась ----------
  function light(date) {
    const s = st(); if (s.c[date]) return main();
    if (date < todayDate()) {                                       // «дозажечь» пропущенный день: один раз за ивент, за ❄️
      if (s.fix || (!testing() && freezes() < 1)) { if (typeof showToast === "function") showToast("Дозажечь можно только один раз и только за ❄️"); return main(); }
      if (!testing()) { const sk = store.get("streak", {}) || {}; sk.freezes = freezes() - 1; store.set("streak", sk); }
      s.fix = date;
    }
    s.c[date] = 1; save(s);
    if (!testing() && typeof todayKey === "function") store.set(todayKey(), (+store.get(todayKey(), 0) || 0) + 10);   // задание дня = очки, как урок
    const n = litN(s);
    main();
    const m = sec().querySelector("#hkMen"); if (m) { m.src = IMG + "menorah_" + (n - 1) + ".webp"; setTimeout(() => { m.src = IMG + "menorah_" + n + ".webp"; m.parentNode.classList.add("hk-glow"); }, 450); }
    if (typeof playSound === "function") playSound(n >= 8 ? "finish" : "right");
    if (typeof vibrate === "function") vibrate("success");
    const msg = n >= 8 ? "Все 8 свечей горят! Чудо Хануки 🕎" : `🕯 Свеча зажжена! +350 🥐 · горит ${n} из 8`;
    if (window.HAnim) { try { HAnim.play("toast", { text: msg }); if (n >= 8) HAnim.play("confetti", { size: "big" }); } catch (e) {} }
    else if (typeof showToast === "function") showToast(msg);
    paintCard();
    // сервер начисляет 🥐 при /eco/*, а прогресс уходит через ~2,5 с + сеть — спросим дважды
    if (window.Eco && typeof Eco.refresh === "function" && !testing()) [6000, 20000].forEach(ms => setTimeout(() => { try { Eco.refresh(); } catch (e) {} }, ms));
  }

  // ---------- финал: сундук и значок ----------
  function finalHTML(s) {
    return `<div class="hk-card hk-final"><div class="hk-ok">🎉 Все 8 свечей горят!</div>
      <img class="hk-chest" src="${IMG}${s.opened ? "chest_open" : "chest_closed"}.webp" alt="Сундук «Ханука»">
      ${s.opened ? `<small>Сундук открыт. Значок 🕎 «Чудо Хануки» — в Магазине → «Скины» → надень его, пусть друзья видят!</small>`
        : `<button class="btn blue" id="hkChest">🎁 Открыть сундук «Ханука»</button><small>+ значок 🕎 «Чудо Хануки» для ника</small>`}</div>`;
  }
  async function openChest(btn) {
    const msg = (t) => { if (typeof showToast === "function") showToast(t); };
    if (!window.Eco) return msg("Нет связи с сервером — попробуй позже");
    btn.disabled = true; btn.textContent = "Ищу сундук…";
    const find = () => ((Eco.me() || {}).chests || []).find(x => x.kind === "hanukkah");
    const hasBadge = () => (((Eco.me() || {}).inv || {}).items || []).includes("badge_hanukkah");
    let ch = find(), net = true;
    for (let i = 0; !ch && i < 3; i++) {
      const t0 = (Eco.me() || {}).t;                                // Eco.refresh отдаёт кэш; свежий ответ сервера меняет t
      try { await Eco.refresh(); } catch (e) {}
      net = (Eco.me() || {}).t !== t0;
      ch = find(); if (ch || hasBadge()) break;
      await new Promise(r => setTimeout(r, 2500));
    }
    if (!ch && hasBadge()) {                                        // сундук уже открыли в Магазине
      const s = st(); s.opened = true; save(s); msg("Сундук уже открыт — в Магазине 🙂"); if (!sec().hidden) main(); return;
    }
    if (!ch) { btn.disabled = false; btn.textContent = "🎁 Открыть сундук «Ханука»"; msg(net ? "Сундук ещё в пути — попробуй через минуту" : "Нет связи с сервером — попробуй позже"); return; }
    const r = await Eco.open(ch.id);
    if (r && !r.error) { const s = st(); s.opened = true; save(s); }
    if (!sec().hidden) main();
  }

  // ---------- задания ----------
  function task(k, date) {
    const T = DATA.days[k - 1].task, my = ++tid;
    inTask = true;
    const live = () => my === tid && !sec().hidden;
    const win = () => { if (!live()) return; inTask = false; light(date); };
    const head = (title) => { sec().innerHTML = top(esc(G(title))); bindBack(back); window.scrollTo(0, 0); };
    ({ lesson: tLesson, count: tCount, dreidel: tDreidel, bakery: tBakery, recipe: tRecipe, gelt: tGelt, story: tStory, greet: tGreet }[T.type] || tLesson)(T, head, win, live);
  }

  // 1. любая часть урока сегодня
  function tLesson(T, head, win) {
    head("Свеча 1");
    const done = typeof streakInfo === "function" && !!(streakInfo() || {}).todayDone;   // сегодня был урок (не Вордл и не свеча)
    sec().insertAdjacentHTML("beforeend", `<div class="hk-card">${done
      ? `<div class="hk-ok">✓ Сегодня ты уже ${G("{m:занимался}{f:занималась}")}!</div><button class="btn blue" id="hkWin">Зажечь свечу 🕯</button>`
      : `<p>Пройди <b>любую часть урока</b> — и возвращайся зажечь свечу. Карточка «Ханука» на главной напомнит.</p><button class="btn blue" id="hkLearn">К урокам ›</button>`}</div>`);
    const w = sec().querySelector("#hkWin"); if (w) w.onclick = win;
    const l = sec().querySelector("#hkLearn"); if (l) l.onclick = () => { tid++; inTask = false; if (typeof showPath === "function") showPath(); };
  }

  // 2. сколько свечей горит: ответ с נֵרוֹת (נֵר — мужской род: נֵר אֶחָד, שְׁנֵי נֵרוֹת, שְׁלוֹשָׁה נֵרוֹת… — T.candles)
  function tCount(T, head, win, live) {
    const C = T.candles || {};
    const rounds = shuffle([1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 3);
    let r = 0;
    const next = () => {
      if (!live()) return;
      if (r >= rounds.length) return win();
      const n = rounds[r], opts = shuffle([n].concat(shuffle([1, 2, 3, 4, 5, 6, 7, 8].filter(x => x !== n)).slice(0, 3)));
      head(T.title);
      sec().insertAdjacentHTML("beforeend", menorahHTML(n, "small") + `<p class="hk-hint">${esc(T.hint)} · ${r + 1} из ${rounds.length}</p>
        <div class="hk-opts">${opts.map(x => `<button class="hk-opt" data-n="${x}"><span dir="rtl">${esc(C[x].he)}</span><i class="tr">${esc(C[x].tr)}</i></button>`).join("")}</div>`);
      let busy = false;
      sec().querySelectorAll(".hk-opt").forEach(b => b.onclick = () => {
        if (busy) return; busy = true;
        const ok = +b.dataset.n === n;
        b.classList.add(ok ? "good" : "bad");
        say(C[b.dataset.n].he);
        if (typeof vibrate === "function") vibrate(ok ? "success" : "error");
        if (ok) { r++; setTimeout(next, 900); } else setTimeout(() => { if (live()) { b.classList.remove("bad"); busy = false; } }, 900);
      });
    };
    next();
  }

  // 3. волчок: выпала буква → какое слово фразы на неё начинается
  function tDreidel(T, head, win, live) {
    const FILE = { "נ": "nun", "ג": "gimel", "ה": "he", "פ": "pe" };
    const got = [];
    const bar = () => `<div class="hk-phrase" dir="rtl">${T.letters.map(x => `<span class="${got.includes(x.l) ? "on" : ""}">${got.includes(x.l) ? esc(x.he) : x.l + "…"}</span>`).join(" ")}</div>`;
    const spinView = () => {
      if (!live()) return;
      if (got.length >= T.letters.length) return finale();
      head(T.title);
      sec().insertAdjacentHTML("beforeend", bar() + `<div class="hk-dreidel"><img id="hkDr" src="${IMG}dreidel_${FILE[T.letters[0].l]}.webp" alt="Волчок"></div>
        <p class="hk-hint">На волчке 4 буквы — первые буквы фразы о чуде Хануки. Собери все!</p>
        <button class="btn blue" id="hkSpin">Крутить! 🌀</button>`);
      sec().querySelector("#hkSpin").onclick = () => {
        const left = T.letters.filter(x => !got.includes(x.l)), L = left[Math.floor(Math.random() * left.length)];
        const img = sec().querySelector("#hkDr"); img.parentNode.classList.add("spin");
        sec().querySelector("#hkSpin").disabled = true;
        let i = 0; const roll = setInterval(() => { if (!live()) return clearInterval(roll); img.src = IMG + "dreidel_" + FILE[T.letters[i++ % 4].l] + ".webp"; }, 140);
        setTimeout(() => { clearInterval(roll); if (!live()) return; img.src = IMG + "dreidel_" + FILE[L.l] + ".webp"; img.parentNode.classList.remove("spin"); ask(L); }, 1600);
      };
    };
    const ask = (L) => {
      sec().insertAdjacentHTML("beforeend", `<div class="hk-card"><b>Выпала буква «${L.l}»!</b> Какое слово начинается на неё?
        <div class="hk-opts">${shuffle(T.letters).map(x => `<button class="hk-opt" data-l="${x.l}"><span dir="rtl">${esc(x.he)}</span><i class="tr">${esc(x.tr)} — ${esc(x.ru)}</i></button>`).join("")}</div></div>`);
      const sp = sec().querySelector("#hkSpin"); if (sp) sp.remove();
      let busy = false;
      sec().querySelectorAll(".hk-opt").forEach(b => b.onclick = () => {
        if (busy) return; busy = true;
        const ok = b.dataset.l === L.l;
        b.classList.add(ok ? "good" : "bad");
        if (typeof vibrate === "function") vibrate(ok ? "success" : "error");
        if (ok) { say(L.he); got.push(L.l); setTimeout(spinView, 1000); }
        else setTimeout(() => { if (live()) { b.classList.remove("bad"); busy = false; } }, 800);
      });
    };
    const finale = () => {
      head(T.title);
      sec().insertAdjacentHTML("beforeend", bar() + `<div class="hk-card"><div class="hk-he" dir="rtl">${esc(T.phrase.he)}</div><div class="tr">${esc(T.phrase.tr)}</div>
        <div class="hk-ru">«${esc(T.phrase.ru)}»</div><small>В Израиле на волчке буква פ — פֹּה, «здесь». За границей вместо неё ש — שָׁם (шам), «там».</small>
        <button class="btn blue" id="hkWin">Зажечь свечу 🕯</button></div>`);
      say(T.phrase.he);
      sec().querySelector("#hkWin").onclick = win;
    };
    spinView();
  }

  // 4. пекарня: продавец спрашивает — отвечаешь (кнопкой или голосом)
  function tBakery(T, head, win, live) {
    let i = 0;
    const step = () => {
      if (!live()) return;
      if (i >= T.steps.length) return win();
      const S = T.steps[i], opts = shuffle(S.options);
      head(T.title);
      sec().insertAdjacentHTML("beforeend", `<div class="hk-scene"><img class="hk-bg" src="${IMG}bg_bakery.webp" alt="">
          ${typeof charImgHTML === "function" && window.HirbisChars && HirbisChars.has("seller") ? `<div class="hk-npc talking">${charImgHTML("seller")}</div>` : ""}
          <div class="hk-say"><div class="hk-he" dir="rtl">${esc(G(S.he))}</div><div class="tr">${esc(G(S.tr))}</div><div class="hk-ru">${esc(G(S.ru))}</div><button class="hk-spk sm" id="hkAgain">${SPK()}</button></div></div>
        <div class="hk-opts"${canMic() ? " hidden" : ""}>${opts.map((o, j) => `<button class="hk-opt" data-j="${j}"><span dir="rtl">${esc(G(o.he))}</span><i class="tr">${esc(G(o.tr))} — ${esc(G(o.ru))}</i></button>`).join("")}</div>
        ${canMic() ? `<button class="hk-mic wide" id="hkMic">🎤 Нажми и ответь</button>
          <div class="hk-alt"><button id="hkHint">💡 Подсказка</button><button id="hkNoMic">🙊 Не могу говорить</button></div>` : ""}<div class="hk-micres" id="hkMicRes"></div>`);
      say(S.he, "m");                                   // продавец пекарни — мужской голос (04.12 «голос по персонажу»)
      const npc = sec().querySelector(".hk-npc"); if (npc) setTimeout(() => npc.classList.remove("talking"), 1800);
      sec().querySelector("#hkAgain").onclick = () => say(S.he, "m");
      let busy = false;
      const pick = (j) => {
        if (busy || !live()) return;
        const o = opts[j], b = sec().querySelector(`.hk-opt[data-j="${j}"]`);
        busy = true;
        b.classList.add(o.ok ? "good" : "bad");
        if (typeof vibrate === "function") vibrate(o.ok ? "success" : "error");
        if (o.ok) { say(o.he); i++; setTimeout(step, 1400); }
        else { const r = sec().querySelector("#hkMicRes"); if (r) r.textContent = G(o.why || "Попробуй другой ответ"); setTimeout(() => { if (live()) { b.classList.remove("bad"); busy = false; } }, 1000); }
      };
      sec().querySelectorAll(".hk-opt").forEach(b => b.onclick = () => pick(+b.dataset.j));
      // с микрофоном (как в квестах) — отвечаешь сам; «💡» — сначала начало фразы, потом вся фраза; кнопки — после «🙊»
      // или если микрофон не работает (тогда «🙊» на сутки, как в квестах)
      const showOpts = () => { const o = sec().querySelector(".hk-opts"); if (o) o.hidden = false; ["#hkHint", "#hkMic", ".hk-alt"].forEach(q => { const e = sec().querySelector(q); if (e) e.remove(); }); };
      const mc = sec().querySelector("#hkMic");
      if (mc) mc.onclick = () => micCheck(mc, opts.map(o => o.he), sec().querySelector("#hkMicRes"), (j, err) => {
        if (j >= 0) pick(j);
        else if (err && err !== "no-speech") { store.set("nospeak_until", Date.now() + 864e5); showOpts(); }
      });
      const good = opts.find(o => o.ok), words = G(good.he).replace(/[,.!?]/g, "").split(" ");
      let hint = 0;
      const hn = sec().querySelector("#hkHint");
      if (hn) hn.onclick = () => {
        const out = sec().querySelector("#hkMicRes"); hint++;
        if (out) out.innerHTML = hint === 1 ? `💡 Начни так: <b dir="rtl">${esc(words[0])}…</b>`
          : `💡 Скажи: <b dir="rtl">${esc(G(good.he))}</b> <span class="tr">${esc(G(good.tr))}</span>`;
        if (hint >= 2) hn.remove();
      };
      const nm = sec().querySelector("#hkNoMic");
      if (nm) nm.onclick = () => { stopRec(); store.set("nospeak_until", Date.now() + 15 * 60e3); showOpts(); };
    };
    step();
  }

  // 5. рецепт: нажимай шаги по порядку
  function tRecipe(T, head, win, live) {
    head(T.title);
    const order = T.steps.map((_, i) => i), mix = shuffle(order);
    let k = 0;
    sec().insertAdjacentHTML("beforeend", `<div class="hk-recipe"><img src="${IMG}latkes_plate.webp" alt=""></div>
      <ol class="hk-done" id="hkDone"></ol><p class="hk-hint">Что делаем сначала? Нажимай по порядку.</p>
      <div class="hk-opts">${mix.map(i => `<button class="hk-opt" data-i="${i}"><span dir="rtl">${esc(T.steps[i].he)}</span><i class="tr">${esc(T.steps[i].tr)} — ${esc(T.steps[i].ru)}</i></button>`).join("")}</div>`);
    sec().querySelectorAll(".hk-opt").forEach(b => b.onclick = () => {
      if (!live() || b.disabled) return;
      const i = +b.dataset.i;
      if (i === k) {
        say(T.steps[i].he);
        b.disabled = true; b.classList.add("good");
        sec().querySelector("#hkDone").insertAdjacentHTML("beforeend", `<li><span dir="rtl">${esc(T.steps[i].he)}</span> <small>${esc(T.steps[i].ru)}</small></li>`);
        setTimeout(() => { if (live()) b.remove(); }, 400);
        if (++k >= T.steps.length) setTimeout(win, 1200);
      } else {
        b.classList.add("bad"); if (typeof vibrate === "function") vibrate("error");
        setTimeout(() => b.classList.remove("bad"), 600);
      }
    });
  }

  // 6. ханукальные деньги: сложи монеты
  function tGelt(T, head, win, live) {
    let r = 0;
    const next = () => {
      if (!live()) return;
      if (r >= T.rounds.length) return win();
      const R = T.rounds[r], keys = Object.keys(T.sums).map(Number).filter(x => x !== R.answer);
      const opts = shuffle([R.answer].concat(shuffle(keys).slice(0, 2)));
      head(T.title);
      sec().insertAdjacentHTML("beforeend", `<div class="hk-gelt"><img src="${IMG}gelt_bag.webp" alt="">
          <div class="hk-coins">${R.coins.map(c => `<span class="hk-coin">${c} ₪</span>`).join("")}</div></div>
        <p class="hk-hint">Сколько всего шекелей? · ${r + 1} из ${T.rounds.length}</p>
        <div class="hk-opts">${opts.map(x => `<button class="hk-opt" data-n="${x}"><span dir="rtl">${esc(T.sums[x].he)}</span><i class="tr">${esc(T.sums[x].tr)}</i></button>`).join("")}</div>`);
      let busy = false;
      sec().querySelectorAll(".hk-opt").forEach(b => b.onclick = () => {
        if (busy) return; busy = true;
        const ok = +b.dataset.n === R.answer;
        b.classList.add(ok ? "good" : "bad");
        say(T.sums[b.dataset.n].he);
        if (typeof vibrate === "function") vibrate(ok ? "success" : "error");
        if (ok) { r++; setTimeout(next, 1100); } else setTimeout(() => { if (live()) { b.classList.remove("bad"); busy = false; } }, 900);
      });
    };
    next();
  }

  // 7. история Хануки: 5 кадров + 2 вопроса
  function tStory(T, head, win, live) {
    let f = 0, q = 0;
    const frame = () => {
      if (!live()) return;
      if (f >= T.frames.length) return quiz();
      const F = T.frames[f];
      sec().innerHTML = `<div class="hk-story"><img class="hk-sbg" src="${IMG}${F.pic}.webp" alt="">
        <div class="hk-stop">${top("История Хануки")}<div class="hk-dots">${T.frames.map((_, i) => `<i class="${i <= f ? "on" : ""}"></i>`).join("")}</div></div>
        <div class="hk-cap"><p>${esc(F.ru)}</p><div class="hk-key"><span class="hk-he" dir="rtl">${esc(F.he)}</span><span class="tr">${esc(F.tr)}</span> — ${esc(F.hru)}
          <button class="hk-spk sm" id="hkKey">${SPK()}</button></div>
          <button class="btn blue" id="hkNext">${f < T.frames.length - 1 ? "Дальше ›" : "Понятно!"}</button></div></div>`;
      bindBack(back);
      sec().querySelector("#hkKey").onclick = () => say(F.he);
      sec().querySelector("#hkNext").onclick = () => { f++; frame(); };
    };
    const quiz = () => {
      if (!live()) return;
      if (q >= T.quiz.length) return win();
      const Q = T.quiz[q];
      head("Вопрос " + (q + 1) + " из " + T.quiz.length);
      sec().insertAdjacentHTML("beforeend", `<div class="hk-card"><b>${esc(Q.q)}</b></div><div class="hk-opts">${Q.options.map((o, i) => `<button class="hk-opt ru" data-i="${i}">${esc(o)}</button>`).join("")}</div>`);
      let busy = false;
      sec().querySelectorAll(".hk-opt").forEach(b => b.onclick = () => {
        if (busy) return; busy = true;
        const ok = +b.dataset.i === Q.ok;
        b.classList.add(ok ? "good" : "bad");
        if (typeof vibrate === "function") vibrate(ok ? "success" : "error");
        if (ok) { q++; setTimeout(quiz, 800); } else setTimeout(() => { if (live()) { b.classList.remove("bad"); busy = false; } }, 800);
      });
    };
    frame();
  }

  // 8. поздравление: сказать «חַג שָׂמֵחַ» + открытка другу
  function tGreet(T, head, win, live) {
    const w = DATA.days[7].word;
    head(T.title);
    sec().insertAdjacentHTML("beforeend", `<div class="hk-card"><img class="hk-gift" src="${IMG}gift.webp" alt="">
      <p>Так поздравляют в Израиле. Скажи вслух:</p>
      <div class="hk-he big" dir="rtl">${esc(w.he)}</div><div class="tr">${esc(w.tr)}</div><div class="hk-ru">${esc(w.ru)}</div>
      <button class="hk-spk" id="hkSpk">${SPK()}</button>
      ${canMic() ? `<button class="btn blue" id="hkMic">🎤 Сказать</button><button class="btn ghost" id="hkSaid">${G("{m:Сказал}{f:Сказала}")} без микрофона</button>`
        : `<button class="btn blue" id="hkSaid">${G("{m:Сказал}{f:Сказала}")} вслух ✓</button>`}
      <div class="hk-micres" id="hkMicRes"></div></div>`);
    sec().querySelector("#hkSpk").onclick = () => say(w.he);
    say(w.he);
    const done = () => {
      if (!live()) return;
      win();
      // открытка другу — по желанию, после свечи: своя карточка под карточкой дня
      const strip = sec().querySelector(".hk-strip"), day = strip && strip.nextElementSibling; if (!day) return;
      day.insertAdjacentHTML("afterend", `<div class="hk-card"><b>📨 Поздравь друзей!</b><small>Открытка «חַג חֲנוּכָּה שָׂמֵחַ» и ссылка на Hirbis</small><button class="btn ghost" id="hkShare">Отправить в Telegram</button></div>`);
      sec().querySelector("#hkShare").onclick = () => {
        const url = "https://t.me/share/url?url=" + encodeURIComponent("https://t.me/HIRBIS_APP_Bot?start=hanukkah") + "&text=" + encodeURIComponent(T.share);
        try { if (window.Telegram && Telegram.WebApp && Telegram.WebApp.openTelegramLink) Telegram.WebApp.openTelegramLink(url); else window.open(url, "_blank"); } catch (e) { window.open(url, "_blank"); }
      };
    };
    sec().querySelector("#hkSaid").onclick = done;
    const mc = sec().querySelector("#hkMic");
    if (mc) mc.onclick = () => micCheck(mc, [w.he], sec().querySelector("#hkMicRes"), (j) => { if (j === 0) setTimeout(done, 700); });
  }

  function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  window.HK = { open, back, paintCard, active, _setDay: (d) => { testDay = d; } };
  document.addEventListener("DOMContentLoaded", () => {
    const b = document.getElementById("go-hanukkah"); if (b) b.onclick = open;
    paintCard();
    const home = document.getElementById("home");
    if (home) new MutationObserver(() => { if (!home.hidden) paintCard(); }).observe(home, { attributes: true, attributeFilter: ["hidden"] });
  });
  if (document.readyState !== "loading") { const b = document.getElementById("go-hanukkah"); if (b) b.onclick = open; paintCard(); }
})();
