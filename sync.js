// =====================================================
// sync.js — АККАУНТ НА СЕРВЕРЕ
//  • Прогресс (серия, заморозки, уроки, очки, медали, герой) хранится на сервере Hirbis
//    и привязан к Telegram-аккаунту. Сменил телефон / перешёл в приложение — всё на месте.
//  • У каждого игрока есть ник (@ник). По нику админ находит игрока.
//  • Режим тестировщика + права админа на сервере → «🛠 Управление игроками».
//  Работает только внутри Telegram (там есть подпись initData). В обычном браузере — всё по-старому, на телефоне.
// =====================================================
(function () {
  // 07.12: два адреса ОДНОГО сервера. Основной — свой домен; старый sslip.io (у мобильных операторов часто не открывается) — запасной.
  // При запуске проверяем оба (пустой GET) и берём основной, если он отвечает. Сам запрос НИКОГДА не повторяем на втором адресе:
  // он мог дойти, и покупка или сообщение прошли бы дважды. После сбоя связи проверяем адреса заново — для следующих запросов.
  const HOSTS = ["https://api.hirbis.ru/hapi", "https://89-23-99-107.sslip.io/hapi"];
  let apiUrl = HOSTS[0], hostReady = Promise.resolve(), pickAt = 0;
  const ping = (u) => new Promise(res => {
    const t = setTimeout(() => res(false), 4000);
    fetch(u + "/", { cache: "no-store" }).then(r => { clearTimeout(t); res(r.ok); }, () => { clearTimeout(t); res(false); });
  });
  function pickHost() {
    pickAt = Date.now();
    const main = ping(HOSTS[0]), spare = ping(HOSTS[1]);
    hostReady = main.then(ok => ok ? HOSTS[0] : spare.then(ok2 => ok2 ? HOSTS[1] : apiUrl)).then(u => { apiUrl = u; });
  }
  const hostFail = () => { if (Date.now() - pickAt > 10000) pickHost(); };
  window.HHost = { url: () => apiUrl, ready: () => hostReady, fail: hostFail };   // friends.js берёт адрес отсюда
  const NOSYNC = ["testmode", "combo", "nolisten_until", "nospeak_until", "sync_ver", "sync_hash", "sync_ok", "sync_me", "sync_want", "adminmode", "allru", "autoplay", "plus", "eco", "eco_mock", "rig_on", "rig2", "lessonSave", "adm_list", "hk_test"];
  const P = "hirbis_";
  const tgApp = window.Telegram && window.Telegram.WebApp;
  const initData = tgApp && tgApp.initData;
  if (initData) pickHost();
  let me = lsGet("sync_me", null);       // { handle, admin, tg_id }
  let busy = false, again = false, timer = null, online = null, ecoT = null;

  function lsGet(k, d) { try { const v = localStorage.getItem(P + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch (e) {} }
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  // --- снимок прогресса: все ключи hirbis_*, кроме служебных ---
  function syncKeys() {
    try { return Object.keys(localStorage).filter(k => k.startsWith(P) && !NOSYNC.includes(k.slice(P.length))); } catch (e) { return []; }
  }
  function snapshot() { const o = {}; syncKeys().sort().forEach(k => { o[k.slice(P.length)] = localStorage.getItem(k); }); return o; }
  function hash(o) { const s = JSON.stringify(o); let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h + ":" + s.length; }
  function applyState(state, ver) {
    syncKeys().forEach(k => localStorage.removeItem(k));
    localStorage.removeItem(P + "lessonSave");             // прогресс пришёл с сервера (другой телефон, сброс, восстановление) — старая закладка урока не нужна
    Object.entries(state || {}).forEach(([k, v]) => { if (!NOSYNC.includes(k)) localStorage.setItem(P + k, v); });
    lsSet("sync_ver", ver); lsSet("sync_hash", hash(snapshot()));
  }

  // сессия админа (после входа по паролю), живёт 12 часов
  const admSess = () => { const a = lsGet("adminmode", null); return a && a.t && a.until * 1000 > Date.now() ? a.t : null; };
  async function api(path, body, keepalive) {
    const extra = path.startsWith("/admin/") ? { session: admSess() } : {};
    if (!keepalive) await hostReady;                         // приложение сворачивают — ждать нельзя, шлём сразу
    // 22.11: не ждать сервер дольше 15 с (иначе кнопки «Отправляю…» висят минутами, если VPS недоступен)
    const ctl = typeof AbortController === "function" && !keepalive ? new AbortController() : null;
    const tm = ctl ? setTimeout(() => ctl.abort(), 15000) : 0;
    let r, text;
    try {
      r = await fetch(apiUrl + path, { method: "POST", headers: { "Content-Type": "text/plain" }, keepalive: !!keepalive,
        body: JSON.stringify(Object.assign({ initData }, extra, body)), signal: ctl ? ctl.signal : undefined });
      text = await r.text();                                 // 07.12: и тело ответа — под тем же таймаутом (связь могла замереть посередине)
    } catch (e) { hostFail(); throw e; } finally { clearTimeout(tm); }
    if (!r.ok) {                                           // покажем настоящую причину (например, «нет прав»), а не «нет связи»
      let msg = "http " + r.status; try { const j = JSON.parse(text); if (j && j.error) msg = j.error; } catch (e) {}
      const er = new Error(msg); er.server = true; throw er;
    }
    const res = JSON.parse(text);
    if (res && res.error === "need_pin") {                  // сессия кончилась — просим пароль заново
      lsSet("adminmode", null); lsSet("adm_list", null);     // кэш списка игроков — только пока админ вошёл
      const sh = document.getElementById("syAdminSheet"); if (sh) sh.classList.remove("show");
      if (typeof showToast === "function") showToast("🔒 Введи пароль админа заново (⚙️)");
      throw new Error("need_pin");
    }
    return res;
  }

  function gotMe(res) {
    if (res.handle) { me = { handle: res.handle, nicks: res.nicks || [res.handle], nick_limit: res.nick_limit == null ? 3 : res.nick_limit, admin: !!res.admin, pin_set: !!res.pin_set, tg_id: res.tg_id }; lsSet("sync_me", me); }
    if (res.banned) showBan(res.banned);
    if (typeof res.plus_until === "number" && window.Plus) Plus.setUntil(res.plus_until);   // Hirbis Plus — срок знает только сервер
    if (res.notices && res.notices.length) showNotices(res.notices);
  }

  // --- 💬 ОТЗЫВ ТЕСТЕРА (22.11, бета): окно с полем → /hapi/feedback → админка «📝 Отзывы» + сообщение админу в Telegram ---
  function appVer() { if (window.APP_V) return window.APP_V; const s = document.querySelector('script[src*="app.js?v="]'); return s ? (s.getAttribute("src").split("v=")[1] || "") : ""; }
  function openFeedback(place) {
    if (!initData) { if (typeof showToast === "function") showToast("Отзыв можно отправить из приложения в Telegram"); return; }
    if (window.track) track("feedback_open");
    const box = sheet("syFeedback", `<div class="set-head"><b>💬 Отзыв о Hirbis</b><button class="set-x" id="syFbX">✕</button></div>
      <p class="sy-p">Это бета-версия — нам очень важно твоё мнение. Что понравилось? Что непонятно или сломалось? Пиши как есть 🙏</p>
      <textarea id="syFbText" class="sy-fb-text" maxlength="1500" rows="5" placeholder="Например: «в уроке 3 кнопка не нажималась» или «квест с шаурмой — огонь!»"></textarea>
      <button class="btn blue sy-wide" id="syFbSend">Отправить</button>`, true);
    const ta = box.querySelector("#syFbText");
    box.querySelector("#syFbX").onclick = () => box.classList.remove("show");
    setTimeout(() => { try { ta.focus(); } catch (e) {} }, 300);
    box.querySelector("#syFbSend").onclick = async () => {
      const text = ta.value.trim();
      if (text.length < 3) { showToast("Напиши хотя бы пару слов 🙂"); return; }
      const btn = box.querySelector("#syFbSend"); btn.disabled = true; btn.textContent = "Отправляю…";
      const tgp = tgApp ? (tgApp.platform || "") + " " + (tgApp.version || "") : "";
      const info = `v=${appVer()} · ${tgp.trim()} · ${window.innerWidth}×${window.innerHeight} · ${document.body.classList.contains("theme-dark") ? "тёмная" : "светлая"}`;
      let r = null;
      try { r = await api("/feedback", { text, place: String(place || ""), info }); } catch (e) {}
      if (!r || r.error) { btn.disabled = false; btn.textContent = "Отправить";
        showToast(r && r.error === "no_consent" ? "Сначала разреши сохранять прогресс (⚙️ → Аккаунт)" : r && r.error ? r.error : "Нет связи с сервером — попробуй ещё раз"); return; }
      box.classList.remove("show");
      if (typeof vibrate === "function") vibrate("success");
      showToast("Спасибо! Мы всё прочитаем 💛");
    };
  }
  window.openFeedback = openFeedback;
  const betaChip = document.getElementById("betaChip");
  if (betaChip) betaChip.onclick = () => openFeedback("главная");

  // --- 📬 уведомления от администрации (22.11): «к сожалению, твой ник передан…», «тебе подарили Plus» ---
  const noticeShown = new Set();
  function showNotices(list) {
    const fresh = list.filter(n => !noticeShown.has(n.id));
    if (!fresh.length) return;
    fresh.forEach(n => noticeShown.add(n.id));
    const old = document.getElementById("syNotice");
    const prev = old && old.classList.contains("show") ? JSON.parse(old.dataset.items || "[]") : [];
    const items = prev.concat(fresh);
    const sad = items.some(n => n.mood === "sad"), happy = items.every(n => n.mood === "happy");
    const box = sheet("syNotice", `<div class="sy-ntc-bird" id="syNtcBird"></div>
      <div class="set-head"><b>📬 Новости для тебя</b></div>
      ${items.map(n => `<div class="sy-ntc ${esc(n.mood)}"><div>${esc(n.text)}</div>${n.note ? `<div class="sy-ntc-note">💬 ${esc(n.note)}</div>` : ""}
        <span>${new Date(n.at * 1000).toLocaleString("ru-RU", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}</span></div>`).join("")}
      <button class="btn blue sy-wide" id="syNtcOk" data-close>Понятно</button>`);
    box.dataset.items = JSON.stringify(items);
    if (window.HAnim) HAnim.mascot(box.querySelector("#syNtcBird"), sad ? "sad" : happy ? "cheer" : "talk", { size: 80 });
    if (typeof vibrate === "function") vibrate(sad ? "warning" : "success");
    box.querySelector("#syNtcOk").onclick = async () => {
      box.classList.remove("show");
      try { await api("/notices/read", { ids: items.map(n => n.id) }); } catch (e) {}
    };
  }

  // --- главная функция: сверить прогресс с сервером ---
  async function sync(keepalive) {
    if (!initData || !lsGet("sync_ok", false)) return;
    if (busy) { again = true; return; }
    busy = true;
    try {
      const ver = lsGet("sync_ver", 0), snap = snapshot(), h = hash(snap);
      const changed = ver === 0 || h !== lsGet("sync_hash", "");
      const res = await api("/sync", { ver, state: changed ? snap : null, consent: true }, keepalive);
      online = true; gotMe(res);
      if (res.banned) return;
      const want = lsGet("sync_want", null);                 // ник, выбранный при знакомстве
      if (want) {
        try { const r2 = await api("/handle", { handle: want }); if (!r2.error) gotMe(r2); else if (typeof showToast === "function") showToast(r2.error + " — ник: @" + me.handle); } catch (e) {}
        try { localStorage.removeItem(P + "sync_want"); } catch (e) {}
      }
      if (res.state) {                              // на сервере новее — берём оттуда
        const same = hash(res.state) === h;
        applyState(res.state, res.ver);
        if (!same) { location.reload(); return; }
      } else if (res.ver) { lsSet("sync_ver", res.ver); if (changed) lsSet("sync_hash", h); }
      // прогресс сохранён на сервере → сундук за урок и 🥐 уже можно забирать (раньше /eco/me мог прийти до сохранения)
      if (changed && window.Eco && Eco.refresh) { clearTimeout(ecoT); ecoT = setTimeout(() => { try { Eco.refresh(); } catch (e) {} }, 300); }
    } catch (e) { online = false; }
    finally { busy = false; if (again) { again = false; schedule(); } }
  }
  function schedule() { clearTimeout(timer); timer = setTimeout(() => sync(), 2500); }

  // Каждое сохранение прогресса → через 2,5 сек отправляем на сервер
  if (typeof store !== "undefined") {
    const orig = store.set.bind(store);
    store.set = (k, v) => { orig(k, v); if (!NOSYNC.includes(k)) schedule(); };
  }
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") { clearTimeout(timer); sync(true); }
    else sync();
  });

  // --- согласие на хранение данных (152-ФЗ), один раз ---
  function sheet(id, html, closable) {
    let box = document.getElementById(id);
    if (!box) { box = document.createElement("div"); box.id = id; box.className = "sy-wrap"; document.body.appendChild(box); }
    box.innerHTML = `<div class="set-sheet">${html}</div>`;
    box.classList.add("show");
    if (closable) box.onclick = (e) => { if (e.target === box) box.classList.remove("show"); };
    return box;
  }
  function askConsent() {
    const box = sheet("syConsent", `<div class="set-head"><b>☁️ Сохраняем прогресс</b></div>
      <p class="sy-p">Чтобы твой прогресс не потерялся — при смене телефона и при переходе в будущее приложение Hirbis — мы храним его на нашем сервере в России.</p>
      <p class="sy-p">Что хранится: имя и ник из Telegram, Telegram ID, твой прогресс в уроках, серия и очки, а также технические данные для исправления ошибок: версия Telegram и устройства, размер экрана, ошибки приложения, какие уроки начаты и закончены. Мы не передаём эти данные третьим лицам.</p>
      <button class="btn blue sy-wide" id="syAgree">Согласен(на), сохранять</button>`);
    box.querySelector("#syAgree").onclick = () => { lsSet("sync_ok", true); box.classList.remove("show"); sync(); };
  }
  function showBan(b) {
    const until = b.until > 4.1e9 ? "навсегда" : "до " + new Date(b.until * 1000).toLocaleString("ru-RU", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
    const box = sheet("syBan", `<div class="set-head"><b>⛔ Аккаунт заблокирован</b></div>
      <p class="sy-p">Блокировка ${esc(until)}.</p>${b.reason ? `<p class="sy-p">Причина: ${esc(b.reason)}</p>` : ""}`);
    box.classList.add("sy-ban");
  }

  // --- блок «Аккаунт» в настройках: ники; «Режим админа» — только для админов ---
  const adminMode = () => !!(me && me.admin && admSess());
  function settingsHTML() {
    if (!initData) return "";
    const ok = lsGet("sync_ok", false);
    const status = !ok ? "Прогресс пока хранится только на этом телефоне"
      : online === false ? "⚠️ Нет связи с сервером — сохраним, когда появится" : "☁️ Прогресс сохраняется на сервере";
    const nicks = (me && me.nicks) || (me ? [me.handle] : []);
    const lim = me ? me.nick_limit : 3, unl = lim === -1;
    const canAdd = me && (unl || nicks.length < lim);
    return `<button class="btn ghost sy-wide sy-fb-open" id="syFbOpen">💬 Написать отзыв (бета)</button>
      <div class="set-title">Аккаунт</div>
      ${me ? `<div class="sy-nicks">${nicks.map(n => `<span class="sy-chip ${n === me.handle ? "main" : ""}" data-n="${esc(n)}">@${esc(n)}${n === me.handle ? " ⭐" : ""}</span>`).join("")}</div>
      <div class="set-note">⭐ — основной ник, его видят друзья. Ников: ${nicks.length} из ${unl ? "∞" : lim}. Нажми на ник, чтобы сделать основным или удалить.</div>
      <div id="syNickAct"></div>
      ${canAdd ? `<div class="set-test"><input id="syNickNew" maxlength="32" placeholder="ещё один ник" autocomplete="off" autocapitalize="off"><button class="btn blue" id="syNickAdd">Добавить</button></div>
        <div class="set-note">Только маленькие латинские буквы (a–z), цифры и _ — от 5 до 32 символов (короткие, 3–4 знака — по купону 🏷 из магазина). Ник уникальный: если его уже кто-то занял, взять его нельзя.</div>` : ""}` : `<div class="set-note">Ник появится, когда приложение свяжется с сервером.</div>`}
      <div class="set-note">${status}${!ok ? ` · <a href="#" id="syConsentOpen">включить</a>` : ""}</div>
      ${!(me && me.admin) ? `<div class="set-note sy-lost"><a href="#" id="syLost">Потерял старый Telegram? Войти в свой аккаунт</a> <span class="sy-lost-hint">(только если ты заранее настроил восстановление; если нет — напиши в поддержку @hirbis_support)</span></div><div id="syLostBox"></div>` : ""}
      ${me && me.admin ? `<div class="set-title">👑 Режим админа</div>
        ${!me.pin_set
          ? `<div class="set-note">Придумай пароль админа (любой длины). Без него админ-панель не откроется, даже с твоего телефона.</div>
             <div class="set-test"><input type="password" id="syPin1" placeholder="пароль" autocomplete="new-password"></div>
             <div class="set-test"><input type="password" id="syPin2" placeholder="ещё раз" autocomplete="new-password"><button class="btn blue" id="syPinSet">Сохранить</button></div>`
          : adminMode()
          ? `<div class="set-test"><span>👑 Включён: полный доступ к любому аккаунту</span><button class="btn ghost" id="syAdmOff">Выйти</button></div>
             <button class="btn blue sy-wide" id="syAdmin">👑 Админ-панель</button>
             <div class="set-note"><a href="#" id="syPinChange">Сменить пароль</a> · <a href="#" id="syRecSetup">🛟 Восстановление аккаунта</a></div><div id="syPinBox"></div>`
          : `<div class="set-test"><input type="password" id="syPin" placeholder="пароль админа" autocomplete="current-password"><button class="btn blue" id="syAdmOn">Войти</button></div>`}` : ""}`;
  }
  async function nickCall(path, handle, okText) {
    try {
      const res = await api(path, { handle });
      if (res.error) { showToast(res.error); return; }
      gotMe(res); if (okText) showToast(okText); openSettings();
    } catch (e) { showToast("Нет связи с сервером"); }
  }
  function settingsBind(box) {
    const fb = box.querySelector("#syFbOpen"); if (fb) fb.onclick = () => openFeedback("настройки");
    box.querySelectorAll(".sy-chip").forEach(ch => ch.onclick = () => {
      const n = ch.dataset.n, act = box.querySelector("#syNickAct");
      box.querySelectorAll(".sy-chip").forEach(x => x.classList.toggle("sel", x === ch));
      act.innerHTML = `<div class="set-test"><span>@${esc(n)}</span>
        ${n !== me.handle ? `<button class="btn blue" id="syMain">⭐ Основной</button>` : ""}
        ${(me.nicks || []).length > 1 ? `<button class="btn ghost" id="syDel">Удалить</button>` : ""}</div>`;
      const m = act.querySelector("#syMain"); if (m) m.onclick = () => nickCall("/nicks/main", n, "Основной ник: @" + n);
      const d = act.querySelector("#syDel");
      if (d) d.onclick = () => {
        if (!d.classList.contains("confirm")) { d.classList.add("confirm"); d.textContent = "Точно? Ник освободится"; return; }
        nickCall("/nicks/remove", n, "Ник @" + n + " удалён");
      };
    });
    const ni = box.querySelector("#syNickNew");
    if (ni) ni.oninput = () => { ni.value = ni.value.toLowerCase().replace(/[^a-z0-9_]/g, ""); };
    const add = box.querySelector("#syNickAdd");
    if (add) add.onclick = () => nickCall("/nicks/add", box.querySelector("#syNickNew").value, "Ник добавлен");
    const c = box.querySelector("#syConsentOpen"); if (c) c.onclick = (ev) => { ev.preventDefault(); askConsent(); };
    // пароль админа: задать / войти / выйти / сменить
    const call = async (path, body) => { try { return await api(path, body); } catch (e) { if (e.message !== "need_pin") showToast(e.server ? "Сервер: " + e.message : "Нет связи с сервером"); return null; } };
    const ps = box.querySelector("#syPinSet");
    if (ps) ps.onclick = async () => {
      const a = box.querySelector("#syPin1").value, b = box.querySelector("#syPin2").value;
      if (!a) { showToast("Введи пароль"); return; }
      if (a !== b) { showToast("Пароли не совпадают"); return; }
      const r = await call("/admin/pin/set", { pin: a }); if (!r) return;
      if (r.error) { showToast(r.error); return; }
      gotMe(r); const l = await call("/admin/login", { pin: a });
      if (l && l.session) lsSet("adminmode", { t: l.session, until: l.until });
      showToast("Пароль сохранён 🔐"); openSettings();
    };
    const on = box.querySelector("#syAdmOn");
    if (on) on.onclick = async () => {
      const r = await call("/admin/login", { pin: box.querySelector("#syPin").value }); if (!r) return;
      if (r.error) { showToast(r.error); vibrate("error"); return; }
      lsSet("adminmode", { t: r.session, until: r.until }); showToast("👑 Режим админа включён"); vibrate("success"); openSettings();
    };
    const pinIn = box.querySelector("#syPin"); if (pinIn) pinIn.onkeydown = (e) => { if (e.key === "Enter") on.click(); };
    const off = box.querySelector("#syAdmOff");
    if (off) off.onclick = async () => { await call("/admin/logout", { session: admSess() }); lsSet("adminmode", null); lsSet("adm_list", null); showToast("Режим админа выключен"); openSettings(); };
    // 🛟 Настройка восстановления (только админ, после входа по паролю)
    const rs = box.querySelector("#syRecSetup");
    if (rs) rs.onclick = async (ev) => {
      ev.preventDefault();
      const pb = box.querySelector("#syPinBox");
      const cur = await call("/admin/recovery/get", {});
      pb.innerHTML = `<div class="set-note">${cur && cur.set ? `✅ Восстановление настроено (юз @${esc(cur.user)}). Можно задать заново:` : "Если потеряешь Telegram — войдёшь в этот аккаунт с нового Telegram по этим трём данным. Запомни их!"}</div>
        <div class="set-test"><input id="syRecPhone" type="tel" placeholder="номер телефона, +7…" autocomplete="off"></div>
        <div class="set-test"><input id="syRecUser" placeholder="твой юз в Telegram (без @)" autocomplete="off" autocapitalize="off" value="${esc((cur && cur.user) || "")}"></div>
        <div class="set-test"><input id="syRecPass" type="password" placeholder="пароль восстановления" autocomplete="new-password"></div>
        <div class="set-test"><input id="syRecPass2" type="password" placeholder="пароль ещё раз" autocomplete="new-password"><button class="btn blue" id="syRecSave">Сохранить</button></div>`;
      pb.querySelector("#syRecSave").onclick = async () => {
        const pw = pb.querySelector("#syRecPass").value;
        if (pw !== pb.querySelector("#syRecPass2").value) { showToast("Пароли не совпадают"); return; }
        const r = await call("/admin/recovery/set", { phone: pb.querySelector("#syRecPhone").value, tg: pb.querySelector("#syRecUser").value, password: pw });
        if (!r) return;
        if (r.error) { showToast(r.error); return; }
        showToast("🛟 Восстановление настроено"); pb.innerHTML = `<div class="set-note">✅ Восстановление настроено (юз @${esc(r.user)}).</div>`;
      };
    };
    // Потерял Telegram: вход в свой аккаунт
    const lost = box.querySelector("#syLost");
    if (lost) lost.onclick = (ev) => {
      ev.preventDefault();
      const lb = box.querySelector("#syLostBox");
      lb.innerHTML = `<div class="set-note">Если ты заранее настроил восстановление — введи те же данные. Весь прогресс перейдёт на этот Telegram.</div>
        <div class="set-test"><input id="syLPhone" type="tel" placeholder="номер телефона" autocomplete="off"></div>
        <div class="set-test"><input id="syLUser" placeholder="старый юз в Telegram" autocomplete="off" autocapitalize="off"></div>
        <div class="set-test"><input id="syLPass" type="password" placeholder="пароль восстановления" autocomplete="current-password"><button class="btn blue" id="syLGo">Войти</button></div>`;
      lb.querySelector("#syLGo").onclick = async () => {
        let r;
        try { r = await api("/recover", { phone: lb.querySelector("#syLPhone").value, tg: lb.querySelector("#syLUser").value, password: lb.querySelector("#syLPass").value }); }
        catch (e) { showToast("Нет связи с сервером"); return; }
        if (r.error) { showToast(r.error); vibrate("error"); return; }
        // аккаунт перенесён: забираем прогресс с сервера заново
        lsSet("sync_ver", 0); lsSet("sync_hash", ""); lsSet("sync_ok", true); lsSet("adminmode", null); lsSet("adm_list", null);
        showToast("С возвращением, @" + r.handle + "! Загружаю прогресс…"); vibrate("success");
        syncKeys().forEach(k => localStorage.removeItem(k));
        setTimeout(() => location.reload(), 1200);
      };
    };
    const pc = box.querySelector("#syPinChange");
    if (pc) pc.onclick = (ev) => {
      ev.preventDefault();
      const pb = box.querySelector("#syPinBox");
      pb.innerHTML = `<div class="set-test"><input type="password" id="syPinOld" placeholder="старый"></div>
        <div class="set-test"><input type="password" id="syPinNew" placeholder="новый пароль"><button class="btn blue" id="syPinSave">Сменить</button></div>`;
      pb.querySelector("#syPinSave").onclick = async () => {
        const nw = pb.querySelector("#syPinNew").value;
        if (!nw) { showToast("Введи новый пароль"); return; }
        const r = await call("/admin/pin/set", { pin: nw, old: pb.querySelector("#syPinOld").value }); if (!r) return;
        if (r.error) { showToast(r.error); return; }
        const l = await call("/admin/login", { pin: nw });
        lsSet("adminmode", l && l.session ? { t: l.session, until: l.until } : null);
        showToast("Пароль изменён 🔐"); openSettings();
      };
    };
    const a = box.querySelector("#syAdmin");
    if (a) {
      a.onclick = () => openAdmin();
      // 01.12: настройки открыты в режиме админа — список игроков начинаем грузить заранее (к нажатию «Админ-панель» уже готов)
      if (admSess() && !(admPrefetch && Date.now() - admPrefetch.t < 30000)) {   // (настройки перерисовываются от каждого переключателя — не спамить)
        const p = api("/admin/list", { q: "" });
        p.catch(e => { if (e && e.message === "need_pin") { admPrefetch = null; if (typeof openSettings === "function") openSettings(); } });   // пароль устарел — настройки покажут вход
        admPrefetch = { t: Date.now(), p };
      }
    }
  }
  let admPrefetch = null;

  // --- 👑 АДМИН-ПАНЕЛЬ: любой аккаунт, все функции ---
  const dt = t => t ? new Date(t * 1000).toLocaleString("ru-RU", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "—";
  function openAdmin(handle) {
    const box = sheet("syAdminSheet", `<div class="set-head"><b>👑 Админ-панель</b><button class="set-x" id="syAx">✕</button></div>
      <div class="set-seg" id="syTabs"><button data-t="find" class="on">Игроки</button><button data-t="fb">📝 Отзывы</button><button data-t="err">🐞 Ошибки</button><button data-t="promo">🎟 Промокоды</button><button data-t="log">Журнал</button></div>
      <div class="set-test"><input id="syFind" placeholder="ник, имя или ID" autocomplete="off" autocapitalize="off"><button class="btn blue" id="syGo">Найти</button></div>
      <div id="syCard"></div>`, true);
    box.querySelector("#syAx").onclick = () => box.classList.remove("show");
    const card = box.querySelector("#syCard"), inp = box.querySelector("#syFind");
    const draw = (res, q, stale) => {
      card.innerHTML = `<div class="set-note">Всего игроков: <b>${res.total}</b>${q ? ` · найдено: ${res.players.length}` : " · все, сверху — кто заходил недавно"}${stale ? " · <i>обновляю…</i>" : ""}</div>` +
        res.players.map((x, i) => `<button class="sy-row" data-h="${esc(x.handle)}"><b>${q ? "" : (i + 1) + ". "}${esc(x.game_name || x.name || "без имени")}</b> @${esc(x.handle)}${x.admin ? " 👑" : ""}${x.banned ? " ⛔" : ""}
          <span>${x.tg_username ? "tg @" + esc(x.tg_username) + " · " : ""}был(а) ${dt(x.last_seen)} · 🔥 ${+x.streak || 0} · 📚 ${+x.done || 0} · ⭐ ${+x.points || 0}</span></button>`).join("");
      card.querySelectorAll(".sy-row").forEach(b => b.onclick = () => openPlayer(b.dataset.h));
    };
    let listSeq = 0;
    const list = async () => {
      const q = inp.value.trim().replace(/^@/, ""), my = ++listSeq;
      // 01.12 (владелец: «админка долго грузится»): весь список сразу из прошлого раза (и из запроса, начатого при открытии ⚙️), потом свежий
      const cached = !q && lsGet("adm_list", null);
      if (cached && cached.players) draw(cached, "", true); else card.innerHTML = `<p class="sy-p">Ищу…</p>`;
      try {
        const pre = !q && admPrefetch && Date.now() - admPrefetch.t < 30000 ? admPrefetch.p : null;   // уже грузится с открытия настроек
        admPrefetch = null;
        const res = await (pre || api("/admin/list", { q }));
        if (my !== listSeq) return;                                  // пока ждали, нажали другой поиск / вкладку
        if (res.error) { card.innerHTML = `<p class="sy-p">${esc(res.error)}</p>`; return; }
        if (!q) lsSet("adm_list", { total: res.total, players: res.players.slice(0, 200) });
        draw(res, q, false);
      } catch (e) {
        if (my !== listSeq) return;
        if (e && e.message === "need_pin") { box.classList.remove("show"); return; }        // пароль устарел — api() уже сказал «введи заново»
        if (cached && cached.players) { draw(cached, "", false); card.querySelector(".set-note").insertAdjacentHTML("beforeend", " · <i>нет связи — список с прошлого раза</i>"); }
        else card.innerHTML = `<p class="sy-p">Нет связи с сервером</p>`;
      }
    };
    const openPlayer = async (h) => {
      listSeq++;                                                     // список, который ещё грузится, не затрёт карточку игрока
      card.innerHTML = `<p class="sy-p">Открываю @${esc(h)}…</p>`;
      try { renderCard(box, await api("/admin/get", { handle: h }), list); } catch (e) { card.innerHTML = `<p class="sy-p">Нет связи с сервером</p>`; }
    };
    const log = async () => {
      card.innerHTML = `<p class="sy-p">Загружаю…</p>`;
      try {
        const res = await api("/admin/log", {});
        card.innerHTML = (res.log || []).map(x => `<div class="sy-log"><b>${dt(x.at)}</b> @${esc(x.admin)} → @${esc(x.target)}<span>${esc(x.what)}</span></div>`).join("") || `<p class="sy-p">Пока пусто</p>`;
      } catch (e) { card.innerHTML = `<p class="sy-p">Нет связи с сервером</p>`; }
    };
    // 📝 отзывы тестеров: новые сверху; «✓ Разобрано» убирает вниз; нажатие на ник — карточка игрока
    const feedbackList = async () => {
      card.innerHTML = `<p class="sy-p">Загружаю…</p>`;
      let res;
      try { res = await api("/admin/feedback/list", {}); } catch (e) { card.innerHTML = `<p class="sy-p">Нет связи с сервером</p>`; return; }
      if (res.error) { card.innerHTML = `<p class="sy-p">${esc(res.error)}</p>`; return; }
      card.innerHTML = `<div class="set-note">Новых отзывов: <b>${res.open}</b> · всего ${res.feedback.length}</div>` +
        (res.feedback.map(f => `<div class="sy-log ${f.done ? "sy-dead" : ""}"><b>${dt(f.at)}</b> <a href="#" class="sy-fb-who" data-h="${esc(f.handle || "")}">@${esc(f.handle || "?")}</a>${f.place ? " · " + esc(f.place) : ""}
          <span class="sy-fb-msg">${esc(f.text)}</span><span>${esc(f.info)}</span>
          <button class="btn ghost sy-prdel sy-fb-done" data-id="${f.id}" data-done="${f.done ? 0 : 1}">${f.done ? "Вернуть в новые" : "✓ Разобрано"}</button></div>`).join("") || `<p class="sy-p">Пока отзывов нет</p>`);
      card.querySelectorAll(".sy-fb-done").forEach(b => b.onclick = async () => {
        try { await api("/admin/feedback/done", { id: +b.dataset.id, done: b.dataset.done === "1" }); } catch (e) { showToast("Нет связи с сервером"); return; }
        feedbackList();
      });
      card.querySelectorAll(".sy-fb-who").forEach(a => a.onclick = (ev) => { ev.preventDefault(); if (a.dataset.h) openPlayer(a.dataset.h); });
    };
    // 🐞 ошибки приложения (telemetry.js) + сколько людей начинают/заканчивают/бросают уроки и квесты за 7 дней
    const EVN = { app_open: "Открыли приложение", lesson_start: "Начали урок", lesson_end: "Закончили урок", lesson_exit: "Бросили урок",
      quest_start: "Начали квест", quest_end: "Закончили квест", quest_exit: "Бросили квест", hearts_out: "Кончились ❤️",
      repeat_start: "«Повтори слова»", feedback_open: "Открыли отзыв" };
    const errorsTab = async () => {
      card.innerHTML = `<p class="sy-p">Загружаю…</p>`;
      let res;
      try { res = await api("/admin/errors", {}); } catch (e) { card.innerHTML = `<p class="sy-p">Нет связи с сервером</p>`; return; }
      if (res.error) { card.innerHTML = `<p class="sy-p">${esc(res.error)}</p>`; return; }
      const day = res.days[0];
      const stat = day ? Object.keys(EVN).filter(k => day.ev[k]).map(k => `<div class="sy-log"><b>${EVN[k]}</b> ${day.ev[k].n} раз · игроков: ${day.ev[k].users}</div>`).join("") : "";
      card.innerHTML = `<div class="set-title">Сегодня${day ? " (" + esc(day.day) + ")" : ""}</div>${stat || `<p class="sy-p">Событий пока нет</p>`}
        ${res.days.length > 1 ? `<div class="set-note">Прошлые дни: ${res.days.slice(1).map(d => `${esc(d.day.slice(5))} — уроков ${(d.ev.lesson_end || { n: 0 }).n}, игроков ${(d.ev.app_open || { users: 0 }).users}`).join(" · ")}</div>` : ""}
        ${res.exits.length ? `<div class="set-title">Чаще всего бросают (7 дней)</div><div class="set-note">${res.exits.map(x => `${esc(x.x)} — ${x.n}`).join(" · ")}</div>` : ""}
        <div class="set-title">Ошибки приложения · новых: ${res.open}</div>` +
        (res.errors.map(x => `<div class="sy-log ${x.done ? "sy-dead" : ""}"><b>${dt(x.last)}</b> ×${x.n} · игроков: ${x.users}${x.handle ? " · последний @" + esc(x.handle) : ""}
          <span class="sy-fb-msg">${esc(x.msg)}</span><span>${esc(x.src)}</span><span>${esc(x.info)}</span>
          <button class="btn ghost sy-prdel sy-er-done" data-sig="${esc(x.sig)}" data-done="${x.done ? 0 : 1}">${x.done ? "Вернуть в новые" : "✓ Разобрано"}</button></div>`).join("") || `<p class="sy-p">Ошибок нет 🎉</p>`);
      card.querySelectorAll(".sy-er-done").forEach(b => b.onclick = async () => {
        try { await api("/admin/errors/done", { sig: b.dataset.sig, done: b.dataset.done === "1" }); } catch (e) { showToast("Нет связи с сервером"); return; }
        errorsTab();
      });
    };
    // 🎟 промокоды Hirbis Plus: создать (скидка % или дни Plus), список, удалить
    const promos = async () => {
      card.innerHTML = `<p class="sy-p">Загружаю…</p>`;
      let res;
      try { res = await api("/admin/promo/list", {}); } catch (e) { card.innerHTML = `<p class="sy-p">Нет связи с сервером</p>`; return; }
      if (res.error) { card.innerHTML = `<p class="sy-p">${esc(res.error)}</p>`; return; }
      const now = Date.now() / 1000;
      card.innerHTML = `<div class="set-title">Новый промокод</div>
        <div class="set-seg" id="syPrKind"><button data-k="days" class="on">🎁 Дни Plus бесплатно</button><button data-k="discount">💸 Скидка %</button></div>
        <label class="sy-f"><span id="syPrValL">Сколько дней Plus</span><input type="number" min="1" id="syPrVal" value="30"></label>
        <label class="sy-f"><span>Код (пусто — придумаю сам)</span><input id="syPrCode" maxlength="32" placeholder="HIRBIS2027" autocapitalize="characters"></label>
        <label class="sy-f"><span>Сколько раз можно (0 — без ограничений)</span><input type="number" min="0" id="syPrMax" value="100"></label>
        <label class="sy-f"><span>Действует дней (0 — всегда)</span><input type="number" min="0" id="syPrDays" value="30"></label>
        <label class="sy-f"><span>Заметка для себя</span><input id="syPrNote" maxlength="100" placeholder="для блогера, для друзей…"></label>
        <button class="btn blue sy-wide" id="syPrMake">Создать промокод</button>
        <div class="set-note">Цена Plus: ${res.price} ⭐ за ${res.days} дней. Скидка 100% = бесплатно. Каждый игрок может применить код один раз.</div>
        <div class="set-title">Все промокоды (${res.promos.length})</div>
        ${res.promos.map(x => {
          const dead = (x.expires && x.expires < now) || (x.max_uses && x.used >= x.max_uses);
          return `<div class="sy-log ${dead ? "sy-dead" : ""}"><b>${esc(x.code)}</b> ${x.kind === "days" ? `🎁 ${x.value} дн. Plus` : `💸 −${x.value}%`}
            <span>использован ${x.used}${x.max_uses ? " из " + x.max_uses : ""} · ${x.expires ? "до " + dt(x.expires) : "бессрочно"}${x.note ? " · " + esc(x.note) : ""}${dead ? " · закончился" : ""}</span>
            <button class="btn ghost sy-prdel" data-c="${esc(x.code)}">Удалить</button></div>`;
        }).join("") || `<p class="sy-p">Пока нет</p>`}`;
      const kind = card.querySelector("#syPrKind");
      kind.onclick = (e) => {
        const b = e.target.closest("button"); if (!b) return;
        kind.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
        const d = b.dataset.k === "days";
        card.querySelector("#syPrValL").textContent = d ? "Сколько дней Plus" : "Скидка, % (100 — бесплатно)";
        card.querySelector("#syPrVal").value = d ? 30 : 50;
      };
      card.querySelector("#syPrMake").onclick = async () => {
        const body = { kind: kind.querySelector(".on").dataset.k, value: +card.querySelector("#syPrVal").value,
          code: card.querySelector("#syPrCode").value.trim(), max_uses: +card.querySelector("#syPrMax").value,
          days_valid: +card.querySelector("#syPrDays").value, note: card.querySelector("#syPrNote").value.trim() };
        let r; try { r = await api("/admin/promo/create", body); } catch (e) { showToast("Нет связи с сервером"); return; }
        if (r.error) { showToast(r.error); return; }
        showToast("Промокод " + r.promo.code + " создан 🎟");
        try { if (navigator.clipboard) await navigator.clipboard.writeText(r.promo.code); } catch (e) {}
        promos();
      };
      card.querySelectorAll(".sy-prdel").forEach(b => b.onclick = async () => {
        if (!b.classList.contains("confirm")) { b.classList.add("confirm"); b.textContent = "Точно?"; return; }
        try { await api("/admin/promo/delete", { code: b.dataset.c }); } catch (e) { showToast("Нет связи с сервером"); return; }
        promos();
      });
    };
    box.querySelector("#syTabs").onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return;
      listSeq++;                                                     // другая вкладка — запоздавший список её не затрёт
      box.querySelectorAll("#syTabs button").forEach(x => x.classList.toggle("on", x === b));
      b.dataset.t === "log" ? log() : b.dataset.t === "promo" ? promos() : b.dataset.t === "fb" ? feedbackList() : b.dataset.t === "err" ? errorsTab() : list();
    };
    box.querySelector("#syGo").onclick = list;
    inp.onkeydown = (e) => { if (e.key === "Enter") list(); };
    if (typeof handle === "string" && handle) openPlayer(handle); else list();
  }
  function renderCard(box, res, back) {
    const card = box.querySelector("#syCard");
    if (res.error && !res.player) { card.innerHTML = `<p class="sy-p">${esc(res.error)}</p>`; return; }
    if (res.error) showToast(res.error);
    const p = res.player, s = p.streak, now = Date.now() / 1000, prof = p.profile || {};
    const banned = p.banned_until > now, isMe = me && p.tg_id === me.tg_id;
    const lim = p.nick_limit_raw === -1 ? "inf" : String(p.nick_limit_raw == null ? 3 : p.nick_limit_raw);
    card.innerHTML = `<div class="sy-card">
      <button class="btn ghost" id="syBack">‹ Все игроки</button>
      <div class="sy-h">@${esc(p.handle)}${p.admin ? " 👑" : ""}${isMe ? " (это ты)" : ""}</div>
      <div class="sy-grid">
        <span>В игре</span><b>${esc(prof.name || "—")} ${prof.gender === "f" ? "♀" : prof.gender === "m" ? "♂" : ""}</b>
        <span>Telegram</span><b>${esc(p.name || "")} ${p.tg_username ? "@" + esc(p.tg_username) : ""}</b>
        <span>ID</span><b>${p.tg_id}</b>
        <span>С нами с</span><b>${dt(p.created)}</b>
        <span>Был(а)</span><b>${dt(p.last_seen)}</b>
        <span>Согласие</span><b>${p.consent ? "✓ " + dt(p.consent) : "—"}</b>
        <span>Уроков</span><b>${p.done} (⭐ ${p.perfect}) · квестов ${p.quests}</b>
        <span>Медали</span><b>${Object.values(p.medals || {}).map(esc).join(" ") || "—"}</b>
        <span>Очки</span><b>${p.points_total} (сегодня ${p.points_today})</b>
        <span>Серия</span><b>🔥 ${+s.count || 0} · лучшая ${+s.best || 0} · ❄️ ${+s.freezes || 0}</b>
        <span>Hirbis Plus</span><b>${p.plus_until > now ? "✨ до " + dt(p.plus_until) : "—"}</b>
        <span>Валюта</span><b>${p.eco ? `🥐 ${p.eco.bur} · 💎 ${p.eco.gems}` : "— (ещё не заходил в магазин)"}</b>
        <span>Статус</span><b>${banned ? "⛔ заблокирован " + (p.banned_until > 4.1e9 ? "навсегда" : "до " + dt(p.banned_until)) + (p.ban_reason ? " — " + esc(p.ban_reason) : "") : "✅ активен"}</b>
      </div>

      <div class="set-title">Прогресс</div>
      <label class="sy-f"><span>🔥 Серия, дней</span><input type="number" min="0" id="syCount" value="${+s.count || 0}"></label>
      <label class="sy-f"><span>🏆 Лучшая серия</span><input type="number" min="0" id="syBest" value="${+s.best || 0}"></label>
      <label class="sy-f"><span>❄️ Заморозки</span><input type="number" min="0" id="syFr" value="${+s.freezes || 0}"></label>
      <label class="sy-f"><span>➕ Добавить очков</span><input type="number" id="syPts" value="0"></label>
      <label class="sy-f"><span>🥐 Добавить бурекасов (минус — забрать)</span><input type="number" id="syBurAdd" value="0"></label>
      <label class="sy-f"><span>💎 Добавить хибриллиантов (минус — забрать)</span><input type="number" id="syGemAdd" value="0"></label>
      <label class="sy-f"><span>Имя в игре</span><input id="syName" value="${esc(prof.name || "")}" maxlength="20"></label>
      <div class="set-seg" id="syGender"><button data-g="m" class="${prof.gender === "m" ? "on" : ""}">Парень</button><button data-g="f" class="${prof.gender === "f" ? "on" : ""}">Девушка</button></div>

      <div class="set-title">Ники</div>
      <div class="sy-nicks">${p.nicks.map(n => `<span class="sy-chip ${n === p.handle ? "main" : ""}" data-n="${esc(n)}">@${esc(n)}${n === p.handle ? " ⭐" : ""}</span>`).join("")}</div>
      <div id="syANickAct"></div>
      <div class="set-test"><input id="syANick" maxlength="32" placeholder="дать ник" autocomplete="off" autocapitalize="off"><button class="btn blue" id="syANickAdd">Дать</button></div>
      <div class="set-note" id="syANickNote"></div>
      <label class="sy-f"><span>Лимит ников</span><select id="syLim">${["1", "2", "3", "5", "10", "inf"].map(v => `<option value="${v}" ${v === lim ? "selected" : ""}>${v === "inf" ? "∞ без ограничений" : v}</option>`).join("")}${["1", "2", "3", "5", "10", "inf"].includes(lim) ? "" : `<option selected value="${lim}">${lim}</option>`}</select></label>

      <div class="set-title">Блокировка</div>
      ${banned ? `<button class="btn ghost sy-wide" id="syUnban">Разблокировать</button>`
        : isMe ? `<div class="set-note">Себя заблокировать нельзя</div>`
        : `<div class="set-seg" id="syDays"><button data-d="1">1 день</button><button data-d="7" class="on">7 дней</button><button data-d="30">30 дней</button><button data-d="0">Навсегда</button></div>
        <div class="set-test"><input id="syReason" placeholder="Причина" maxlength="200"><button class="btn ghost" id="syBanGo">⛔ Заблок.</button></div>`}

      <div class="set-title">Hirbis Plus</div>
      <div class="set-seg" id="syPlus"><button data-d="7">+7 дней</button><button data-d="30">+30 дней</button><button data-d="365">+1 год</button>${p.plus_until > now ? `<button data-d="0">Снять</button>` : ""}</div>

      <div class="set-title">Права</div>
      ${isMe ? `<div class="set-note">Ты владелец 👑</div>` : `<button class="btn ghost sy-wide" id="syAdm">${p.admin ? "Снять права админа" : "👑 Сделать админом"}</button>`}

      <div class="set-title">📬 Сообщение игроку</div>
      <div class="set-test"><input id="syNote" maxlength="300" placeholder="Причина или пару слов (необязательно)"><button class="btn ghost" id="syNoteSend">Отправить</button></div>
      <div class="set-note">Игрок сам получит уведомление о каждом изменении (ник, Plus, валюта, сброс…) — в приложении и в Telegram. Этот текст добавится к уведомлению. «Отправить» — просто сообщение, без изменений.</div>

      <div class="set-title">Опасно</div>
      <button class="btn ghost sy-wide" id="syReset">Стереть прогресс игрока</button>
      <div class="sy-savebar" id="sySaveBar"><span id="syPendN">Нет изменений</span><button class="btn ghost" id="syCancel" hidden>Отменить</button><button class="btn blue" id="sySaveAll" disabled>💾 Сохранить</button></div>
    </div>`;
    // ВСЕ изменения копятся и уходят на сервер одной кнопкой «💾 Сохранить» внизу карточки
    const pend = {}, nickOps = [], labels = {};
    const confirm2 = (btn, text, fn) => () => { if (!btn.classList.contains("confirm")) { btn.classList.add("confirm"); btn.textContent = text; return; } fn(); };
    card.querySelector("#syBack").onclick = back;
    const gsel = card.querySelector("#syGender");
    const progressDiff = () => {
      const n = id => card.querySelector(id).value === "" ? null : +card.querySelector(id).value;
      const body = {}, st2 = {};
      if (n("#syCount") !== s.count) st2.count = n("#syCount");
      if (n("#syBest") !== s.best) st2.best = n("#syBest");
      if (n("#syFr") !== s.freezes) st2.freezes = n("#syFr");
      if (Object.keys(st2).length) body.streak = st2;
      if (n("#syPts")) body.addPoints = n("#syPts");
      if (n("#syBurAdd")) body.addBur = n("#syBurAdd");
      if (n("#syGemAdd")) body.addGems = n("#syGemAdd");
      const nm = card.querySelector("#syName").value.trim(), g = (gsel.querySelector(".on") || {}).dataset;
      const prf = {};
      if (nm && nm !== prof.name) prf.name = nm;
      if (g && g.g && g.g !== prof.gender) prf.gender = g.g;
      if (Object.keys(prf).length) body.profile = prf;
      return body;
    };
    const refresh = () => {
      const all = Object.assign(progressDiff(), pend);
      const list = [];
      if (all.streak) list.push("серия");
      if (all.addPoints) list.push("очки");
      if (all.addBur) list.push("🥐");
      if (all.addGems) list.push("💎");
      if (all.profile) list.push("имя/пол");
      Object.keys(labels).forEach(k => list.push(labels[k]));
      nickOps.forEach(o => list.push(o.label));
      const n = list.length;
      card.querySelector("#syPendN").innerHTML = n ? `Изменений: <b>${n}</b> — ${esc(list.join(", "))}` : "Нет изменений";
      card.querySelector("#sySaveAll").disabled = !n;
      card.querySelector("#syCancel").hidden = !n;
      card.querySelector("#sySaveBar").classList.toggle("dirty", !!n);
    };
    card.querySelectorAll("#syCount, #syBest, #syFr, #syPts, #syBurAdd, #syGemAdd, #syName").forEach(i => i.oninput = refresh);
    gsel.onclick = (e) => { const b = e.target.closest("button"); if (b) { gsel.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); refresh(); } };
    const mark = (btn, text) => { btn.classList.add("pending"); btn.textContent = text; };
    // ники
    card.querySelectorAll(".sy-chip").forEach(ch => ch.onclick = () => {
      const n = ch.dataset.n, act = card.querySelector("#syANickAct");
      act.innerHTML = `<div class="set-test"><span>@${esc(n)}</span>${n !== p.handle ? `<button class="btn blue" id="syAMain">⭐ Основной</button>` : ""}<button class="btn ghost" id="syADel">Забрать</button></div>`;
      const m = act.querySelector("#syAMain"); if (m) m.onclick = () => { nickOps.push({ nick: { action: "main", handle: n }, label: "основной @" + n }); mark(m, "✓ будет основным"); refresh(); };
      const d = act.querySelector("#syADel"); d.onclick = () => { nickOps.push({ nick: { action: "remove", handle: n }, label: "забрать @" + n }); ch.classList.add("gone"); mark(d, "✓ заберём"); refresh(); };
    });
    const addNickOp = (h, force, owner) => {
      nickOps.push({ nick: Object.assign({ action: "add", handle: h }, force ? { force: true } : {}), label: force ? `передать @${h} от @${owner}` : "дать @" + h });
      card.querySelector(".sy-nicks").insertAdjacentHTML("beforeend", `<span class="sy-chip new">+@${esc(h)}</span>`);
      card.querySelector("#syANick").value = ""; card.querySelector("#syANickNote").innerHTML = ""; refresh();
    };
    card.querySelector("#syANickAdd").onclick = async () => {
      const h = card.querySelector("#syANick").value.trim().replace(/^@/, "").toLowerCase();
      if (!h) return;
      if (nickOps.some(o => o.nick.handle === h)) { showToast("Этот ник уже в изменениях"); return; }
      const note = card.querySelector("#syANickNote");
      // свободен ли ник? если занят — показать, кем, и спросить
      let o = null;
      try { const r = await api("/admin/get", { handle: h }); o = r && r.player ? r.player : null; } catch (e) { showToast("Нет связи с сервером"); return; }
      if (!o) { addNickOp(h, false); return; }
      if (o.tg_id === p.tg_id) { showToast("Этот ник уже у этого игрока"); return; }
      const who = `${esc((o.profile && o.profile.name) || o.name || "без имени")} · основной ник @${esc(o.handle)}${o.tg_username ? ` · Telegram @${esc(o.tg_username)}` : ""} · ID ${o.tg_id}`;
      note.innerHTML = `<div class="sy-warn">⚠️ Ник <b>@${esc(h)}</b> занят: ${who}.<br>Уверен, что хочешь <b>забрать его и передать @${esc(p.handle)}</b>?
        <div class="sy-warn-btns"><button class="btn ghost" id="syForceNo">Нет</button><button class="btn blue" id="syForceYes">Да, передать</button></div></div>`;
      note.querySelector("#syForceNo").onclick = () => { note.innerHTML = ""; };
      note.querySelector("#syForceYes").onclick = () => addNickOp(h, true, o.handle);
    };
    card.querySelector("#syLim").onchange = (e) => { pend.nickLimit = e.target.value === "inf" ? "inf" : +e.target.value; labels.nickLimit = "лимит ников"; refresh(); };
    // Hirbis Plus: подарить дни / снять
    const pl = card.querySelector("#syPlus");
    pl.onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return;
      pl.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
      pend.plusDays = +b.dataset.d; labels.plus = +b.dataset.d ? "Plus +" + b.dataset.d + " дн." : "снять Plus"; refresh();
    };
    // бан, права, сброс
    const days = card.querySelector("#syDays");
    if (days) days.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; days.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); };
    const bg = card.querySelector("#syBanGo");
    if (bg) bg.onclick = () => { pend.ban = { days: +days.querySelector(".on").dataset.d, reason: card.querySelector("#syReason").value }; labels.ban = "блокировка"; mark(bg, "✓ заблок."); refresh(); };
    const ub = card.querySelector("#syUnban"); if (ub) ub.onclick = () => { pend.ban = null; labels.ban = "разблокировать"; mark(ub, "✓ разблокируем при сохранении"); refresh(); };
    const ad = card.querySelector("#syAdm");
    if (ad) ad.onclick = confirm2(ad, p.admin ? "Точно снять?" : "Точно дать полный доступ?", () => { pend.admin = !p.admin; labels.admin = p.admin ? "снять админа" : "сделать админом"; mark(ad, p.admin ? "✓ снимем права" : "✓ сделаем админом"); refresh(); });
    const rs = card.querySelector("#syReset");
    rs.onclick = confirm2(rs, "Точно стереть? Нажми ещё раз", () => { pend.resetProgress = true; labels.reset = "стереть прогресс"; mark(rs, "✓ сотрём при сохранении"); refresh(); });
    card.querySelector("#syCancel").onclick = () => renderCard(box, res, back);
    card.querySelector("#syNoteSend").onclick = async () => {
      const note = card.querySelector("#syNote").value.trim();
      if (!note) { showToast("Напиши сообщение"); return; }
      try { const r = await api("/admin/set", { handle: p.handle, noteOnly: true, note }); if (r.error) { showToast(r.error); return; } }
      catch (e) { showToast(e.server ? "Сервер: " + e.message : "Нет связи с сервером"); return; }
      card.querySelector("#syNote").value = ""; showToast("📬 Сообщение отправлено");
    };
    const saveBtn = card.querySelector("#sySaveAll");
    saveBtn.onclick = async () => {
      const first = Object.assign(progressDiff(), pend);
      const calls = [];
      if (Object.keys(first).length || !nickOps.length) calls.push(first);
      nickOps.forEach(o => calls.push({ nick: o.nick }));
      if (!calls.length || (calls.length === 1 && !Object.keys(calls[0]).length)) { showToast("Ничего не изменено"); return; }
      const note = card.querySelector("#syNote").value.trim();              // причина — добавится к уведомлению игроку
      if (note) calls.forEach(b => { if (Object.keys(b).length) b.note = note; });
      saveBtn.disabled = true; saveBtn.textContent = "Сохраняю…";
      let last = null; const errs = [];
      try {
        for (const body of calls) {
          if (!Object.keys(body).length) continue;
          last = await api("/admin/set", Object.assign({ handle: p.handle }, body));
          if (last.error) errs.push(last.error);
          if (last.player && last.player.handle) p.handle = last.player.handle;
        }
      } catch (e) { showToast(e.server ? "Сервер: " + e.message : "Нет связи с сервером"); saveBtn.disabled = false; saveBtn.textContent = "💾 Сохранить"; return; }
      if (last) renderCard(box, Object.assign({}, last, { error: errs.join(" · ") || null }), back);
      if (!errs.length) showToast("Сохранено ✓ Игрок увидит при следующем открытии");
    };
    refresh();
  }

  // --- «Начать сначала»: стираем и на сервере ---
  async function reset() {
    if (!initData || !lsGet("sync_ok", false)) return;
    try { const r = await api("/reset", {}); return r.ver; } catch (e) { return null; }
  }

  // --- для знакомства: проверить ник и запомнить выбор (согласие даётся кнопкой «Дальше») ---
  async function checkHandle(h) {
    try { return await api("/check", { handle: h }); } catch (e) { return { ok: true, offline: true }; }
  }
  function chooseHandle(h) { if (h) lsSet("sync_want", String(h).replace(/^@/, "").toLowerCase()); lsSet("sync_ok", true); sync(); }

  window.hirbisSync = { sync, reset, settingsHTML, settingsBind, openAdmin, checkHandle, chooseHandle, active: !!initData, me: () => me,
    api, gotMe };
  // окно согласия — только тем, кто уже играл (новички соглашаются на шаге «ник»)
  if (initData) {
    if (lsGet("sync_ok", false)) sync();
    else setTimeout(() => { if (typeof profile !== "undefined" && profile && !lsGet("sync_ok", false)) askConsent(); }, 800);
  }
})();
