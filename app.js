// =====================================================
// Логика приложения Hirbis.
// JavaScript похож на Python: переменные (let/const),
// функции (function), списки [ ], словари { }.
// =====================================================

// 22.11: значок «послушать» — свой рисованный динамик вместо эмодзи 🔊 (в шаблонах: ${SPK}). Цвет — от кнопки (currentColor).
window.SPK = `<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.2h3.2L12 5.3c.7-.5 1.6 0 1.6.8v11.8c0 .8-.9 1.3-1.6.8l-4.8-3.9H4c-.6 0-1-.4-1-1v-3.6c0-.6.4-1 1-1z" fill="currentColor"/><path d="M16.6 8.6a4.6 4.6 0 0 1 0 6.8M19 6.2a8 8 0 0 1 0 11.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;

// 3D-Хирби (chars.js) вместо нарисованного — подключаем до того, как главная нарисует Хирби
if (window.HirbisChars && HirbisChars.wrapMascot) HirbisChars.wrapMascot();

// --- Настройки (можно менять, ничего не ломая) ---
const COURSE_LANG   = "he";     // язык курса: he = иврит. Новый язык = новая папка content/<код>/
const AUTO_NEXT_MS  = 1100;     // через сколько миллисекунд после ВЕРНОГО ответа идти дальше (1000 = 1 сек)
const WRONG_AUTO    = false;    // true = после ошибки тоже идти дальше само, false = кнопка «Понятно»
const SOUND_ON      = true;     // звуки вкл/выкл

// Фразы похвалы. Берутся из «мешка» без повторов: пока не прозвучат все — ни одна не повторится
const PRAISE = [
  "Отлично!", "Верно!", "Супер!", "Так держать!", "Точно в цель!", "Красота!", "Блестяще!",
  "В яблочко!", "Ты в ударе!", "Идёшь как по маслу!", "Чётко!", "Без единой ошибки!", "Огонь!",
  "Ещё чуть-чуть — и заговоришь!", "Шикарно!", "Вот это да!", "Уверенно!", "Мастерски!",
  "Знаешь своё дело!", "Легко и красиво!", "Так и надо!", "Браво!",
  "Всё супер! סבבה", "Прекрасно! יופי", "Молодец! כל הכבוד", "Классно! אחלה"
];
let praiseBag = [];
function nextPraise() {
  if (!praiseBag.length) praiseBag = shuffle([...PRAISE]);
  return praiseBag.pop();
}

// --- Серия правильных ответов (огоньки) и очки ---
// 5 подряд — оранжевый огонёк, 10 — красный, 15 — фиолетовый. Чем ярче огонь, тем больше очков за ответ.
const FIRE = [
  { from: 0,  name: "",                    points: 10, outer: "#c9d3de", inner: "#eef2f6" },
  { from: 5,  name: "Огонь",               points: 15, outer: "#ff8a35", inner: "#ffd166" },
  { from: 10, name: "Огонь",               points: 20, outer: "#f0503a", inner: "#ffb23f" },
  { from: 15, name: "Огонь",               points: 30, outer: "#8b45f0", inner: "#e2c6ff" }
];
// Фиолетовый «Огонь 15х» можно получить только на контрольной (у такого урока в файле "exam": true)
function maxFire() { return lesson && lesson.exam ? 3 : 2; }
function fireLevel(c) { let l = 0; FIRE.forEach((f, i) => { if (c >= f.from && i <= maxFire()) l = i; }); return l; }

// Хранилище на устройстве (временно — потом перенесём на сервер, чтобы работало и в приложении)
// Уроки и сцены всегда берём свежими (GitHub Pages кэширует файлы на 10 минут)
const _fetch = window.fetch.bind(window);
// 23.11: звуки (audio/) и картинки (assets/) — из памяти телефона: их имена/версии и так меняются при обновлении
// (списки .json — всегда свежие: index.json озвучки и картинок меняются при обновлении)
// 03.12: свои .json (уроки, курс, списки) — ещё и копия в телефоне (pack.js): нет сети или ответа нет 5 с — берём копию
const offlineJson = (url, opts) => window.HPack && /^(content|assets)\/[^?#]*\.json(\?|#|$)/.test(String(url)) && !(opts && opts.method && opts.method !== "GET");
window.fetch = (url, opts) => {
  if (/\/audio\/|^assets\/|\/assets\//.test(String(url)) && !/\.json(\?|$)/.test(String(url))) return _fetch(url, opts);
  const p = _fetch(url, Object.assign({ cache: "no-cache" }, opts));
  if (!offlineJson(url, opts)) return p;
  return new Promise((res, rej) => {
    let done = false;
    const t = setTimeout(() => HPack.dataGet(url).then(c => { if (c && !done) { done = true; res(c); } }), 5000);
    p.then(r => {
      if (r.ok) HPack.dataPut(url, r.clone());
      if (!done) { done = true; clearTimeout(t); res(r); }
    }, e => {
      clearTimeout(t);
      HPack.dataGet(url).then(c => { if (done) return; done = true; c ? res(c) : rej(e); });
    });
  });
};

const store = {
  get(k, d) { try { const v = localStorage.getItem("hirbis_" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("hirbis_" + k, JSON.stringify(v)); } catch (e) {} }
};
function todayKey() { const d = new Date(); return "points_" + d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
let combo = 0;                          // серия правильных ответов подряд — считается внутри урока
let lessonPoints = 0;

// =====================================================
// НАСТРОЙКИ (⚙️ на дорожке уроков): тема, звуки, голос, музыка, вибрация, транскрипция
// =====================================================
const SET_DEFAULT = { theme: "auto", sfx: 80, voice: 100, music: 50, vibro: true, translit: null };
let settings = Object.assign({}, SET_DEFAULT, store.get("settings", {}));
function saveSettings() { store.set("settings", settings); applySettings(); }
// 22.11 (решение владельца): ТЁМНАЯ ТЕМА ВЫКЛЮЧЕНА на время беты — всегда светлая (картинки рисуются под светлый фон).
// Код тёмной темы (body.theme-dark в CSS) не удалён: вернуть — DARK_ON = true и снова показать пункт «Тема» в ⚙️.
const DARK_ON = false;
function applySettings() {
  const b = document.body;
  // «Как в Telegram»: тёмный Telegram → тоже тёмная тема (22.11, по критику — иначе правила body.theme-dark не срабатывали)
  const twa = window.Telegram && window.Telegram.WebApp;
  const tgDark = settings.theme === "auto" && twa && twa.initData && twa.colorScheme === "dark";
  const dark = DARK_ON && (settings.theme === "dark" || !!tgDark);
  b.classList.toggle("theme-dark", dark);
  b.classList.toggle("theme-light", !dark);      // theme-light задаёт свои цвета, чтобы тёмные цвета Telegram не просочились
  b.classList.toggle("no-tr", settings.translit === false);
  // шапка и фон самого Telegram — под цвет приложения (иначе в тёмном Telegram сверху чёрная полоса)
  if (twa && !dark) {
    try { if (typeof twa.setHeaderColor === "function") twa.setHeaderColor("#ffffff"); } catch (e) {}
    try { if (typeof twa.setBackgroundColor === "function") twa.setBackgroundColor("#ffffff"); } catch (e) {}
    try { if (typeof twa.setBottomBarColor === "function") twa.setBottomBarColor("#ffffff"); } catch (e) {}
  }
}

// --- Telegram ---
const tg = window.Telegram ? window.Telegram.WebApp : null;
if (tg) {
  tg.ready(); tg.expand();
  // свайп вниз не сворачивает приложение (мешал «Буквам по кругу» и перетаскиванию в играх)
  if (typeof tg.disableVerticalSwipes === "function") { try { tg.disableVerticalSwipes(); } catch (e) {} }
  // 27.11 (решение владельца): ПОЛНЫЙ ЭКРАН — только на телефоне (iOS / Android) и в Telegram 8.0+; на компьютере и в старых версиях — как раньше.
  // Сверху поверх приложения тогда висят кнопки Telegram («Закрыть», «⋯») и строка телефона (часы, батарея):
  // их высоту Telegram сообщает (safeAreaInset + contentSafeAreaInset) — кладём в CSS-переменные --tg-top / --tg-bottom,
  // а все верхние/нижние отступы приложения считаются через --safe-top / --safe-bottom (начало style.css).
  const tgInsets = () => {
    const full = !!tg.isFullscreen, s = tg.safeAreaInset || {}, c = tg.contentSafeAreaInset || {};
    const r = document.documentElement.style;
    r.setProperty("--tg-top", full ? ((s.top || 0) + (c.top || 0)) + "px" : "0px");
    r.setProperty("--tg-bottom", full ? ((s.bottom || 0) + (c.bottom || 0)) + "px" : "0px");
    document.documentElement.classList.toggle("tg-full", full);
  };
  const mobileTg = ["ios", "android"].includes(tg.platform);
  // отступы под кнопки Telegram — на ЛЮБОЙ платформе (полный экран может включить и BotFather: «Mode: Fullscreen», владелец 27.11)
  if (typeof tg.onEvent === "function") ["fullscreenChanged", "safeAreaChanged", "contentSafeAreaChanged", "viewportChanged"].forEach(ev => tg.onEvent(ev, tgInsets));
  tgInsets();
  // сами просим полный экран — только на телефоне
  if (mobileTg && typeof tg.isVersionAtLeast === "function" && tg.isVersionAtLeast("8.0") && typeof tg.requestFullscreen === "function") {
    try { if (!tg.isFullscreen) tg.requestFullscreen(); } catch (e) {}
  }
  if (typeof tg.onEvent === "function") tg.onEvent("themeChanged", () => applySettings());
}

// --- Состояние урока ---
let lesson = null;     // данные урока из JSON-файла
let step = 0;          // номер текущего задания
let mistakes = 0;      // сколько ошибок
let queue = [];        // очередь заданий (ошибочные добавляются в конец)

const screen   = document.getElementById("screen");
const bar      = document.getElementById("progress-bar");
const feedback = document.getElementById("feedback");
const flash    = document.getElementById("flash");
const homeView   = document.getElementById("home");
const lessonView = document.getElementById("lesson");
const toast      = document.getElementById("toast");
const comboBox   = document.getElementById("combo");
const milestone  = document.getElementById("milestone");
const todayBox   = document.getElementById("today");

// =====================================================
// ГЛАВНЫЙ ЭКРАН
// =====================================================

// Здороваемся по имени из Telegram
const user = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;

// =====================================================
// ПРОФИЛЬ И ЗНАКОМСТВО
// Пол важен: в иврите глаголы и прилагательные меняются в зависимости от того, кто говорит.
// От пола зависит и сюжет: парня встречает друг детства Давид, девушку — бывшая одноклассница Циля.
// =====================================================
let profile = store.get("profile", null);   // { name, gender: "m" | "f" }
const STORY = {
  m: { friend: "Давид", who: "твой друг детства Давид", met: "Он", ready: { he: "אני מוכן", tr: "ани мухан", ru: "я готов" } },
  f: { friend: "Циля", who: "твоя бывшая одноклассница Циля", met: "Она", ready: { he: "אני מוכנה", tr: "ани мухана", ru: "я готова" } }
};
const onboardView = document.getElementById("onboarding");

// Подставить форму для парня / девушки: «голод{m:ен}{f:на}» → «голоден» или «голодна»
function g(t) {
  if (!t) return t;
  const male = !profile || profile.gender !== "f";
  return t.replace(/\{m:([^}]*)\}/g, male ? "$1" : "").replace(/\{f:([^}]*)\}/g, male ? "" : "$1");
}
function friendName() { return profile && profile.gender === "f" ? "Циля" : "Давид"; }
const obStep = document.getElementById("ob-step");

function setGreeting() {
  const name = profile ? profile.name : (user ? user.first_name : "");
  document.getElementById("hello").textContent = name ? "Шалом, " + name + "!" : "Шалом!";
}

// первое слово до анкеты — только новичку (не при «Сменить имя» и не тому, кто его уже видел)
// (firstword.js в склейке ПОСЛЕ app.js — при первой отрисовке его ещё нет, поэтому сам файл проверяем только при нажатии)
const fwNeed = () => !profile && !store.get("firstWord", null);
// Keep the course, quests and progress keyed by their original IDs.
const studyGoals = {
  general: {
    title: "Иврит на каждый день", icon: "🏡", order: ["a1-1", "a1-3", "a1-2"],
    topics: ["Первая шаурма", "Новая квартира", "Поход в магазин"],
    first: "Научимся здороваться и вежливо отвечать продавцу."
  },
  travel: {
    title: "Для поездки", icon: "🚌", order: ["a1-4", "a1-6", "a1-1"],
    topics: ["Автобус и город", "Кафе и кофе", "Первая шаурма"],
    first: "В первом уроке выучим слова «автобус», «остановка» и «маршрут»."
  },
  work: {
    title: "Для работы", icon: "💼", order: ["a1-9", "a1-4", "a1-10"],
    topics: ["Работа", "Автобус и город", "Банк и почта"],
    first: "Сначала разберём слова «офис», «команда» и «совещание»."
  }
};
function inFirstTopics(id, count) {
  const match = /^(a1-\d+)-\d+$/.exec(id);
  if (!match) return false;
  const plan = store.get("studyPlan", null);
  const order = plan && Array.isArray(plan.order) ? plan.order : studyGoals.general.order;
  return order.slice(0, count).includes(match[1]);
}
function chooseStudyPlan(el, plan, finish) {
  const experience = [
    ["new", "С нуля", "Начнём с цифр и подсказок по чтению"],
    ["some", "Знаю несколько слов", "Сразу к теме, с подсказками по чтению"],
    ["reader", "Уже читаю на иврите", "Сразу к теме, без транскрипции"]
  ];
  const questions = [
    ["goal", "Зачем тебе иврит?", "От цели зависит порядок тем. То, что тебе пригодится, выучим в первую очередь.",
      Object.entries(studyGoals).map(([key, g]) => [key, g.title, g.topics.join(" · "), g.icon])],
    ["experience", "Что ты уже знаешь?", "Подберём начало курса. Транскрипцию можно изменить в настройках.", experience],
    ["source", "Откуда ты о нас знаешь?", "Твой ответ поможет нам найти новых учеников.",
      [["friend", "От друзей"], ["social", "Из соцсетей"], ["search", "Через поиск"], ["other", "Другой вариант"]]]
  ];
  function show(n) {
    const q = questions[n];
    const goal = studyGoals[plan.goal];
    el.classList.remove("slide-in");
    el.innerHTML = `<div class="study">
      <div class="study-head">${n ? '<button type="button" data-prev>‹ Назад</button>' : '<span>Первое слово ✓</span>'}
        <span>${q ? `Вопрос ${n + 1} из 3` : "Твой план"}</span></div>
      <h1 tabindex="-1" class="ob-title">${q ? q[1] : goal.title}</h1>
      <p class="ob-text">${q ? q[2] : goal.first}</p>
      ${q ? `<div class="study-choices">${q[3].map(([key, title, detail, icon]) => `
        <button type="button" class="study-option" data-choice="${key}" aria-pressed="${plan[q[0]] === key}">
          ${icon ? `<span aria-hidden="true">${icon}</span>` : ""}
          <span><b>${title}</b>${detail ? `<small>${detail}</small>` : ""}</span>
        </button>`).join("")}</div>
        ${q[0] === "source" ? '<button type="button" data-skip>Пропустить</button>' : ""}`
      : `<ol class="study-topics">${goal.topics.map(t => `<li>${t}</li>`).join("")}</ol>
         <p class="ob-text">${experience.find(row => row[0] === plan.experience)[2]}.</p>
         <button type="button" class="btn blue" data-accept>Мне подходит</button>
         <button type="button" data-change>Изменить цель</button>`}
    </div>`;
    el.querySelector("h1").focus({ preventScroll: true });
    window.scrollTo(0, 0);
    el.querySelectorAll("[data-choice]").forEach(b => b.onclick = () => {
      plan[q[0]] = b.dataset.choice;
      show(n + 1);
    });
    if (n) el.querySelector("[data-prev]").onclick = () => show(n - 1);
    const skip = el.querySelector("[data-skip]");
    if (skip) skip.onclick = () => { delete plan.source; show(n + 1); };
    if (!q) {
      el.querySelector("[data-accept]").onclick = finish;
      el.querySelector("[data-change]").onclick = () => show(0);
    }
  }
  show(0);
}
function showOnboarding() {
  homeView.hidden = true; lessonView.hidden = true; onboardView.hidden = false;
  // тот же живой Хирби, что и на главном экране: машет, улетает за гостинцами, скучает через 7 сек
  document.getElementById("ob-bird-slot").appendChild(document.getElementById("homeBird"));
  startHomeBird();
  let draft = { name: profile ? profile.name : (user ? user.first_name : ""), gender: profile ? profile.gender : null,
                avatar: profile ? profile.avatar : null, avatarGender: profile ? profile.gender : null };

  const plan = !profile && !store.get("studyPlan", null) ? {} : null;
  const askPlan = () => {
    const next = () => { i = 1; render(); };
    if (plan) chooseStudyPlan(obStep, plan, next); else next();
  };
  const steps = [
    // 1. Хирби здоровается. 04.12 (решение владельца): сначала первое слово (firstword.js), анкета — потом
    () => fwNeed() ? `
      <h1 class="ob-title">Шалом! Я Хирби 👋</h1>
      <p class="ob-text">Давай выучим первое слово! Потом ты выберешь цель, а я подберу порядок тем.</p>
      <button class="btn blue" data-next>Давай! 🚀</button>` : `
      <h1 class="ob-title">Шалом! Я Хирби 👋</h1>
      <p class="ob-text">Я удод — национальная птица Израиля. Научу тебя говорить на иврите. Сначала давай познакомимся!</p>
      <button class="btn blue" data-next>Привет, Хирби!</button>`,
    // 2. Имя и пол
    () => `
      ${store.get("firstWord", null) && !profile ? `<div class="fw-tag">✓ Первое слово выучено</div>` : ""}
      <h1 class="ob-title">Как тебя зовут?</h1>
      <input class="ob-input" id="ob-name" maxlength="20" placeholder="Твоё имя" value="${String(draft.name || "").replace(/[&"<>]/g, ch => ({ "&": "&amp;", '"': "&quot;", "<": "&lt;", ">": "&gt;" })[ch])}">
      <p class="ob-text small">В иврите слова меняются в зависимости от того, кто говорит. Я буду учить тебя твоей форме.</p>
      <div class="ob-gender">
        <button class="g-card ${draft.gender === "m" ? "on" : ""}" data-g="m"><span>🙋‍♂️</span>Я парень</button>
        <button class="g-card ${draft.gender === "f" ? "on" : ""}" data-g="f"><span>🙋‍♀️</span>Я девушка</button>
      </div>
      <button class="btn blue" data-next id="ob-go" ${draft.gender && draft.name ? "" : "disabled"}>Дальше</button>`,
    // 3. Ник (юз) — как @юзернейм в Telegram. Только внутри Telegram (нужен сервер)
    () => {
      const tgNick = user && user.username ? user.username : "";
      return `
      <h1 class="ob-title">Придумай ник</h1>
      <p class="ob-text small">По нику тебя найдут друзья — как @юзернейм в Telegram.</p>
      ${tgNick ? `<button class="btn ob-tg" id="ob-tgnick">✈️ Перенести из Telegram<small>@${tgNick.toLowerCase()}</small></button>
      <div class="ob-or">или придумай свой</div>` : ""}
      <label class="ob-nick"><span>@</span><input id="ob-nick" maxlength="32" placeholder="твой_ник" autocomplete="off" autocapitalize="off" spellcheck="false" value="${draft.nick || ""}"></label>
      <div class="ob-nick-st" id="ob-nick-st"></div>
      <p class="ob-text small ob-rule">Только маленькие латинские буквы (a–z), цифры и _ — от 5 до 32 символов. Ник уникальный: если его уже кто-то занял, взять его нельзя. 🛒 Скоро ники можно будет покупать и продавать на площадке внутри Hirbis.</p>
      <p class="ob-text small">Нажимая «Дальше», ты соглашаешься, что твой прогресс (и технические данные для исправления ошибок: устройство, экран, ошибки приложения, начатые и законченные уроки) хранится на нашем сервере в России — чтобы он не потерялся при смене телефона и перешёл в приложение Hirbis.</p>
      <button class="btn blue" data-next id="ob-go2" disabled>Дальше</button>`;
    },
    // 4. Завязка истории
    () => {
      const st = STORY[draft.gender];
      return `
      <div class="ob-hero">${HirbisAvatar.svg(draft.avatar, { hero: true })}</div>
      <h1 class="ob-title">Твоя история</h1>
      <p class="ob-text">В Израиле тебя встретит ${st.who}. Вместе вы потренируетесь говорить на иврите в разных ситуациях.</p>
      <p class="ob-text">Скажи вместе со мной!</p>
      <div class="ob-phrase"><div class="he" dir="rtl">${st.ready.he}</div><div class="tr2"><span class="tr">${st.ready.tr} — </span>«${st.ready.ru}»</div></div>
      <button class="btn blue" data-next>${draft.gender === "m" ? "Я готов!" : "Я готова!"}</button>`;
    }
  ];
  let i = 0;
  function render() {
    obStep.innerHTML = steps[i]();
    obStep.classList.remove("slide-in"); void obStep.offsetWidth; obStep.classList.add("slide-in");
    const nameInput = document.getElementById("ob-name");
    const go = document.getElementById("ob-go");
    const check = () => { if (go) go.disabled = !(draft.gender && draft.name.trim()); };
    if (nameInput) nameInput.oninput = () => { draft.name = nameInput.value; check(); };
    obStep.querySelectorAll(".g-card").forEach(c => c.onclick = () => {
      draft.gender = c.dataset.g;
      obStep.querySelectorAll(".g-card").forEach(x => x.classList.toggle("on", x === c));
      vibrate("success"); check();
    });
    // шаг «ник»: проверяем на сервере, свободен ли
    const nick = document.getElementById("ob-nick");
    if (nick) {
      const st = document.getElementById("ob-nick-st"), go2 = document.getElementById("ob-go2");
      let tmr = null, seq = 0;
      const test = async () => {
        const v = nick.value.trim().replace(/^@/, "").toLowerCase(); draft.nick = v; draft.nickOk = false; go2.disabled = true;
        if (!v) { st.textContent = ""; st.className = "ob-nick-st"; return; }
        if (!/^[a-z0-9_]{5,32}$/.test(v)) { st.textContent = "Нужно от 5 до 32 символов"; st.className = "ob-nick-st bad"; return; }
        st.textContent = "Проверяю…"; st.className = "ob-nick-st";
        const my = ++seq, r = await hirbisSync.checkHandle(v); if (my !== seq) return;
        if (r.ok) { st.textContent = r.offline ? "Проверим, когда появится связь" : `✓ @${v} свободен`; st.className = "ob-nick-st ok"; draft.nickOk = true; go2.disabled = false; }
        else { st.textContent = "✗ " + (r.error || "Ник занят"); st.className = "ob-nick-st bad"; }
      };
      nick.oninput = () => { nick.value = nick.value.toLowerCase().replace(/[^a-z0-9_]/g, ""); clearTimeout(tmr); tmr = setTimeout(test, 400); };
      const tgb = document.getElementById("ob-tgnick");
      if (tgb) tgb.onclick = () => { nick.value = user.username.toLowerCase(); vibrate("success"); test(); };
      if (nick.value) test();
    }
    const next = obStep.querySelector("[data-next]");
    next.onclick = () => {
      const S_NICK = 2, S_STORY = 3;
      if (i === S_STORY) speak(STORY[draft.gender].ready.he, { voice: draft.gender === "f" ? "f" : "m" });   // профиля ещё нет — голос по выбранному полу
      if (i === S_NICK) { if (!draft.nickOk) return; hirbisSync.chooseHandle(draft.nick); i = S_STORY; render(); return; }
      if (i === 0) {
        if (fwNeed() && window.FirstWord) FirstWord.run(obStep, askPlan);
        else askPlan();
        return;
      }
      if (i === 1) {                                   // после имени и пола — создаём героя
        const base = draft.avatar && draft.avatarGender === draft.gender ? draft.avatar : HirbisAvatar.defaults(draft.gender);
        stopHomeBird();
        (HirbisAvatar.pickHero || HirbisAvatar.openEditor)(base, cfg => {   // 23.11: выбор готового героя (конструктор — по кнопке внутри)
          draft.avatar = cfg; draft.avatarGender = draft.gender;
          onboardView.hidden = false; startHomeBird();
          // ник спрашиваем только в Telegram и только у тех, кто ещё не выбрал
          const needNick = window.hirbisSync && hirbisSync.active && !store.get("sync_ok", false);
          i = needNick ? 2 : 3; render();
        });
        return;
      }
      if (i < steps.length - 1) { i++; render(); return; }
      homeView.insertBefore(document.getElementById("homeBird"), homeView.firstChild);
      profile = { name: draft.name.trim(), gender: draft.gender, avatar: draft.avatar };
      if (plan) {
        store.set("studyPlan", { ...plan, order: studyGoals[plan.goal].order });
        settings.translit = plan.experience !== "reader";
        saveSettings();
      }
      store.set("profile", profile);
      onboardView.hidden = true;
      setGreeting();
      updateHeroCard();
      showHome();
      if (window.showTutorial && !store.get("tutorSeen", false)) setTimeout(() => showTutorial(), 400);   // обучение — сразу после знакомства
    };
  }
  render();
}

updateToday();
document.getElementById("reset-profile").onclick = showOnboarding;
// «Начать сначала»: стереть весь прогресс (с подтверждением).
async function resetAll() {
  // прогресс хранится и на сервере — стираем и там (согласие и ник остаются)
  const ver = window.hirbisSync ? await hirbisSync.reset() : null;
  const keep = ["hirbis_sync_ok", "hirbis_sync_me"].concat(ver ? [] : ["hirbis_sync_ver"]);
  try { Object.keys(localStorage).filter(k => k.startsWith("hirbis_") && !keep.includes(k)).forEach(k => localStorage.removeItem(k)); } catch (e) {}
  if (ver) try { localStorage.setItem("hirbis_sync_ver", JSON.stringify(ver)); } catch (e) {}
  // перезапуск с «чистого листа» (адрес с меткой времени, чтобы ничего не взялось из кэша)
  location.replace(location.pathname + "?reset=" + Date.now() + location.hash);
}
document.getElementById("reset-all").onclick = (e) => {
  const b = e.currentTarget;
  vibrate("warning");
  // В Telegram — родное окошко «Да / Отмена»
  if (tg && tg.showConfirm && tg.initData) {
    tg.showConfirm("Начать сначала? Весь прогресс, очки и герой сотрутся.", ok => { if (ok) resetAll(); });
    return;
  }
  // В обычном браузере — второе нажатие
  if (!b.classList.contains("confirm")) {
    b.classList.add("confirm"); b.textContent = "Точно? Всё сотрётся. Нажми ещё раз";
    clearTimeout(b.t); b.t = setTimeout(() => { b.classList.remove("confirm"); b.textContent = "Начать сначала"; }, 4000);
    return;
  }
  resetAll();
};

// «Мой герой» — открыть конструктор аватара
function myAvatar() { return (profile && profile.avatar) || HirbisAvatar.defaults(profile ? profile.gender : "m"); }
function updateHeroCard() { document.getElementById("heroIcon").innerHTML = HirbisAvatar.svg(myAvatar(), { view: "head" }); }
updateHeroCard();
document.getElementById("go-hero").onclick = () => {
  stopHomeBird();
  (HirbisAvatar.pickHero || HirbisAvatar.openEditor)(myAvatar(), cfg => {   // 23.11: «Выбери героя» (конструктор — кнопкой внутри)
    if (profile) { profile.avatar = cfg; store.set("profile", profile); }
    updateHeroCard(); showHome();
  });
};

// =====================================================
// УДОД НА ГЛАВНОМ ЭКРАНЕ: машет крылом, улетает и прилетает с подарком,
// а если человек долго ничего не делает — «Чего так долго думаешь?» и улетает
// =====================================================
const rig = document.getElementById("rig");
const bubble = document.getElementById("bubble");
const carry = document.getElementById("carry");
// Гостинцы нарисованы в стиле Хирби: assets/gift-<имя>.png
const GIFTS = ["fig", "passion", "pita", "shawarma", "olive"];   // инжир, маракуйя, пита, шаурма, оливка
const IDLE_MS = 7000;         // через сколько миллисекунд без действий удод «скучает» (7000 = 7 сек)
const IDLE_AGAIN_MS = 25000;  // если человек так и не нажал ничего — повторить не раньше, чем через 25 сек
let birdBusy = false, idleTimer = null, waveTimer = null, tripTimer = null;
// Новый живой Хирби (anim.js): рисуется кодом вместо двух картинок. Если anim.js не загрузился — остаются картинки.
let homeM = null;
if (window.HAnim) {
  rig.querySelectorAll("img").forEach(i => { i.style.display = "none"; });
  const slot = document.createElement("div"); slot.className = "hb-slot";
  rig.insertBefore(slot, carry);
  homeM = HAnim.mascot(slot, "idle", { size: 170 });
}

function birdWave() {
  if (birdBusy) return;
  if (homeM) { homeM.set("wave", { size: 170 }); clearTimeout(birdWave.t); birdWave.t = setTimeout(() => { if (homeM.mood === "wave") homeM.set("idle", { size: 170 }); }, 2300); return; }
  rig.classList.remove("waving"); void rig.offsetWidth; rig.classList.add("waving");
}
function say(text, ms = 2600) {
  bubble.textContent = text;
  bubble.classList.add("show");
  if (homeM) homeM.talk(Math.min(ms, 1600));          // клюв «говорит»
  clearTimeout(say.t); say.t = setTimeout(() => bubble.classList.remove("show"), ms);
}
// Улететь и вернуться (с подарком в лапках или без)
function birdTrip(withGift, awayMs = 2500, onBack) {
  if (birdBusy) return;
  birdBusy = true;
  rig.className = "bird-rig flap fly-away";
  setTimeout(() => {
    carry.innerHTML = withGift ? `<img src="assets/gift-${random(GIFTS)}.png" alt="">` : "";
    rig.className = "bird-rig flap fly-in";
    setTimeout(() => {
      rig.className = "bird-rig";
      birdBusy = false;
      if (withGift) {                                   // кладёт подарок на землю
        carry.classList.add("drop");
        setTimeout(() => { carry.classList.remove("drop"); carry.innerHTML = ""; }, 1600);
      }
      if (onBack) onBack();
    }, 1200);
  }, 1100 + awayMs);
}
function resetIdle() { clearTimeout(idleTimer); idleTimer = setTimeout(onIdle, IDLE_MS); }
function onIdle() {
  if (!birdOnScreen() || birdBusy) { resetIdle(); return; }
  say("Чего так долго думаешь? 🤔", 2200);
  setTimeout(() => birdTrip(true, 3000, () => say("Я вернулся! Давай учиться? 😉", 2600)), 2200);
  clearTimeout(idleTimer); idleTimer = setTimeout(onIdle, IDLE_AGAIN_MS);
}
function startHomeBird() {
  stopHomeBird();
  setTimeout(birdWave, 1400);
  waveTimer = setInterval(birdWave, 5000);                                         // машет каждые 5 сек
  tripTimer = setInterval(() => { if (Math.random() < 0.5) birdTrip(true); }, 17000); // иногда летает за подарком
  resetIdle();
}
function stopHomeBird() { clearInterval(waveTimer); clearInterval(tripTimer); clearTimeout(idleTimer); }
["pointerdown", "touchstart", "keydown", "scroll"].forEach(ev =>
  document.addEventListener(ev, () => { if (birdOnScreen()) resetIdle(); }, { passive: true }));
function birdOnScreen() { return !homeView.hidden || !onboardView.hidden; }
rig.onclick = () => {                                    // если нажать на удода
  birdWave();
  say(random(["Шалом! 👋", "Погнали учиться!", "Я удод, кстати 🙂", "Ой, щекотно!", "יאללה! Поехали!"]), 1800);
};
// Первый запуск — знакомство, иначе сразу главный экран
setGreeting();
if (!profile) showOnboarding(); else {
  startHomeBird();
  // тем, кто уже играл до появления обучения, — показать один раз
  if (!store.get("tutorSeen", false)) setTimeout(() => { if (window.showTutorial && !document.getElementById("home").hidden) showTutorial(); }, 1200);
  else setTimeout(offerResume, 700);                                // недоигранный урок (перезагрузка/закрыли Telegram) — предложить продолжить
}

// «Основное обучение» → открыть урок
document.getElementById("go-learn").onclick = () => showPath();

// Алфавит — отдельный раздел (alphabet.js задаёт window.openAlphabet)
document.getElementById("home-settings").onclick = () => openSettings();
document.getElementById("go-alphabet").onclick = () => {
  if (typeof window.openAlphabet !== "function") { showToast("Алфавит загружается… попробуй ещё раз"); return; }
  stopHomeBird();
  if (!document.getElementById("alphabetCss")) {         // стили алфавита — только когда открыли алфавит
    const l = document.createElement("link");
    l.id = "alphabetCss"; l.rel = "stylesheet"; l.href = "alphabet.css?v=" + (window.ALPHABET_V || Date.now());
    document.head.appendChild(l);
  }
  document.querySelectorAll("body > section").forEach(sec => sec.hidden = sec.id !== "alphabet");
  if (tg && tg.BackButton) tg.BackButton.show();
  window.openAlphabet(document.getElementById("alphabet"));
};

// Карточки «Скоро» → короткое сообщение
document.querySelectorAll(".card.soon").forEach(card => {
  card.onclick = () => {
    showToast(card.dataset.soon + " — скоро появится ✨");
    vibrate("warning");
  };
});

function showHome() {
  hideFeedback();
  if (typeof closeStage === "function") closeStage();
  document.querySelectorAll("body > section").forEach(sec => sec.hidden = sec.id !== "home");
  homeView.classList.remove("slide-in"); void homeView.offsetWidth; homeView.classList.add("slide-in");
  if (tg && tg.BackButton) tg.BackButton.hide();
  updateToday();
  startHomeBird();
}

function updateToday() {
  const pts = store.get(todayKey(), 0);
  const medals = store.get("medals", {});
  const icons = { gold: "🥇", silver: "🥈", bronze: "🥉" };
  const list = Object.keys(medals).map(ch => `<span class="h-medal" title="Глава ${ch}">${icons[medals[ch]]}<small>${ch}</small></span>`).join("");
  const sk = typeof streakInfo === "function" ? streakInfo() : null;
  todayBox.innerHTML = (sk ? `<button class="h-streak${sk.todayDone ? " lit" : ""}" id="hStreak">🔥 <b>${sk.count}</b> ${daysWord(sk.count)}${sk.freezes ? ` <span class="h-ice">❄️${sk.freezes}</span>` : ""}</button>` : "") +
    (pts > 0 ? `${flameSVG(fireLevel(combo))}<span>Сегодня: <b>${pts}</b> очков</span>` : "") +
    (list ? `<span class="h-medals">Медали: ${list}</span>` : "");
  const hs = document.getElementById("hStreak");
  if (hs) hs.onclick = () => openStreak();
}

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

// ---------- «НАЗАД» (01.12, отзыв владельца: в полном экране из настроек не выйти — сверху была «Закрыть» и закрывала приложение) ----------
// Сначала закрывается верхнее окно поверх экрана, потом — экран. Кнопка Telegram показывает «Назад», пока есть куда возвращаться,
// а на экранах без своей кнопки есть видимая «‹ Назад» (.hb-back) — она зовёт ту же goBack().
// Окна в порядке «что лежит выше — первым». Согласие, бан, сундук, обучение — не закрываем (у них нет ✕ по смыслу).
// (видимость окна = класс .show; при закрытии он снимается сразу, а само окно удаляется через 0,25 с; .p-pop — окошко частей урока, ищем по наличию)
const BACK_SHEETS = ["#frChat.show", "#syAdminSheet.show", "#syFeedback.show", "#syNotice.show", "#frProfile.show", "#plusSheet.show",
  "#streakSheet.show", "#settings.show", "#mgNeed.show", "#ptSheet.show", "#tmTopSheet.show", "#wdHow.show", "#resumeSheet.show", ".p-pop"];
function sheetShown(el) { const cs = getComputedStyle(el); return cs.display !== "none" && cs.visibility !== "hidden"; }
function topSheet() { for (const sel of BACK_SHEETS) { const el = document.querySelector(sel); if (el && sheetShown(el)) return el; } return null; }
function closeTopSheet() {
  const el = topSheet(); if (!el) return false;
  const x = el.querySelector("#chBack, #frBack, .set-x, .set-back, .pl-x, [data-close]");   // родная кнопка окна — с её уборкой
  if (x) x.click();
  else if (el.classList.contains("show") && el.id !== "settings" && el.id !== "streakSheet") { el.classList.remove("show"); setTimeout(() => { if (!el.classList.contains("show")) el.remove(); }, 250); }
  else if (el.classList.contains("show")) el.classList.remove("show");
  else el.remove();
  return true;
}
// Telegram: «Назад», когда не на главной или открыто окно; на главной без окон — «Закрыть»
function syncBack() {
  syncBack.raf = 0;
  if (!tg || !tg.BackButton || (tg.isVersionAtLeast && !tg.isVersionAtLeast("6.1"))) return;   // вне Telegram кнопки нет (без сотен предупреждений в консоли)
  // на знакомстве (первый запуск) «Назад» нет — иначе новичок попал бы на главную без профиля
  const need = (homeView.hidden && onboardView.hidden) || !!topSheet() || !!document.querySelector("#heroPick, #tipSheet, .wm-sheet");
  const now = typeof tg.BackButton.isVisible === "boolean" ? tg.BackButton.isVisible : syncBack.last;   // что сейчас на самом деле (её трогают и другие файлы)
  if (need !== now) { need ? tg.BackButton.show() : tg.BackButton.hide(); }
  syncBack.last = need;
}
new MutationObserver(() => { if (!syncBack.raf) syncBack.raf = requestAnimationFrame(syncBack); })
  .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden"] });

// Урок и квест → к дорожке уровня; остальное → на главный. Другие разделы (minigames.js) слушают событие "hirbis:back".
function goBack() {
  syncBack.last = undefined;   // после перехода кнопка Telegram пересчитается
  if (closeTopSheet()) return;                                       // окно поверх экрана — закрыть только его
  // в алфавите «Назад» сначала обрабатывает сам раздел (например, из урока — к списку уроков)
  if (!document.getElementById("alphabet").hidden && typeof window.alphabetBack === "function" && window.alphabetBack()) return;
  // открытые окна «Точно выйти?» / «Сердечки кончились» закрываем — иначе висят поверх дорожки (и выход посчитался бы дважды)
  const tipW = document.getElementById("tipSheet");                 // «💡 Совет» перед уроком: закрыть и остаться на дорожке (урок не начинается)
  if (tipW) { tipW.remove(); return; }
  if (!document.getElementById("quest").hidden && window.q2AskExit && q2AskExit()) return;   // новый квест: сначала «Выйти из квеста?»
  if (!document.getElementById("quest").hidden && window.q2Hush) q2Hush();   // новый квест: голос и микрофон — стоп
  if (window.cardMicStop) { try { cardMicStop(); } catch (e) {} }       // 🎤 на карточке «Новое слово» мог ещё слушать
  const csW = document.getElementById("csPlay");                    // кат-сцена (cutscene.js): закрыть, квест не начинать
  if (csW) { if (csW._stop) csW._stop(); csW.remove(); return; }
  const hpW = document.getElementById("heroPick");                  // «Выбери героя»: закрыть без выбора
  if (hpW) { hpW.remove(); if (!homeView.hidden) startHomeBird(); return; }   // (в знакомстве останется тот же шаг — «Дальше» откроет выбор снова)
  if (!onboardView.hidden) return;                                   // знакомство не прерываем «Назад»
  // 01.12 (тестер): кнопка Telegram посреди урока — сначала «Точно выйти?», как ✕; второе «Назад» — выход
  const exClose = document.getElementById("exClose");
  if (!lessonView.hidden && lesson && step < queue.length && !document.getElementById("exAsk") && exClose && !lesson.review && !lesson.practice) { exClose.click(); return; }
  ["exAsk", "hOut", "q2Ask"].forEach(id => { const w = document.getElementById(id); if (w) w.remove(); });
  document.querySelectorAll(".wm-sheet").forEach(w => { w.remove(); if (w._done) w._done(); });   // окно «Какие слова запомнил?»
  // статистика: «Назад» посреди урока/квеста — значит бросил (telemetry.js)
  if (window.track) {
    if (!lessonView.hidden && lesson && step < queue.length) track("lesson_exit", lessonTag(lesson));
    else if (!document.getElementById("quest").hidden && typeof quest !== "undefined" && quest && !quest._ended) track("quest_exit", quest.id);
  }
  if (!lessonView.hidden || !document.getElementById("quest").hidden) showPath();
  else if (!document.getElementById("numbers").hidden && window.Numbers) Numbers.leave();   // «Цифры» — шаг 0 дорожки: назад на дорожку
  else if (!document.getElementById("hanukkah").hidden && window.HK) HK.back();            // ивент «Ханука»: из задания — к ханукие
  else showHome();
  window.dispatchEvent(new Event("hirbis:back"));                   // minigames.js: из игры — обратно в список игр
}
window.goBack = goBack;
if (tg && tg.BackButton) tg.BackButton.onClick(goBack);

// =====================================================
// УРОК
// =====================================================

// Человечек на картинках к словам = герой главы (глава 1: Давид / Циля). Пишется в course.json: "hero": {"m": "...", "f": "..."}
function setIconHero(lessonId) {
  const ch = course && course.chapters.find(c => c.levels.some(l => (l.lessons || []).includes(lessonId)));
  const hero = ch && ch.hero;
  window.iconHero = hero ? hero[profile && profile.gender === "f" ? "f" : "m"] : null;
}

// --- 1. Загружаем урок из файла и начинаем ---
function startLesson(id) {
  // уроки повторения собираются на лету (review.js)
  if (typeof id === "string" && id.startsWith("rev-") && window.startReview) { const m = id.match(/^rev-(.+)-(\d+)$/); if (m) { startReview(m[1], +m[2] - 1); return; } }
  if (typeof id === "string" && id.startsWith("gate-") && window.startGate) { startGate(id.slice(5)); return; }   // повторение после уровня (review.js)
  const given = typeof id === "object" && id ? id : null;
  if (given) id = given.id;
  // сердечки кончились — урок не начинаем (тренировка и повторение — можно)
  // (части «знакомство» 0–1 сердечки не тратят — туда пускаем и с нулём)
  // 23.11: уроки уровней 1–3 (новички) сердечки не тратят — туда пускаем и с нулём
  if (window.Hearts && !(given && (given.practice || given.review)) && !(Hearts.freeId && Hearts.freeId(id)) && Hearts.n() <= 0) { Hearts.outModal(); return; }
  stopHomeBird();
  document.querySelectorAll("body > section").forEach(sec => sec.hidden = sec.id !== "lesson");
  if (tg && tg.BackButton) tg.BackButton.show();
  step = 0; mistakes = 0; lessonPoints = 0;
  combo = 0; store.set("combo", 0);      // каждый урок — новая серия
  bar.style.width = "0%";
  bar.classList.remove("hot", "max", "run");
  updateCombo(false);
  if (window.showLoading) showLoading(screen, "Готовим урок"); else screen.textContent = "Загрузка…";
  setIconHero(id);

  (given ? Promise.resolve(JSON.parse(JSON.stringify(given))) : fetch(`content/${COURSE_LANG}/lessons/${id}.json`).then(response => response.json()))
    .then(data => {
      // тексты «в роде игрока» — звучат его голосом, остальное — голосом ведущего (defaultVoice); считаем до g(), пока видны {m:}/{f:}
      if (!data._gv) data._gv = genderedTexts([...(data.words || []), ...(data.phrases || [])]);
      // слова и названия — в форме игрока (парень / девушка)
      data.title = g(data.title);
      data.words = data.words.map(w => Object.assign({}, w, { he: g(w.he), tr: g(w.tr), ru: g(w.ru) }));
      // _raw — исходник с {m:}{f:}: карточка «Новая фраза» показывает обе формы (03.12, мама-тестер)
      data.phrases = (data.phrases || []).map(w => Object.assign({}, w, { he: g(w.he), tr: g(w.tr), ru: g(w.ru), _raw: w._raw || (/\{[mf]:/.test(w.he + w.ru + (w.tr || "")) ? { he: w.he, tr: w.tr, ru: w.ru } : undefined) }));
      lesson = data;
      queue = window.WordMarks ? WordMarks.plan(lesson, lesson.exercises) : [...lesson.exercises];
      if (!queue.length && (lesson.practice || lesson.review || lesson.exam)) {
        lessonSaveClear(); showPath(); showToast("Нет доступных заданий для повторения"); return;
      }
      if (window.track) track("lesson_start", lessonTag(lesson));     // статистика для админки (telemetry.js)
      if (window.Hearts) Hearts.render();
      // 03.12: все звуки и картинки урока — в память телефона ДО первого задания (не дольше 6 с), дальше сеть не нужна
      const my = lesson;
      // ведущий части выбирается ДО загрузки звуков: слова урока говорит его голос (defaultVoice) — их и качаем заранее
      if (!lesson._friend && typeof lessonFriendHTML === "function") lessonFriendHTML();
      const ready = window.HPack ? HPack.prepare(lesson, queue, screen, () => lesson === my && !lessonView.hidden)
        : Promise.resolve(ttsPreload(lesson.words.map(w => w.he).concat(lesson.phrases.map(p => p.he))));
      ready.then(() => { if (lesson === my && !lessonView.hidden) askTranslit(showStep); });
    })
    .catch(() => { screen.textContent = "Не удалось загрузить урок 😕"; });
}

// ---------- ЗАКЛАДКА В УРОКЕ (01.12, отзыв: «обновил страницу — урок слетает») ----------
// На каждом задании место в уроке пишется в store "lessonSave" (только на этом телефоне — ключ в NOSYNC sync.js).
// Вышел из урока сам (экран урока скрыт кодом) или урок закончен — закладка стирается. Перезагрузка/закрытие Telegram
// экран не скрывает — закладка остаётся, и на главной появляется «Продолжить урок?» (живёт 12 часов).
const RESUME_MS = 12 * 3600 * 1000;
function lessonSaveNow(at) {
  if (at == null) at = step;
  if (!lesson || lessonView.hidden) return;
  if (at >= queue.length) { lessonSaveClear(); return; }            // ответ на последнее задание — продолжать нечего
  if (!lesson._friend && typeof lessonFriendHTML === "function") lessonFriendHTML();   // ведущий выбран до закладки — после перезагрузки тот же
  store.set("lessonSave", { t: Date.now(), v: 1, lesson, queue, step: at, mistakes, lessonPoints, combo });
}
function lessonSaveClear() { try { localStorage.removeItem("hirbis_lessonSave"); } catch (e) {} }
new MutationObserver(() => { if (lessonView.hidden) lessonSaveClear(); }).observe(lessonView, { attributes: true, attributeFilter: ["hidden"] });
function resumeLesson(s) {
  const L = s.lesson;   // сердечки кончились — как при обычном старте урока (тренировка, повторение и уровни 1–3 — можно)
  if (window.Hearts && !(L.practice || L.review) && !(Hearts.freeId && Hearts.freeId(L.id)) && Hearts.n() <= 0) { Hearts.outModal(); return; }
  stopHomeBird();
  document.querySelectorAll("body > section").forEach(sec => sec.hidden = sec.id !== "lesson");
  lesson = s.lesson; queue = s.queue; step = s.step; mistakes = s.mistakes || 0; lessonPoints = s.lessonPoints || 0;
  combo = s.combo || 0; store.set("combo", combo);
  bar.classList.remove("hot", "max", "run"); updateCombo(false);
  setIconHero(lesson.id);
  if (window.HPack) HPack.background(lesson, queue);
  else ttsPreload(lesson.words.map(w => w.he).concat((lesson.phrases || []).map(p => p.he)));
  if (window.Hearts) Hearts.render();
  if (window.track) track("lesson_start", lessonTag(lesson));       // (для админки продолжение = начало урока: отдельного события сервер не знает)
  showStep();
}
function offerResume() {
  const s = store.get("lessonSave", null);
  if (!s || s.v !== 1 || !s.lesson || !Array.isArray(s.queue) || Date.now() - s.t > RESUME_MS || !(s.step < s.queue.length)) { lessonSaveClear(); return; }
  if (homeView.hidden || document.querySelector(".tu, #heroPick, #resumeSheet")) return;   // не поверх обучения и знакомства
  const esc = (x) => String(x == null ? "" : x).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const part = s.lesson.partsTotal ? ` · часть ${(s.lesson.part || 0) + 1} из ${s.lesson.partsTotal}` : "";
  const w = document.createElement("div");
  w.className = "tip-wrap"; w.id = "resumeSheet";
  w.innerHTML = `<div class="tip-card"><div class="tip-badge">📌 ${g("Ты не закончил{m:}{f:а} урок")}</div>
    <h3>${esc(s.lesson.title || "Урок")}</h3><p>Задание ${s.step + 1} из ${s.queue.length}${part}. Продолжим с того же места?</p>
    <button class="btn blue tip-go" type="button" id="resGo">Продолжить</button>
    <button class="btn ghost" type="button" id="resNo" data-close style="margin-top:8px;width:100%">Не сейчас</button></div>`;
  document.body.appendChild(w);
  requestAnimationFrame(() => w.classList.add("show"));
  let used = false;                                                 // двойное нажатие не запустит урок дважды
  const close = () => { used = true; w.style.pointerEvents = "none"; w.classList.remove("show"); setTimeout(() => w.remove(), 250); };
  w.querySelector("#resGo").onclick = () => { if (used) return; close(); resumeLesson(s); };
  w.querySelector("#resNo").onclick = () => { if (used) return; close(); lessonSaveClear(); };
}

// метка урока для статистики: «a1-1-3.p2» (урок и часть), «practice», «repeat», «exam-a1»
function lessonTag(l) { return l ? String(l.id) + (l.part != null ? ".p" + (l.part + 1) : "") : ""; }

// --- 2. Показываем текущее задание (с плавной сменой) ---
function showStep() {
  if (lessonView.hidden) return;                                     // ушли из урока, а таймер ещё сработал
  document.body.classList.add("in-lesson");                          // место снизу под кнопку «ПРОВЕРИТЬ» (без :has — для старых телефонов)
  if (window.WordMarks && step < queue.length) {
    const tail = WordMarks.plan(lesson, queue.slice(step), step === 0);
    queue.splice(step, queue.length - step, ...tail);
  }
  bar.style.width = (step / Math.max(queue.length, 1) * 100) + "%";

  if (step >= queue.length) { showFinish(); return; }

  const ex = queue[step];
  lessonSaveNow();                                                   // закладка: перезагрузка не сбросит урок
  document.querySelectorAll(".ex-bottom").forEach(e => e.remove());
  screen.classList.toggle("ex", ex.type !== "card" && ex.type !== "phrase_card");   // раскладка задания: кнопки внизу, «ПРОВЕРИТЬ»
  if (ex.type === "card" && window.showWordCard) showWordCard(ex);   // новое слово: карточка (cards.js)
  else if (ex.type === "phrase_card") { if (window.showPhraseCard) showPhraseCard(ex); else goNext(); }   // новая фраза (cards.js)
  else if (ex.type === "choose_translation") showChooseTranslation(ex);
  else if (ex.type === "choose_hebrew") showChooseHebrew(ex);
  else if (ex.type === "listen") { if (noListen()) showChooseTranslation(ex); else showListen(ex); }
  else if (ex.type === "build_phrase") showBuildPhrase(ex);
  else if (ex.type === "match_pairs") showMatchPairs(ex);
  else if (ex.type === "blitz") showBlitz(ex);
  else { step++; showStep(); return; }       // незнакомый тип — пропускаем

  // анимация появления
  screen.classList.remove("slide-out");
  screen.classList.add("slide-in");
}

// Перейти к следующему заданию: старое уезжает, новое въезжает
function goNext() {
  hideFeedback();
  if (window.Hearts && Hearts.out()) { Hearts.outModal(); return; }   // сердечки кончились посреди урока
  screen.classList.remove("slide-in");
  screen.classList.add("slide-out");
  setTimeout(() => { step++; showStep(); }, 250);
}

// --- Мини-игра «Выбери перевод» ---
// --- Друг-ведущий: Давид (или Циля) стоит и задаёт вопросы ---
const ASK_TR = [                       // «что значит слово на иврите?»
  "Что значит это слово?", "Как это перевести?", "Слышал{m:}{f:а} такое? Что это значит?",
  "Я тут часто это слышу. Это…", "Проверим! Что это значит?", "Ну-ка, переведи!"
];
const ASK_HE = [                       // «как сказать по-русски → на иврите?»
  "Как сказать на иврите «$»?", "Помоги: как будет «$»?", "А как на иврите «$»?",
  "Представь, нужно сказать «$». Что скажешь?", "Вспомнишь, как будет «$»?"
];
const askBag = {};
function ask(list, key) {                // вопрос без повторов подряд
  if (!askBag[key] || !askBag[key].length) askBag[key] = shuffle([...list]);
  return g(askBag[key].pop());
}
// Друг в уроке не стоит столбом: говорит, радуется, огорчается, машет, ест шаурму…
let hostTimer = null;
function hostAct(name, ms) {
  const f = document.querySelector(".host-fig");
  if (!f) return;
  // меняем только класс действия act-*, остальные (например ci-host у друга-картинки) не трогаем
  const clear = () => [...f.classList].filter(c => c.startsWith("act-")).forEach(c => f.classList.remove(c));
  clear(); f.classList.add("act-" + name);
  clearTimeout(f._t);
  f._t = setTimeout(clear, ms || 1400);
}
function hostIdle() {
  clearInterval(hostTimer);
  hostTimer = setInterval(() => {
    const f = document.querySelector(".host-fig");
    if (!f || document.getElementById("lesson").hidden) return;
    if ([...f.classList].some(c => c.startsWith("act-"))) return;   // уже что-то делает
    const acts = [["wave", 1700], ["eat", 2600], ["think", 1800], ["thumb", 1400], ["eat", 2600]];
    const [n, ms] = acts[Math.floor(Math.random() * acts.length)];
    hostAct(n, ms);
  }, 4200);
}
// 18.11: «для тупых» — задание коротко и крупно сверху; в облачке друга — только само слово / фраза (без болтовни)
const TASK = { tr: "Выбери перевод", he: "Как это на иврите?", listen: "Что ты слышишь?", build: "Переведи фразу",
  match: "Найди пары", blitz: "Блиц: 30 секунд!" };
// 01.12 (отзыв: «пусть иногда меняются человечки, одна и та же девушка надоедает»): ведущий выбирается на часть урока
// (lesson._friend — не меняется внутри части и сохраняется в закладке): ~45 % свой друг (Давид / Циля), ~20 % второй из них,
// ~15 % их двоюродные (Талия, Игорь), ~20 % люди квестов. Нет картинок (chars.js) — прежний друг.
const HOST_NPC = ["seller", "waitress", "grocer", "vendor", "driver", "neighbor", "doctor", "clerk"];
function lessonFriendHTML() {
  const gnd = profile ? profile.gender : "m", H = window.HirbisChars;
  const old = () => window.friendFigureSVG ? window.friendFigureSVG(gnd) : "";
  if (!H || !window.charImgHTML || !lesson) return old();
  if (!lesson._friend || !H.has(lesson._friend)) {
    const main = gnd === "f" ? "tzila" : "david", other = gnd === "f" ? "david" : "tzila";
    const pick = (list) => { list = list.filter(id => H.has(id)); return list.length ? list[Math.floor(Math.random() * list.length)] : null; };
    const r = Math.random();
    // двоюродные — по сюжету: у парней семья Давида (Талия), у девушек семья Цили (Игорь)
    lesson._friend = (r < .45 ? null : r < .65 ? pick([other]) : r < .8 ? pick([gnd === "f" ? "igor" : "talia"]) : pick(HOST_NPC)) || main;
  }
  return H.has(lesson._friend) ? charImgHTML(lesson._friend) : old();
}
// 03.12 (отзыв мамы-тестера: «причём тут мебель в автобусе?», «вдруг слово лафа — не учили»): слово / фраза из ПРОШЛЫХ
// уроков подмешаны специально (повторение) — подписываем это над заданием, с названием урока, откуда они
function repTagHTML() {
  if (!lesson || lesson.review) return "";
  const ex = typeof queue !== "undefined" && queue[step];
  if (!ex) return "";
  const it = ex.phrase != null && ex.type === "build_phrase" ? (lesson.phrases || [])[ex.phrase] : ex.word != null ? (lesson.words || [])[ex.word] : null;
  if (!it || !(it._rep || it._old)) return "";
  const what = ex.type === "build_phrase" ? "фразу" : "слово";
  const from = it._from ? ` · из урока «${String(g(it._from)).replace(/[&<>"]/g, "")}»` : " из прошлых уроков";
  return `<div class="ex-rep">🔁 Повторяем ${what}${from}</div>`;
}
function hostHTML(title, inner) {
  const fig = lessonFriendHTML();
  setTimeout(() => hostAct("talk", 1300), 60);   // говорит — жестикулирует и открывает рот
  hostIdle();
  const isImg = fig.indexOf('class="ci') >= 0;                // друг-картинка (chars.js) — свой размер, без шаурмы в руке
  return repTagHTML() + `<h2 class="ex-title">${title}</h2>` + (inner ? `<div class="host${isImg ? " host-img" : ""}">
      <div class="host-fig${isImg ? " ci-host" : ""}">${fig}${isImg ? "" : `<img class="host-food" src="assets/gift-shawarma.png" alt="">`}</div>
      <div class="host-bubble">${inner}</div>
    </div>` : "");
}
// Выбрал вариант → большая кнопка «ПРОВЕРИТЬ» внизу (как в Duolingo). go(btn) — проверка выбранного
function checkBar(onCheck) {
  const wrap = document.createElement("div");
  wrap.className = "ex-bottom";
  wrap.innerHTML = `<button class="ex-check" disabled>ПРОВЕРИТЬ</button>`;
  document.querySelectorAll(".ex-bottom").forEach(e => e.remove());
  document.body.appendChild(wrap);       // на страницу, а не в #screen: у него анимация transform — «fixed» бы прилип к нему
  const b = wrap.firstChild;
  b.onclick = () => { if (!b.disabled) { wrap.remove(); onCheck(); } };
  return b;
}
function pickable(box, go) {
  let picked = null;
  const check = checkBar(() => picked && go(picked));
  box.querySelectorAll(".option").forEach(btn => btn.onclick = () => {
    if (btn.disabled) return;
    box.querySelectorAll(".option.sel").forEach(x => x.classList.remove("sel"));
    btn.classList.add("sel"); picked = btn; check.disabled = false;
    vibrate("light"); if (btn._say) btn._say();
  });
}

// отвлекающие варианты: не совпадают с ответом и между собой (ни переводом, ни ивритом)
function distractors(word, n) {
  const seen = new Set([word.ru, word.he]), out = [];
  const pool = window.WordMarks ? WordMarks.pool(lesson, false) : lesson.words;
  shuffle(pool.filter(w => w !== word)).forEach(w => { if (out.length < n && !seen.has(w.ru) && !seen.has(w.he)) { seen.add(w.ru); seen.add(w.he); out.push(w); } });
  return out;
}

function showChooseTranslation(ex) {
  const word = lesson.words[ex.word];
  const options = shuffle([word, ...distractors(word, 3)]);

  screen.innerHTML = hostHTML(TASK.tr, `
      <div class="word" dir="rtl">${word.he}</div>
      <div class="translit"><span class="tr">${word.tr}</span> <button class="listen small" id="listen" aria-label="Послушать">${SPK}</button></div>`) + `
    <div id="options"></div>
  `;

  document.getElementById("listen").onclick = () => speak(word.he, { audio: word.audio });
  speak(word.he, { audio: word.audio });

  const box = document.getElementById("options");
  // Картинки к вариантам — только если они есть у всех четырёх (иначе картинка подсказывала бы ответ)
  const withPics = typeof wordIcon === "function" && options.every(o => wordIcon(o, 10));
  if (withPics) box.classList.add("pic-options");
  options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option";
    if (withPics) { btn.innerHTML = wordIcon(opt, 54) + "<span></span>"; btn.lastChild.textContent = opt.ru; }
    else btn.textContent = opt.ru;
    if (opt === word) btn.dataset.right = "1";
    box.appendChild(btn);
  });
  pickable(box, (btn) => checkAnswer(btn, !!btn.dataset.right, ex, word));
}

// --- Мини-игра «Как это на иврите?» (обратное направление: русское слово → выбрать иврит) ---
function showChooseHebrew(ex) {
  const word = lesson.words[ex.word];
  const options = shuffle([word, ...distractors(word, 3)]);

  const pic = typeof wordIcon === "function" ? wordIcon(word, 72) : "";
  screen.innerHTML = hostHTML(TASK.he, `${pic ? `<div class="q-pic">${pic}</div>` : ""}<div class="q-ru">${word.ru}</div>`) + `
    <div id="options" class="he-options"></div>
  `;
  const box = document.getElementById("options");
  options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option he-option";
    btn.innerHTML = `<span class="he" dir="rtl">${opt.he}</span><span class="tr">${opt.tr}</span>`;
    if (opt === word) btn.dataset.right = "1";
    btn._say = () => speak(opt.he, { audio: opt.audio });     // выбрал — слышит, как звучит
    box.appendChild(btn);
  });
  pickable(box, (btn) => checkAnswer(btn, !!btn.dataset.right, ex, word));
}

// =====================================================
// НОВЫЕ ИГРЫ
// =====================================================
const ASK_LISTEN = [
  "Послушай, что я скажу. Что это значит?", "Угадай на слух!", "Слушай внимательно… Что я сказал{m:}{f:а}?",
  "Я скажу слово, а ты переведи", "Закрой глаза и послушай. Что это?"
];
const ASK_BUILD = [
  "Собери фразу: «$»", "Как сказать: «$»? Собери из слов", "Представь, что говоришь продавцу: «$»",
  "Скажи по-нашему, на иврите: «$»"
];
const ASK_MATCH = ["Соедини пары: слово — перевод", "Быстро! Найди пары", "Проверим память: найди пары"];

// --- «Выбери на слух»: слово не показываем, только звук ---
// «Не могу слушать» (как в Duolingo): на 15 минут задания на слух заменяются обычными
const NO_LISTEN_MIN = 15;
function noListen() { return Date.now() < store.get("nolisten_until", 0); }
function noListenText() {
  const t = new Date(store.get("nolisten_until", 0));
  return `${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
}
function setNoListen(on) {
  store.set("nolisten_until", on ? Date.now() + NO_LISTEN_MIN * 60000 : 0);
  ttsReq++;                                                    // отменить и то, что ещё только собиралось прозвучать
  if (currentAudio) { currentAudio.pause(); currentAudio = null; }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
}

function showListen(ex) {
  const word = lesson.words[ex.word];
  const options = shuffle([word, ...distractors(word, 3)]);
  screen.innerHTML = hostHTML(TASK.listen, `
      <button class="listen big" id="listen" aria-label="Послушать">${SPK}</button>
      <div class="word reveal" dir="rtl" id="reveal" hidden>${word.he}</div>`) + `
    <div id="options"></div>`;
  const play = () => { const b = document.getElementById("listen"); if (!b) return; speak(word.he, { audio: word.audio }); b.classList.remove("ping"); void b.offsetWidth; b.classList.add("ping"); };
  document.getElementById("listen").onclick = play;
  setTimeout(play, 500);
  const box = document.getElementById("options");
  options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.textContent = opt.ru;
    if (opt === word) btn.dataset.right = "1";
    box.appendChild(btn);
  });
  pickable(box, (btn) => { const rv = document.getElementById("reveal"); if (rv) rv.hidden = false; checkAnswer(btn, !!btn.dataset.right, ex, word); });
  const nl = document.createElement("button");
  nl.className = "no-listen"; nl.textContent = "🔇 Не могу слушать";
  nl.onclick = () => {
    setNoListen(true); playSound("pop");
    showToast(`Задания на слух выключены на ${NO_LISTEN_MIN} минут`);
    showChooseTranslation(ex);           // это же слово — но без звука
  };
  box.after(nl);
}

// --- «Собери фразу»: нажимай слова по порядку ---
const cleanTok = (t) => t.replace(/[?!.,]/g, "");
function showBuildPhrase(ex) {
  const ph = lesson.phrases[ex.phrase];
  if (window.WordMarks) WordMarks.record(ph);
  const target = ph.he.split(" ").map(cleanTok);
  const extraW = ph._extra || ph._target ? [] : shuffle(lesson.words.filter(w => !w.he.includes(" ") && !target.includes(w.he))).slice(0, 2);
  const extra = extraW.map(w => w.he);
  const tiles = shuffle([...target, ...extra]);
  // 23.11 (аудит новичка): под словом на плитке — как читается (если транскрипция включена; класс tr прячется сам)
  const trOf = {};
  const trToks = String(ph.tr || "").split(/\s+/).filter(Boolean);
  if (trToks.length === target.length) target.forEach((t, i) => { trOf[t] = trToks[i].replace(/[?!.,]/g, ""); });
  extraW.forEach(w => { trOf[w.he] = w.tr || ""; });
  screen.innerHTML = hostHTML(TASK.build, `<div class="q-ru">${ph.ru}</div>`) + `
    <div class="build-line" dir="rtl" id="bLine"><span class="build-empty"></span></div>
    <div class="build-pool" dir="rtl" id="bPool"></div>`;
  const line = document.getElementById("bLine"), pool = document.getElementById("bPool");
  const check = checkBar(() => doCheck());
  const refresh = () => {
    const n = line.querySelectorAll(".tile").length;
    check.disabled = n === 0;
    line.querySelector(".build-empty").hidden = n > 0;
  };
  tiles.forEach(t => {
    const b = document.createElement("button");
    b.className = "tile"; b.dir = "rtl"; b.dataset.he = t;
    b.innerHTML = trOf[t] ? `<span class="t-he">${t}</span><small class="tr t-tr" dir="ltr">${trOf[t]}</small>` : t;
    b.onclick = () => {
      if (b._fly) return;
      const toLine = b.parentNode === pool;
      if (toLine) { speak(t); playSound("pop"); }
      // слово летит по дуге в строку ответа и обратно (anim.js); без него — просто переставляем
      if (window.HAnim && !HAnim.reduced) {
        b._fly = true;
        setTimeout(() => { b._fly = false; }, 450);           // страховка, если анимация не закончилась
        HAnim.play("chipMove", { el: b, to: toLine ? line : pool }).catch(() => {}).then(() => { b._fly = false; });
      } else (toLine ? line : pool).appendChild(b);
      refresh();
    };
    pool.appendChild(b);
  });
  // 01.12: линейки строки ответа — по настоящей высоте плитки (с транскрипцией она выше), иначе линия режет слова (lessonui.css --rowh)
  const tileH = Math.max(0, ...[...pool.querySelectorAll(".tile")].map(b => b.offsetHeight));
  if (tileH > 20) line.style.setProperty("--rowh", (tileH + 8) + "px");
  function doCheck() {
    const got = [...line.querySelectorAll(".tile")].map(b => b.dataset.he);
    const ok = got.join(" ") === target.join(" ");
    document.querySelectorAll(".tile").forEach(b => b.disabled = true);
    if (ok) { line.classList.add("good"); speak(ph.he, { audio: ph.audio }); }
    else line.classList.add("bad");
    checkAnswer(document.createElement("button"), ok, ex, ph);
  }
}

// --- «Найди пары»: иврит слева, перевод справа ---
function showMatchPairs(ex) {
  const cand = window.WordMarks ? WordMarks.pool(lesson, true) : lesson.words.slice();
  const pairs = shuffle(cand).slice(0, 4);
  const miss = (w) => { const i = lesson.words.indexOf(w); if (i >= 0) (lesson._missed = lesson._missed || {})[i] = 1; };   // → «🔁 Повторить» в конце
  screen.innerHTML = hostHTML(TASK.match, "") + `
    <div class="match">
      <div class="match-col" id="mHe"></div>
      <div class="match-col" id="mRu"></div>
    </div>`;
  let pick = null, left = pairs.length, hadError = false;
  const mk = (box, w, side) => {
    const b = document.createElement("button");
    b.className = "m-card " + side;
    b.innerHTML = side === "he" ? `<span class="he" dir="rtl">${w.he}</span><span class="tr">${w.tr}</span>` : w.ru;
    b.onpointerdown = (e) => { e.preventDefault(); b.onclick(); };   // срабатывает сразу при касании
    b.onclick = () => {
      if (b.disabled || b._busy) return;
      b._busy = true; setTimeout(() => b._busy = false, 250);         // защита от двойного срабатывания
      if (side === "he") speak(w.he, { audio: w.audio });
      if (pick && pick.b === b) { b.classList.remove("sel"); pick = null; return; }   // повторное касание — снять выбор
      if (!pick || pick.side === side) {          // выбрали первую карточку (или передумали)
        if (pick) pick.b.classList.remove("sel");
        pick = { b, w, side }; b.classList.add("sel"); playSound("pop"); return;
      }
      if (pick.w === w) {                          // пара!
        [pick.b, b].forEach(x => { x.classList.remove("sel"); x.classList.add("ok"); x.disabled = true;
          if (window.HAnim) HAnim.sparkle(x, { corners: true, count: 4 }); });
        playSound("pop"); vibrate("success");
        pick = null; left--;
        if (left === 0) setTimeout(() => checkAnswer(document.createElement("button"), !hadError, ex,
          { ru: "пары", he: "", tr: "" }, hadError ? "Были ошибки в парах — повторим это задание в конце урока" : ""), 400);
      } else {                                     // не пара
        hadError = true;
        miss(pick.side === "he" ? pick.w : w);                          // слово на иврите, к которому не нашёл перевод
        [pick.b, b].forEach(x => { x.classList.remove("sel"); x.classList.add("no"); setTimeout(() => x.classList.remove("no"), 500); });
        playSound("wrong"); vibrate("error");
        pick = null;
      }
    };
    box.appendChild(b);
  };
  shuffle([...pairs]).forEach(w => mk(document.getElementById("mHe"), w, "he"));
  shuffle([...pairs]).forEach(w => mk(document.getElementById("mRu"), w, "ru"));
}

// --- «Блиц»: 30 секунд, слово за словом, два варианта — успей как можно больше ---
const BLITZ_SEC = 30;
function showBlitz(ex) {
  const pool = window.WordMarks ? WordMarks.pool(lesson, false) : lesson.words.slice();
  screen.innerHTML = hostHTML(TASK.blitz, `<div class="q-ru">Переводи слова на скорость</div>
      <div class="blitz-start"><button class="btn blue" id="blGo">Поехали! ⚡</button></div>`) + `<div id="blitz"></div>`;
  document.getElementById("blGo").onclick = () => {
    document.querySelector(".blitz-start").remove();
    let right = 0, total = 0, left = BLITZ_SEC, last = null, over = false;
    const box = document.getElementById("blitz");
    box.innerHTML = `<div class="bl-top"><div class="bl-bar"><div id="blBar"></div></div><b id="blTime">${left}</b></div>
      <div class="bl-score">✓ <b id="blOk">0</b></div>
      <div class="bl-word" dir="rtl" id="blWord"></div>
      <div class="bl-tr tr" id="blTr"></div>
      <div class="bl-opts" id="blOpts"></div>`;
    const bar = document.getElementById("blBar");
    requestAnimationFrame(() => { bar.style.transition = `width ${BLITZ_SEC}s linear`; bar.style.width = "0%"; });
    // кольцо-таймер (anim.js): тает по кругу, последние 5 секунд пульсирует красным
    let ring = null;
    if (window.HAnim) {
      const top = box.querySelector(".bl-top");
      top.classList.add("has-ring");
      top.innerHTML = `<div class="bl-ring" id="blRing"></div><b id="blTime" hidden>${left}</b>`;
      ring = HAnim.play("blitz", { el: document.getElementById("blRing"), seconds: BLITZ_SEC, onPeak: () => playSound("pop") });
    }
    const timer = setInterval(() => {
      // вышли из урока (✕ или «Назад») — блиц останавливается и ничего не засчитывает
      if (!box.isConnected || lessonView.hidden) { over = true; clearInterval(timer); if (ring && ring.stop) ring.stop(); return; }
      left--; document.getElementById("blTime").textContent = left;
      if (left <= 5) document.getElementById("blTime").classList.add("hot");
      if (left <= 0) finish();
    }, 1000);
    const next = () => {
      if (over) return;                                    // блиц уже закончился (или вышли из урока)
      let w; do { w = random(pool); } while (pool.length > 1 && w === last);
      last = w;
      const wrong = random(pool.filter(x => x !== w));
      const el = document.getElementById("blWord");
      el.textContent = w.he; el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop");
      document.getElementById("blTr").textContent = w.tr || "";          // 23.11: транскрипция (если включена в настройках)
      speak(w.he, { audio: w.audio });                    // 18.11: в блице каждое слово ещё и звучит
      const opts = document.getElementById("blOpts");
      opts.innerHTML = "";
      shuffle([w, wrong]).forEach(o => {
        const b = document.createElement("button");
        b.className = "bl-opt"; b.textContent = o.ru;
        b.onpointerdown = (e) => { e.preventDefault();
          if (o !== w && !over) { const i = lesson.words.indexOf(w); if (i >= 0) (lesson._missed = lesson._missed || {})[i] = 1; }   // 09.12: ошибка → «Повторить»
          pick(o === w, b); };
        opts.appendChild(b);
      });
    };
    const pick = (ok, b) => {
      if (over || b.disabled) return;
      b.parentNode.querySelectorAll("button").forEach(x => x.disabled = true);   // 09.12: двойное касание не считает ответ дважды
      total++;
      if (ok) { right++; document.getElementById("blOk").textContent = right; playSound("pop"); b.classList.add("ok"); hostAct("thumb", 500); }
      else { playSound("wrong"); vibrate("error"); b.classList.add("no"); }
      setTimeout(next, ok ? 180 : 420);
    };
    const finish = () => {
      if (over) return; over = true; clearInterval(timer);
      if (ring && ring.stop) ring.stop();
      // 23.11: в уровне 1 (полный новичок) блиц — разминка: засчитывается всегда, без «не сдал» и без потери ❤️
      const soft = inFirstTopics(lesson.id, 1);
      const good = soft ? total > 0 : total > 0 && right / total >= 0.7 && right >= 5;
      document.getElementById("blOpts").innerHTML = "";
      document.getElementById("blTr").textContent = "";
      document.getElementById("blWord").innerHTML = `<span class="bl-res">${right} из ${total}</span>`;
      setTimeout(() => checkAnswer(document.createElement("button"), good, ex, { ru: "", he: "", tr: "" },
        good ? "" : `Верно ${right} из ${total}. Нужно хотя бы 5 и 70% — попробуем ещё раз в конце урока`), 700);
    };
    next();
  };
}

// --- 3. Проверяем ответ ---
function checkAnswer(btn, isRight, ex, word, wrongDetail) {
  if (lessonView.hidden) return;                                     // ответ «из прошлого» (таймер), а урока уже нет на экране
  document.querySelectorAll(".ex-bottom").forEach(e => e.remove());   // кнопка «ПРОВЕРИТЬ» уступает место плашке
  if (!isRight && window.Hearts) Hearts.lose();                      // ошибка — минус сердечко
  const all = document.querySelectorAll(".option");
  all.forEach(b => {
    b.disabled = true;
    if (b.dataset.right) b.classList.add("right");
    else if (b !== btn) b.classList.add("dim");
  });

  hostAct(isRight ? "cheer" : "oops", isRight ? 1300 : 1500);
  // анимация кнопки ответа (anim.js): зелёная вспышка с блёстками / красная тряска
  if (window.HAnim && btn && btn.isConnected && btn.classList.contains("option")) {
    if (isRight) HAnim.play("correct", { el: btn });
    else HAnim.play("wrong", { el: btn, correctEl: document.querySelector(".option[data-right]") });
  }
  if (isRight) {
    const before = fireLevel(combo);
    combo++; store.set("combo", combo);
    const level = fireLevel(combo);
    const pts = FIRE[level].points;
    lessonPoints += pts;
    store.set(todayKey(), store.get(todayKey(), 0) + pts);
    updateCombo(true);
    streakBar(combo);
    playSound("right");
    vibrate("success");
    showFeedback(true, nextPraise(), `+${pts} очков`);
    if (level > before) {                       // новый огонёк: 5, 10 или 15 подряд
      // большой огонь; к следующему заданию идём, когда он догорит
      // с новой плашкой дальше идём по кнопке «ДАЛЕЕ»; без anim.js — сами, когда огонь догорит
      setTimeout(() => { Promise.resolve(showMilestone(level)).then(() => { if (!window.HAnim) setTimeout(goNext, 250); }); }, 350);
    } else if (!window.HAnim) {
      setTimeout(goNext, AUTO_NEXT_MS);
    }
  } else {
    const lost = combo;
    combo = 0; store.set("combo", 0);
    updateCombo(false);
    streakBar(0);
    if (lost >= 5) showToast(`Серия из ${lost} прервалась — начнём новую!`);
    btn.classList.add("wrong");
    mistakes++;
    if (ex && ex.word != null && lesson) (lesson._missed = lesson._missed || {})[ex.word] = 1;   // в конце урока — «🔁 Повторить» (wordmarks.js)
    queue.push(ex);                        // повторим в конце урока
    playSound("wrong");
    vibrate("error");
    flashRed();
    showFeedback(false, wrongDetail ? "Не страшно!" : "Правильный ответ:", wrongDetail || `${word.ru} — ${word.he} (${word.tr})`);
    if (WRONG_AUTO && !window.HAnim) setTimeout(goNext, 2500);
  }
  lessonSaveNow(step + 1);   // закладка — уже ПОСЛЕ ответа (очки, ошибки, повтор в конце): перезагрузка не даст очки второй раз
}

// Панель снизу: зелёная или красная
function showFeedback(good, title, detail) {
  if (window.HAnim) {                        // новая плашка (anim.js): выезжает снизу, кнопка «ДАЛЕЕ» / «ПОНЯТНО», флажок
    HAnim.play("banner", { ok: good, text: title, answer: detail, button: good ? "ДАЛЕЕ" : "ПОНЯТНО", onReport: reportTask })
      .then(goNext).catch(() => {});
    return;
  }
  feedback.className = good ? "good" : "bad";
  feedback.innerHTML = `
    <div class="title">${good ? "✓ " : "✗ "}${title}</div>
    ${detail ? `<div class="detail">${detail}</div>` : ""}
    ${!good && !WRONG_AUTO ? `<button class="btn red" id="ok">Понятно</button>` : ""}
  `;
  const ok = document.getElementById("ok");
  if (ok) ok.onclick = goNext;
  // маленькая пауза, чтобы браузер успел «увидеть» начальное положение — тогда панель выезжает плавно
  requestAnimationFrame(() => requestAnimationFrame(() => feedback.classList.add("show")));
}
function hideFeedback() { feedback.classList.remove("show"); const b = document.querySelector(".ha-banner"); if (b) b.remove();
  document.querySelectorAll(".ex-bottom").forEach(e => e.remove()); }
// отступ снизу под «ПРОВЕРИТЬ» — только пока урок на экране (следим только за атрибутом hidden у #lesson)
new MutationObserver(() => document.body.classList.toggle("in-lesson", !lessonView.hidden))
  .observe(lessonView, { attributes: true, attributeFilter: ["hidden"] });
// Флажок «пожаловаться» на плашке: запоминаем задание (уходит на сервер вместе с прогрессом — потом можно посмотреть)
function reportTask() {
  const ex = queue[step] || {}, list = store.get("reports", []);
  list.push({ lesson: lesson && lesson.id, n: step, type: ex.type, word: ex.word || ex.answer || "", at: Date.now() });
  store.set("reports", list.slice(-50));
  showToast("Спасибо! Отметили это задание 🚩");
}
// Полоска урока: подпись «2 / 5 / 10 ПОДРЯД», на длинной серии меняет цвет и по ней бежит блик
function streakBar(n) {
  bar.classList.toggle("hot", n >= 5 && n < 10);
  bar.classList.toggle("max", n >= 10);
  if (n >= 5) { bar.classList.remove("run"); void bar.offsetWidth; bar.classList.add("run"); }
  if (n === 2 || n === 5 || n === 10) {
    const top = document.querySelector("#lesson .topbar"), l = document.createElement("div");
    l.className = "streak-label"; l.textContent = n + " ПОДРЯД";
    top.appendChild(l); setTimeout(() => l.remove(), 1200);
  }
}

// Значок серии рядом с полоской прогресса
function updateCombo(bump) {
  if (combo < 1) { comboBox.innerHTML = ""; comboBox.className = "combo"; return; }
  comboBox.className = "combo lvl" + fireLevel(combo);
  comboBox.innerHTML = `${flameSVG(fireLevel(combo))}<span>${combo}</span>`;
  if (bump) { comboBox.classList.remove("bump"); void comboBox.offsetWidth; comboBox.classList.add("bump"); }
}

// Большой огонь посреди экрана на 5, 10, 15 подряд: влетает с прокруткой, горит, летят искры, число крутится
function showMilestone(level) {
  const f = FIRE[level];
  if (window.HAnim) {                      // новый живой огонь (anim.js); на 15х — большое представление
    if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred("heavy");
    return HAnim.play("combo", {
      level: f.from, text: f.from < 15 ? `ОГОНЬ! +${f.points} за ответ` : undefined,
      onPeak: (d) => {                     // звук — точно в такт анимации
        if (d.step === "final") playSound("finish");
        else if (d.step && d.step < f.from) playSound("pop");
        else playSound("combo");
      }
    }).catch(() => {});
  }
  const embers = Array.from({ length: 10 }, () =>
    `<i style="--x:${Math.round(Math.random() * 90 - 45)}px;--d:${(Math.random() * 0.9).toFixed(2)}s;--s:${(4 + Math.random() * 5).toFixed(1)}px;background:${f.inner}"></i>`).join("");
  milestone.innerHTML = `
    <div class="ms-card">
      <div class="ms-fire">
        <div class="ms-glow" style="background:radial-gradient(circle, ${f.inner}cc 0%, ${f.outer}55 45%, transparent 70%)"></div>
        ${flameSVG(level)}
        <div class="embers">${embers}</div>
      </div>
      <div class="ms-title" style="color:${f.outer}">${f.name} <span id="msNum">0</span>х</div>
      <div class="ms-sub">${f.from} правильных подряд · теперь +${f.points} за ответ</div>
    </div>`;
  milestone.classList.remove("show"); void milestone.offsetWidth; milestone.classList.add("show");
  // «прокрутка» числа: 0 → 5 / 10 / 15
  let n = 0; const num = document.getElementById("msNum");
  const tick = setInterval(() => { n++; num.textContent = n; if (n >= f.from) clearInterval(tick); }, 500 / f.from);
  playSound("combo");
  if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred("heavy");
  setTimeout(() => milestone.classList.remove("show"), 1900);
  return new Promise(r => setTimeout(r, 1900));
}

// Рисунок огонька нужного цвета (вектор — чёткий в любом размере)
function flameSVG(level) {
  const f = FIRE[level], id = "fg" + level + Math.floor(Math.random() * 1e6);
  return `<svg class="flame${level > 0 ? " lit" : ""}" viewBox="0 0 24 32" aria-hidden="true">
    <defs><linearGradient id="${id}" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stop-color="${f.outer}"/><stop offset="1" stop-color="${f.inner}"/></linearGradient></defs>
    <path class="f-outer" d="M12 1 C14 8 22 12 22 21 A10 10 0 0 1 2 21 C2 15 6 12 7 7 C9 11 10 12 11 12 C11 8 11 4 12 1 Z" fill="${f.outer}"/>
    <path class="f-inner" d="M12 13 C13 17 17 19 17 23.5 A5 5 0 0 1 7 23.5 C7 20 10 18 12 13 Z" fill="url(#${id})"/>
    <ellipse class="f-core" cx="12" cy="25.5" rx="2.4" ry="3" fill="#ffffff" opacity=".55"/>
  </svg>`;
}

function flashRed() {
  flash.classList.add("on");
  setTimeout(() => flash.classList.remove("on"), 350);
}

// --- 4. Конец урока ---
function showFinish() {
  lessonSaveClear();                                                 // урок пройден — закладка не нужна (иначе очки дались бы дважды)
  bar.style.width = "100%";
  screen.classList.remove("ex");
  const isPart = lesson.partsTotal > 0 && window.finishLessonPart;   // урок из частей (parts.js)
  if (lesson.practice && window.Hearts) Hearts.gain(1);              // тренировка вернула сердечко
  if (window.track) track("lesson_end", lessonTag(lesson));
  const noMark = lesson.practice || lesson.id === "repeat";            // тренировка и «🔁 Повтори слова» — не уроки, в done/perfect не пишем
  const gateFirst = String(lesson.id).startsWith("gate-") && !doneLessons().includes(lesson.id);   // повторение уровня пройдено впервые
  if (!isPart && !noMark) markDone(lesson.id);
  window.streakHold = !!window.HAnim;                     // экран серии покажем сами — после праздника (см. конец функции)
  if (typeof streakDone === "function") streakDone();     // день засчитан в серию
  // Идеальный урок (ни одной ошибки) — золотой, очки за урок ×2
  const perfect = mistakes === 0;
  if (perfect) {
    store.set(todayKey(), store.get(todayKey(), 0) + lessonPoints);   // добавляем ещё столько же
    lessonPoints *= 2;
    if (!isPart && !noMark) markPerfect(lesson.id);
  }
  // часть урока: засчитываем часть; урок пройден — после последней; золотой — если все части без ошибок
  const pr = isPart ? finishLessonPart(lesson, perfect) : { lessonDone: true, gold: perfect, next: -1 };
  const partTitle = isPart && !pr.lessonDone ? `Часть ${lesson.part + 1} из ${lesson.partsTotal} пройдена!` : null;
  const lvl = course && course.chapters[0].levels.find(l => (l.lessons || []).includes(lesson.id));
  const left = lvl && pr.lessonDone ? lvl.lessons.filter(id => !doneLessons().includes(id)).length : 1;
  vibrate("success");
  screen.innerHTML = `
    <div class="finish">
      <!-- Сцена: ветка оливы, удод прилетает и садится на неё -->
      <div class="scene">
        <svg class="branch" viewBox="0 0 320 120" aria-hidden="true">
          <path d="M-10 92 Q120 70 300 84" stroke="#8a5a3b" stroke-width="9" fill="none" stroke-linecap="round"/>
          <path d="M70 80 Q90 104 118 112" stroke="#8a5a3b" stroke-width="5" fill="none" stroke-linecap="round"/>
          <g class="leaves" fill="#7fae5a">
            <ellipse cx="40" cy="74" rx="18" ry="6" transform="rotate(-25 40 74)"/>
            <ellipse cx="62" cy="96" rx="17" ry="6" transform="rotate(30 62 96)"/>
            <ellipse cx="104" cy="110" rx="16" ry="5.5" transform="rotate(15 104 110)"/>
            <ellipse cx="128" cy="64" rx="18" ry="6" transform="rotate(-35 128 64)"/>
            <ellipse cx="270" cy="70" rx="18" ry="6" transform="rotate(-30 270 70)"/>
            <ellipse cx="292" cy="96" rx="17" ry="6" transform="rotate(25 292 96)"/>
          </g>
          <g fill="#5e7f3f"><circle cx="92" cy="94" r="5"/><circle cx="248" cy="94" r="5"/></g>
        </svg>
        ${window.HAnim ? `<div class="bird" id="finBird"></div>` : `<img class="bird" src="assets/udod.png" alt="Удод">`}
      </div>

      <h2 class="done${perfect ? " gold" : ""}">${String(lesson.id).startsWith("exam-") ? `${lesson.title} сдан! 🎓` : partTitle ?(perfect ? partTitle.replace("!", " без ошибок! ⭐") : partTitle) : pr.gold ? "Идеальный урок! 🏆" : perfect ? "Без единой ошибки! ⭐" : "Урок пройден!"}</h2>
      <p class="task">«${lesson.title}» · Ошибок: ${mistakes}</p>
      ${isPart ? `<div class="part-dots">${Array.from({ length: lesson.partsTotal }, (_, i) => `<i class="${i <= lesson.part || i < partsDoneOf(lesson.id, lesson.partsTotal) ? "on" : ""}${i === lesson.part ? " now" : ""}"></i>`).join("")}</div>` : ""}
      ${pr.gold ? `<div class="perfect-badge">Все части без единой ошибки — урок стал <b>золотым</b>, очки <b>×2</b></div>`
        : perfect ? `<div class="perfect-badge">Без единой ошибки — очки <b>×2</b>${isPart ? ". Пройди так все части — и урок станет золотым" : ""}</div>` : ""}
      <div class="points-row">
        <div class="pts-big">+${lessonPoints}</div>
        <div class="pts-label">очков за урок${perfect ? " (×2)" : ""}<br>Сегодня всего: <b>${store.get(todayKey(), 0)}</b></div>
        ${combo >= 1 ? `<div class="pts-fire">${flameSVG(fireLevel(combo))}<span>${combo}</span></div>` : ""}
      </div>

      <!-- 22.11: «Какие слова ты запомнил?» — ✓ / 🔁 у каждого слова (wordmarks.js) -->
      <div class="wm" id="wmBox" hidden></div>

      <!-- Бонус: сленговое выражение -->
      <div class="bonus" id="bonus"></div>

      ${left === 0 ? `<div class="unlock">🎉 Все ${lvl.lessons.length} уроков пройдены — <b>квест «${lvl.questTitle || lvl.title}» открыт!</b></div>` : ""}
      ${gateFirst ? (() => { const C = course.chapters[0], L = C.levels, k = L.findIndex(l => "gate-" + l.id === lesson.id);
        if (k >= 0 && k + 1 < L.length) store.set("level_" + C.id, k + 1);   // «Дальше» — сразу на дорожку нового уровня
        return k >= 0 ? `<div class="unlock">🎉 Повторение пройдено — <b>${k + 1 < L.length ? `уровень ${k + 2} «${L[k + 1].title}» открыт!` : "экзамен главы открыт!"}</b></div>` : ""; })() : ""}
      ${isPart && pr.next >= 0
        ? `<button class="btn blue" id="finNext">Дальше: часть ${pr.next + 1} из ${lesson.partsTotal}</button>
           <button class="btn ghost" onclick="showPath()">На дорожку</button>`
        : `<button class="btn blue" onclick="showPath()">Дальше</button>
           <button class="btn ghost" id="finAgain">Пройти ещё раз</button>`}
    </div>
  `;
  screen.classList.remove("slide-out");
  screen.classList.add("slide-in");
  const finNext = document.getElementById("finNext"), finAgain = document.getElementById("finAgain");
  const lid = lesson.id, lpart = lesson.part, lpractice = !!lesson.practice, lexam = String(lesson.id).startsWith("exam-");
  const finLesson = lesson;                                           // для окна «Какие слова запомнил?» после праздника
  if (finNext) finNext.onclick = () => startLessonPart(lid, pr.next);
  // ещё раз: часть урока — та же часть; экзамен — собрать заново; обычный урок — по файлу
  if (finAgain) finAgain.onclick = () => isPart ? startLessonPart(lid, lpart)
    : lexam && window.startExam && course ? startExam(course.chapters[0])
    : lid === "repeat" && window.WordMarks ? WordMarks.startRepeat() : startLesson(lid);
  if (finAgain && lpractice) finAgain.remove();                      // в тренировке хватит одной кнопки «Дальше»
  if (window.WordMarks) { try { WordMarks.finishBox(lesson, document.getElementById("wmBox")); } catch (e) {} }
  setTimeout(() => playSound("finish"), 900);   // фанфара — когда удод сел на ветку
  // Праздник (anim.js): Хирби ликует на весь экран → «идеальный урок ×2» → экран серии дня
  if (window.HAnim) {
    const fb = document.getElementById("finBird");
    if (fb) { const m = HAnim.mascot(fb, "idle", { size: 120 }); setTimeout(() => { if (fb.isConnected) m.set("happy", { size: 120 }); }, 2300); }
    HAnim.play("lessonEnd", { cards: false, title: String(lesson.id).startsWith("exam-") ? lesson.title + " сдан!" : partTitle || (pr.gold ? "Идеальный урок!" : "Урок пройден!") })
      .then(() => perfect ? HAnim.play("perfect", { xp: lessonPoints / 2, onPeak: () => playSound("combo") }) : null)
      // 23.11 (отзыв тестера: блок внизу незаметен) — «Какие слова ты запомнил?» отдельным окном сразу после праздника
      .then(() => window.WordMarks && WordMarks.askSheet ? WordMarks.askSheet(finLesson) : null)
      .then(() => { window.streakHold = false; return window.streakShow ? streakShow() : null; })
      .catch(() => { window.streakHold = false; });
  }

  // Бонусная фраза берётся из файла content/<язык>/bonus.json
  fetch(`content/${COURSE_LANG}/bonus.json`)
    .then(r => r.json())
    .then(data => {
      const p = random(data.phrases);
      const box = document.getElementById("bonus");
      box.innerHTML = `
        <div class="bonus-label">🎁 Бонус · ${data.title}</div>
        <div class="bonus-he" dir="rtl">${p.he}</div>
        <div class="bonus-tr"><span class="tr">${p.tr}</span> <button class="listen small" id="bonus-listen" aria-label="Послушать">${SPK}</button></div>
        <div class="bonus-ru">${p.ru}</div>
      `;
      document.getElementById("bonus-listen").onclick = () => speak(p.he);
    })
    .catch(() => {});
}

// =====================================================
// Вспомогательные функции
// =====================================================

function shuffle(list) {                    // перемешать (как random.shuffle)
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}
function random(list) { return list[Math.floor(Math.random() * list.length)]; }

// Произнести слово голосом устройства (временно, пока нет настоящей озвучки)
// ОЗВУЧКА. Сейчас — голос устройства. Место под настоящие голоса уже готово:
// если у слова/реплики в файле данных есть поле "audio" (например "audio": "seller/hello.mp3"),
// играется файл content/<язык>/audio/<путь>. Голос персонажа задаётся полем "voice" (seller, david, tsilya, hirbi…).
let currentAudio = null;
// 22.11: НЕЙРОСЕТЕВАЯ ОЗВУЧКА (Azure: Аври — мужской голос для парней, Хила — женский для девушек).
// Файлы делает claude-docs/tools/tts_build.ps1: content/he/audio/tts/<m|f>/<имя>.mp3 + index.json (какие файлы есть).
// Имя = ttsName(текст) — тот же хэш, что в скрипте (FNV-1a 32 + длина). Нет файла — говорит устройство, как раньше.
let ttsIndex = null;
const ttsReady = fetch(`content/${COURSE_LANG}/audio/tts/index.json?v=${Math.floor(Date.now() / 4194304)}`).then(r => r.ok ? r.json() : null)
  .then(j => { if (j) ttsIndex = { v: j.v, m: new Set(j.m || []), f: new Set(j.f || []), r: j.r || {} }; }).catch(() => {});
// Один постоянный плеер: на iPhone звук без нажатия разрешён только плееру, который хоть раз запустили по нажатию.
// Поэтому при первом касании экрана «разблокируем» его тишиной, а дальше только меняем src.
const ttsPlayer = typeof Audio === "function" ? new Audio() : null;
let ttsReq = 0;                                  // номер последней просьбы «скажи» — старые ответы не мешают новым
if (ttsPlayer) {
  ttsPlayer.preload = "auto";
  const unlock = () => {
    document.removeEventListener("pointerdown", unlock, true);
    if (ttsPlayer.src && !ttsPlayer.paused) return;              // уже играет — значит, разрешено
    ttsPlayer.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
    ttsPlayer.play().then(() => ttsPlayer.pause()).catch(() => {});
  };
  document.addEventListener("pointerdown", unlock, true);
}
// заранее скачать звуки урока (на телефоне первое слово иначе ждёт сеть)
function ttsPreload(texts) {
  ttsReady.then(() => (texts || []).forEach(t => { const s = ttsFile(t); if (s) fetch(s).catch(() => {}); }));
}
function ttsName(s) {
  s = String(s).trim().replace(/\s+/g, " ");
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return h.toString(16).padStart(8, "0") + "-" + s.length;
}
// 04.12 (владелец: «голос по персонажу»): реплику говорит голос ТОГО, кто её говорит, а не голос пола игрока.
// tts_build.ps1 озвучивает каждый текст обоими голосами в обеих формах ({m:}/{f:}), поэтому любое сочетание есть.
// Женские голоса — по id персонажа (chars.js) или по имени говорящего (quests2 "seller"/"who").
const VOICE_F_IDS = new Set(["tzila", "anabel", "talia", "rina", "irit", "tova", "batya", "waitress", "neighbor", "doctor", "clerk"]);
// целыми словами (не «Това» внутри «товар»); «врач» — женский: врач A1 — женщина (у мужчины-врача ставить "voice": "m")
const VOICE_F_WORDS = new Set(["женщина", "продавщица", "хозяйка", "официантка", "регистратура", "врач", "сотрудница", "соседка",
  "учительница", "кассирша", "мама", "бабушка", "циля", "анабель", "рина", "ирит", "това", "батья", "талия"]);
function charVoice(id) { id = String(id || ""); return /^hero_f/.test(id) || VOICE_F_IDS.has(id) ? "f" : "m"; }
function nameVoice(name) { return String(name || "").toLowerCase().split(/[^а-яё]+/).some(w => VOICE_F_WORDS.has(w)) ? "f" : "m"; }
window.charVoice = charVoice; window.nameVoice = nameVoice;
// голос по умолчанию: в уроке — ведущий урока (lesson._friend: Давид, Циля, официантка…), иначе — голос игрока.
// Но фразы «в роде игрока» (lesson._gv: тексты из {m:}/{f:}, «אֲנִי רוֹצֶה» у парня) — голосом игрока: их ему потом говорить самому
function defaultVoice(text) {
  const me = profile && profile.gender === "f" ? "f" : "m";
  if (lesson && lesson._friend && !lessonView.hidden) {
    if (text && lesson._gv && lesson._gv.includes(String(text).trim())) return me;
    return charVoice(lesson._friend);
  }
  return me;
}
// какие тексты урока зависят от рода игрока: целиком и отдельные слова, которые в другой форме другие
function genderedTexts(items) {
  const other = profile && profile.gender === "f" ? "m" : "f";
  const form = (s, k) => String(s).replace(/\{m:([^}]*)\}/g, k === "m" ? "$1" : "").replace(/\{f:([^}]*)\}/g, k === "f" ? "$1" : "").trim().replace(/\s+/g, " ");
  const out = new Set();
  items.forEach(w => {
    const raw = w && (w._raw ? w._raw.he : w.he);
    if (typeof raw !== "string" || !/\{[mf]:/.test(raw)) return;
    const mine = g(raw).trim(), theirs = form(raw, other).split(" ").map(cleanTok);
    out.add(mine);
    mine.split(" ").forEach(t => { t = cleanTok(t); if (t && !theirs.includes(t)) out.add(t); });
  });
  return [...out];
}
function ttsFile(text, voice) {
  if (!ttsIndex || !text) return null;
  const n = ttsName(text);
  let v = voice === "m" || voice === "f" ? voice : defaultVoice(text);
  // этим голосом файла ещё нет (не доозвучили) — живой голос другого пола лучше, чем голос телефона
  if (!ttsIndex[v].has(n)) { v = v === "m" ? "f" : "m"; if (!ttsIndex[v].has(n)) return null; }
  const r = ttsIndex.r[v] && ttsIndex.r[v][n];                  // переозвучен (ударение) — новый ?v, чтобы не играл старый из кэша
  return `content/${COURSE_LANG}/audio/tts/${v}/${n}.mp3?v=${ttsIndex.v}${r ? "." + r : ""}`;
}
function speak(text, opts) {
  const audio = opts && opts.audio;
  const req = ++ttsReq;
  if (currentAudio) { currentAudio.pause(); currentAudio = null; }
  if (ttsPlayer) ttsPlayer.pause();
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  if (!settings.voice) return;
  const go = () => {
    if (req !== ttsReq) return;                                  // уже просили сказать другое
    const src = audio ? `content/${COURSE_LANG}/audio/${audio}` : ttsFile(text, opts && opts.voice);
    if (!src || !ttsPlayer) { ttsFallback(text); return; }
    ttsPlayer.src = (window.HPack && HPack.get(src)) || src;     // скачан заранее (pack.js) — играет из памяти, без сети
    ttsPlayer.volume = settings.voice / 100;
    currentAudio = ttsPlayer;
    // файла нет / не дали играть — говорит устройство; но не если это мы сами прервали (AbortError) ради нового слова
    ttsPlayer.play().catch(e => { if (req === ttsReq && !(e && e.name === "AbortError")) ttsFallback(text); });
    // 03.12 (владелец: «перешёл к следующему вопросу, а слово не проговорилось»): файл качается слишком долго
    // (медленная сеть в Telegram) — через 2 с говорит устройство, чтобы слово не пропало молча
    setTimeout(() => {
      if (req !== ttsReq || currentAudio !== ttsPlayer) return;
      if (ttsPlayer.currentTime > 0 || (!ttsPlayer.paused && ttsPlayer.readyState >= 3)) return;
      ttsPlayer.pause(); ttsFallback(text);
    }, 2000);
  };
  // список озвучки ещё грузится (первые секунды после запуска) — ждём его не дольше 0,8 с
  if (ttsIndex || audio) go(); else Promise.race([ttsReady, new Promise(r => setTimeout(r, 800))]).then(go);
}
function ttsFallback(text) {
  if (!("speechSynthesis" in window) || !text) return;
  if (!settings.voice) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "he-IL";
  u.volume = settings.voice / 100;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

// Вибрация телефона (работает внутри Telegram)
function vibrate(kind) {
  if (!settings.vibro) return;
  if (!tg || !tg.HapticFeedback) return;
  // light / medium / heavy — «толчок»; success / warning / error — «уведомление». Ошибка вибрации не должна ломать нажатие.
  try {
    if (["light", "medium", "heavy", "rigid", "soft"].includes(kind)) tg.HapticFeedback.impactOccurred(kind);
    else tg.HapticFeedback.notificationOccurred(kind);
  } catch (e) {}
}

// --- Звуки ---
// Звуки «синтезируются» прямо в браузере — никаких файлов не нужно.
// Каждая нота: [частота в герцах, когда начать (сек), длительность (сек)]
let audioCtx = null;
const SOUNDS = {
  right:  { wave: "sine",     notes: [[660, 0, .12], [880, .1, .2]] },             // «дзынь» вверх
  wrong:  { wave: "triangle", notes: [[220, 0, .18], [180, .14, .25]] },           // глухое «бум» вниз
  finish: { wave: "sine",     notes: [[523, 0, .15], [659, .15, .15], [784, .3, .15], [1047, .45, .35]] },
  pop:    { wave: "sine",     notes: [[520, 0, .07], [780, .05, .09]] },   // ингредиент лёг на поднос
  combo:  { wave: "triangle", notes: [[784, 0, .1], [988, .08, .1], [1175, .16, .1], [1568, .24, .3]] }  // «вжух» вверх
};
function playSound(name) {
  if (!SOUND_ON || !settings.sfx) return;
  const vol = 0.25 * settings.sfx / 100;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const s = SOUNDS[name], now = audioCtx.currentTime;
    s.notes.forEach(([freq, start, dur]) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = s.wave;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now + start);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), now + start + 0.02);   // плавно громче
      gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);  // плавно тише
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.05);
    });
  } catch (e) { /* звук не обязателен — если не вышло, просто молчим */ }
}


// ---------- Окно настроек ----------
function openSettings() {
  let box = document.getElementById("settings");
  if (!box) { box = document.createElement("div"); box.id = "settings"; document.body.appendChild(box); }
  const seg = (key, list) => `<div class="set-seg">${list.map(([v, t]) =>
    `<button data-k="${key}" data-v="${v}" class="${String(settings[key]) === String(v) ? "on" : ""}">${t}</button>`).join("")}</div>`;
  const slider = (key, label, soon) => `<label class="set-row"><span>${label}${soon ? ` <i>скоро</i>` : ""}</span>
      <input type="range" min="0" max="100" step="10" data-k="${key}" value="${settings[key]}"><b>${settings[key]}</b></label>`;
  box.innerHTML = `<div class="set-sheet">
      <div class="set-head set-nav"><button class="hb-back set-back" id="setClose">‹ Назад</button><b>⚙️ Настройки</b><span></span></div>
      ${window.Plus ? Plus.settingsHTML() : ""}
      ${DARK_ON ? `<div class="set-title">Тема</div>${seg("theme", [["auto", "Как в Telegram"], ["light", "Светлая"], ["dark", "Тёмная"]])}` : ""}
      <div class="set-title">Звук</div>
      ${slider("sfx", "Звуки (верно, ошибка, огоньки)")}
      ${slider("voice", "Голос иврита")}
      ${slider("music", "Музыка", true)}
      ${noListen()
        ? `<div class="set-test"><span>🔇 Задания на слух выключены до ${noListenText()}</span><button class="btn ghost" id="listenOn">Включить</button></div>`
        : `<div class="set-test"><span>Нет наушников или шумно?</span><button class="btn ghost" id="listenOff">🔇 Не могу слушать</button></div>`}
      <div class="set-title">Транскрипция русскими буквами</div>
      ${seg("translit", [["true", "Показывать"], ["false", "Без неё"]])}
      <div class="set-note">Когда начнёшь читать буквы — попробуй без транскрипции: так слова запоминаются лучше.</div>
      <div class="set-title">Вибрация</div>${seg("vibro", [["true", "Вкл"], ["false", "Выкл"]])}
      ${window.hirbisSync ? hirbisSync.settingsHTML() : ""}
      <div class="set-title">Помощь</div>
      <div class="set-test"><span>📖 Как играть — короткое обучение и проверка микрофона</span><button class="btn blue" id="tuOpen">Открыть</button></div>
      <div class="set-title">Режим тестировщика</div>
      ${store.get("testmode", false)
        ? `<div class="set-test"><span>🔓 Включён: все уроки и уровни открыты</span><button class="btn ghost" id="testOff">Выключить</button></div>
           <div class="set-test"><span>🇷🇺 Всё на русском — иврит в квестах и диалогах показан переводом (проверить сюжет)</span>
             <button class="btn ${store.get("allru", false) ? "ghost" : "blue"}" id="allRu">${store.get("allru", false) ? "Выключить" : "Включить"}</button></div>
           <div class="set-test"><span>🤖 Без разговоров — в квестах диалоги отвечаются сами (не надо говорить), а ходишь, тащишь и нажимаешь ты сам</span>
             <button class="btn ${store.get("autoplay", false) ? "ghost" : "blue"}" id="autoPlay">${store.get("autoplay", false) ? "Выключить" : "Включить"}</button></div>`
        : `<div class="set-test"><input type="password" inputmode="numeric" id="testPass" placeholder="Пароль" autocomplete="off"><button class="btn blue" id="testOn">Включить</button></div>`}
    </div>`;
  box.className = "show";
  box.onclick = (e) => { if (e.target === box) closeSettings(); };
  document.getElementById("setClose").onclick = closeSettings;
  if (window.hirbisSync) hirbisSync.settingsBind(box);
  box.querySelectorAll(".set-seg button").forEach(b => b.onclick = () => {
    const v = b.dataset.v; settings[b.dataset.k] = v === "true" ? true : v === "false" ? false : v;
    saveSettings(); playSound("pop"); openSettings();
  });
  // Режим тестировщика (пароль хранится не открытым текстом — защита от случайных игроков)
  const lOn = document.getElementById("listenOn"), lOff = document.getElementById("listenOff");
  if (lOn) lOn.onclick = () => { setNoListen(false); showToast("Задания на слух снова включены 🔊"); openSettings(); };
  if (lOff) lOff.onclick = () => { setNoListen(true); showToast(`Задания на слух выключены на ${NO_LISTEN_MIN} минут`); openSettings(); };
  const tOn = document.getElementById("testOn"), tOff = document.getElementById("testOff");
  if (tOn) tOn.onclick = () => {
    const v = document.getElementById("testPass").value.trim();
    if (testHash(v) === TEST_HASH) { store.set("testmode", true); showToast("Режим тестировщика включён 🔓"); vibrate("success"); afterTestToggle(); }
    else { showToast("Неверный пароль"); vibrate("error"); }
  };
  if (tOff) tOff.onclick = () => { store.set("testmode", false); showToast("Режим тестировщика выключен"); afterTestToggle(); };
  const tu = document.getElementById("tuOpen"); if (tu) tu.onclick = () => { closeSettings(); showTutorial(); };
  const aP = document.getElementById("autoPlay");
  if (aP) aP.onclick = () => { const on = !store.get("autoplay", false); store.set("autoplay", on); showToast(on ? "🤖 Диалоги в квестах будут отвечаться сами" : "Диалоги снова голосом"); openSettings(); };
  const aRu = document.getElementById("allRu");
  if (aRu) aRu.onclick = () => { const on = !store.get("allru", false); store.set("allru", on); showToast(on ? "🇷🇺 Всё на русском — включено" : "Иврит снова на месте"); openSettings(); };
  box.querySelectorAll("input[type=range]").forEach(r => {
    r.oninput = () => { settings[r.dataset.k] = +r.value; r.nextElementSibling.textContent = r.value; };
    r.onchange = () => { saveSettings(); if (r.dataset.k === "sfx") playSound("right"); if (r.dataset.k === "voice") speak("שָׁלוֹם"); };
  });
}
const TEST_HASH = 9530;
// «Всё на русском» (только в режиме тестировщика): квесты и диалоги показывают перевод вместо иврита
function autoMode() { return store.get("testmode", false) === true && store.get("autoplay", false) === true; }
function ruMode() { return store.get("testmode", false) === true && store.get("allru", false) === true; }
function testHash(t) { let h = 7; for (const c of String(t)) h = (h * 31 + c.charCodeAt(0)) % 1000003; return h; }
function afterTestToggle() {
  openSettings();
  if (!document.getElementById("path").hidden && typeof renderPath === "function") renderPath();
}
function closeSettings() { const b = document.getElementById("settings"); if (b) b.className = ""; }

// ---------- Перед первым уроком: транскрипция или нет ----------
function askTranslit(then) {
  if (settings.translit !== null) { then(); return; }
  // 23.11: новички (не читают на иврите) — транскрипция включена; первым идёт вариант для новичка
  screen.innerHTML = hostHTML("Умеешь читать на иврите?", `
      <div class="word" dir="rtl">שָׁלוֹם</div><div class="translit"><span class="tr-demo">шалом</span></div>`) + `
    <button class="option tr-choice" data-v="true"><b>Нет / только учу буквы</b><br><small>Под словами будет подсказка русскими буквами: שָׁלוֹם — «шалом»</small></button>
    <button class="option tr-choice" data-v="false"><b>Да, читаю</b><br><small>Без подсказки русскими буквами</small></button>
    <p class="set-note">Поменять можно в любой момент: ⚙️ Настройки на странице уроков.</p>`;
  screen.querySelectorAll(".tr-choice").forEach(b => b.onclick = () => {
    settings.translit = b.dataset.v === "true"; saveSettings(); playSound("pop"); then();
  });
}
applySettings();
// Серия дней: при открытии проверяем пропуски (заморозки тратятся сами)
// «Серия под угрозой»: после 19:30, если серия есть, а сегодня ещё не занимался. Раз в день, только на главном экране.
const RISK_FROM = 19 * 60 + 30;             // 19:30 по времени телефона
function streakRiskCheck() {
  if (!window.HAnim || typeof streakInfo !== "function" || !profile) return;
  const now = new Date(), i = streakInfo();
  if (now.getHours() * 60 + now.getMinutes() < RISK_FROM) return;
  if (i.count < 1 || i.todayDone) return;
  if (store.get("riskShown", "") === todayKey()) return;
  if (homeView.hidden || document.querySelector(".ha-ov")) return;
  store.set("riskShown", todayKey());
  HAnim.play("streakRisk", { day: i.count }).then(k => { if (k === "go") showPath(); }).catch(() => {});
}
setTimeout(streakRiskCheck, 2500);
setInterval(streakRiskCheck, 5 * 60 * 1000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) setTimeout(streakRiskCheck, 800); });

if (typeof streakCheck === "function") {
  const m = streakCheck();
  if (m) setTimeout(() => {
    // заморозка спасла серию — показываем экран со льдом (anim.js), иначе обычное сообщение
    if (window.HAnim && m.startsWith("❄️") && typeof streakInfo === "function") HAnim.play("freeze", { day: streakInfo().count, text: m.replace("❄️ ", "") });
    else showToast(m);
  }, 900);
  updateToday();
}


// =====================================================
// ДОСКА ПОЧЁТА: золотая медаль главы → имя и фамилия на общей доске.
// Общая доска (видна всем) заработает, когда подключим сервер.
// Пока запись хранится на телефоне с пометкой «отправится на сервер».
// =====================================================
function showHonor() {
  stopHomeBird();
  document.querySelectorAll("body > section").forEach(sec => sec.hidden = sec.id !== "honor");
  if (tg && tg.BackButton) tg.BackButton.show();
  const box = document.getElementById("honor");
  const medals = store.get("medals", {});
  const goldCh = Object.keys(medals).filter(ch => medals[ch] === "gold");
  const me = store.get("honor", null);
  let form = "";
  if (me) {
    form = `<div class="hn-me"><div class="hn-row mine"><span class="hn-medal">🥇</span><b>${esc(me.first)} ${esc(me.last)}</b><small>глава ${me.chapter}</small></div>
      <p class="set-note">⏳ Твоя запись сохранена. Все увидят её на общей доске, как только мы подключим сервер.</p>
      <button class="link-btn" id="hnRemove">Убрать меня с доски</button></div>`;
  } else if (goldCh.length) {
    form = `<div class="hn-form">
      <b>Поздравляем! У тебя золотая медаль главы ${goldCh[0]} 🥇</b>
      <p>Впиши имя и фамилию — и попадёшь на доску почёта.</p>
      <input class="ob-input" id="hnFirst" maxlength="20" placeholder="Имя" value="${profile ? esc(profile.name) : ""}">
      <input class="ob-input" id="hnLast" maxlength="25" placeholder="Фамилия">
      <label class="hn-ok"><input type="checkbox" id="hnAgree"> Согласен(на), чтобы имя и фамилию видели другие пользователи</label>
      <button class="btn blue" id="hnSend" disabled>Попасть на доску почёта</button></div>`;
  } else {
    form = `<div class="hn-how">Как сюда попасть: пройди все уровни главы на золото — все уроки ★ и квесты без ошибок — и получи
      <b>золотую медаль главы 🥇</b>. Тогда здесь появится твоё имя.</div>`;
  }
  box.innerHTML = `
    <div class="hn-head">🏆</div>
    <h2 class="hn-title">Доска почёта</h2>
    <p class="task">Здесь все, кто прошёл главу на золотую медаль</p>
    ${form}
    <div class="hn-board">
      <div class="hn-empty">Общая доска заработает вместе с сервером — скоро здесь будут все обладатели золотых медалей.</div>
    </div>
    <button class="btn ghost" id="hnBack">На главную</button>`;
  document.getElementById("hnBack").onclick = showHome;
  const send = document.getElementById("hnSend");
  if (send) {
    const f = document.getElementById("hnFirst"), l = document.getElementById("hnLast"), ag = document.getElementById("hnAgree");
    const check = () => { send.disabled = !(f.value.trim().length >= 2 && l.value.trim().length >= 2 && ag.checked); };
    [f, l].forEach(x => x.oninput = check); ag.onchange = check; check();
    send.onclick = () => {
      store.set("honor", { first: f.value.trim(), last: l.value.trim(), chapter: goldCh[0], date: Date.now(), pending: true });
      playSound("finish"); vibrate("success"); showHonor();
    };
  }
  const rm = document.getElementById("hnRemove");
  if (rm) rm.onclick = () => { store.set("honor", null); showHonor(); };
}
function esc(s) { return String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]); }
document.getElementById("go-honor").onclick = showHonor;
