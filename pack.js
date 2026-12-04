// ЗАГРУЗКА УРОКА ЗАРАНЕЕ (03.12, владелец: «перед уроками загружать все данные на телефон, чтобы не зависеть от сети»;
// отзыв: «перешёл к следующему вопросу, а слово не проговорилось»).
// window.HPack:
//  • prepare(lesson, queue, el, alive) — перед уроком скачивает ВСЕ звуки и картинки урока (полоска «Загружаем слова…»),
//    ждёт не дольше 6 с (остальное докачивается в фоне), дальше урок играет их из памяти — сеть уже не нужна;
//  • get(url) — адрес в памяти (blob:) для <audio>/<img>, если файл уже скачан, иначе null;
//  • warmLesson(id) — с дорожки тихо скачивает следующий урок в хранилище телефона (Cache Storage);
//  • dataPut/dataGet — копии уроков и списков .json: без сети урок открывается из копии (fetch-обёртка в app.js).
// Хранилище телефона (Cache Storage) живёт между запусками; где его нет (старый WebView) — работает только память.
// ВАЖНО: звук/картинка хранятся по адресу с ?v= ВЕЧНО. Перерисовал картинку или переозвучил фразу — адрес обязан смениться
// (assets/words/index.json "v", у озвучки tts_build.ps1 сам ставит r/-VoiceVer), иначе игроки увидят/услышат старое.
// Работает без сети в уроке и при обрыве; сам запуск приложения без сети — нет (index.html и склейка — обычный кэш браузера).
(function () {
  const raw = window.fetch.bind(window);                     // до обёртки app.js (pack.js в склейке раньше app.js)
  const MEDIA = "hirbis-media-1", DATA = "hirbis-data-1", KEEP = [MEDIA, DATA];
  const hasCaches = typeof caches !== "undefined" && !!window.isSecureContext;
  // хранилище иногда не отвечает вовсе (переполнен диск, странный WebView) — ждём не дольше ms, потом живём без него
  const within = (p, ms) => Promise.race([Promise.resolve(p).catch(() => null), new Promise(r => setTimeout(() => r(null), ms))]);
  const opened = {};
  const open = (n) => !hasCaches ? Promise.resolve(null) : (opened[n] = opened[n] || within(caches.open(n), 2000));
  const mem = new Map();                                     // адрес → blob: (пока приложение открыто)
  const MAX = 400;                                           // ≈ 8–10 МБ памяти в худшем случае (слабый Android)
  const inflight = new Map();                                // адрес → Promise<Blob|null> (один адрес качается один раз)

  function remember(url, blob) {
    if (mem.has(url)) return mem.get(url);
    const u = URL.createObjectURL(blob);
    mem.set(url, u);
    if (mem.size > MAX) {                                   // давно не нужный — из памяти (в хранилище телефона он остаётся)
      const [k, v] = mem.entries().next().value;
      mem.delete(k);
      setTimeout(() => URL.revokeObjectURL(v), 60000);       // не сразу: вдруг он ещё играет/рисуется
    }
    return u;
  }
  function get(url) {
    if (!url || !mem.has(url)) return null;
    const u = mem.get(url); mem.delete(url); mem.set(url, u);   // недавно нужный — в конец очереди
    return u;
  }
  // один файл: хранилище телефона → сеть (и копия в хранилище) → Blob (или null)
  function one(url, cache) {
    if (inflight.has(url)) return inflight.get(url);
    const p = (cache ? within(cache.match(url), 3000) : Promise.resolve(null))
      .then(hit => hit ? hit.blob() : raw(url).then(r => {
        if (!r.ok) return null;
        if (cache) cache.put(url, r.clone()).catch(() => {});
        return r.blob();
      }))
      .catch(() => null)
      .then(b => { inflight.delete(url); return b; });
    inflight.set(url, p);
    return p;
  }
  // несколько файлов по `par` одновременно; onProgress(0…1); maxMs — дольше не ждём (загрузка идёт дальше в фоне)
  function load(urls, opt) {
    opt = opt || {};
    const toMem = opt.mem !== false;
    urls = [...new Set(urls.filter(Boolean))].filter(u => !(toMem && mem.has(u)));
    if (!urls.length) return Promise.resolve();
    return new Promise(res => {
      let i = 0, n = 0, fin = false;
      const end = () => { if (!fin) { fin = true; res(); } };
      if (opt.maxMs) setTimeout(end, opt.maxMs);              // таймер — сразу, даже если хранилище ещё открывается
      open(MEDIA).then(cache => {
        const next = () => {
          if (i >= urls.length) return;
          const u = urls[i++];
          one(u, cache).then(b => {
            if (b && toMem) remember(u, b);
            n++;
            if (opt.onProgress && !fin) opt.onProgress(n / urls.length);
            if (n >= urls.length) end(); else next();
          });
        };
        for (let k = 0; k < (opt.par || 6); k++) next();
      });
    });
  }

  // ---------- что нужно уроку ----------
  const HE = /[א-ת]/;
  const gg = (s) => typeof g === "function" ? g(s) : s;
  const cleanTok = (t) => t.replace(/[?!.,]/g, "");          // как в «Собери фразу» (app.js)
  // все строки на иврите и все «слова» (объект с he и ru) — по порядку, как встретятся в заданиях.
  // split — ещё и отдельные слова фраз (в уроке их озвучивают плитки «Собери фразу»; в квесте — нет)
  function collect(objs, split) {
    const texts = [], words = [], seen = new Set();
    const add = (t) => { if (t && !seen.has(t)) { seen.add(t); texts.push(t); } };
    const walk = (o, d) => {
      if (o == null || d > 7) return;
      if (typeof o === "string") {
        if (!HE.test(o)) return;
        const t = gg(o).trim();
        add(t);
        if (split && t.includes(" ")) t.split(" ").map(cleanTok).forEach(add);
        return;
      }
      if (Array.isArray(o)) { o.forEach(x => walk(x, d + 1)); return; }
      if (typeof o === "object") {
        if (typeof o.he === "string" && typeof o.ru === "string") words.push(o);
        Object.keys(o).forEach(k => { if (k !== "_raw") walk(o[k], d + 1); });
      }
    };
    objs.forEach(o => walk(o, 0));
    return { texts, words };
  }
  // both — звук обоими голосами (квест: продавец говорит своим голосом, игрок — своим; 04.12 «голос по персонажу»)
  function urlsFor(objs, split, both) {
    const c = collect(objs, split !== false);
    const audio = typeof ttsFile !== "function" ? [] : both ? c.texts.flatMap(t => [ttsFile(t, "m"), ttsFile(t, "f")]) : c.texts.map(t => ttsFile(t));
    const pics = window.wordPicUrl ? c.words.map(w => window.wordPicUrl(w)) : [];
    return audio.concat(pics).filter(Boolean);
  }
  const noIndex = () => typeof ttsIndex !== "undefined" && !ttsIndex;
  const ready = (ms) => within(Promise.all([typeof ttsReady !== "undefined" ? ttsReady : null, window.wordPicsReady || null]), ms);
  // список озвучки пришёл позже — докачать звуки ещё раз (иначе урок остался бы со звуком из сети)
  const later = (objs, split, both) => { if (noIndex() && typeof ttsReady !== "undefined") ttsReady.then(() => load(urlsFor(objs, split, both), { par: 3 })).catch(() => {}); };

  // перед уроком: полоска под «Готовим урок», не дольше 6 с (вместе с ожиданием списков)
  function prepare(lesson, queue, el, alive) {
    const ok = () => !alive || alive();
    const objs = [queue || [], lesson && lesson.words, lesson && lesson.phrases];
    const t0 = Date.now();
    return ready(3000).then(() => {
      later(objs);
      if (!ok()) return;
      const urls = urlsFor(objs);
      if (!urls.length) return;
      let bar = null;
      const show = setTimeout(() => {                         // всё уже в телефоне — полоска даже не мелькнёт
        if (!el || !ok()) return;
        bar = document.createElement("div");
        bar.className = "pk-load";
        bar.innerHTML = `<div class="pk-bar"><i></i></div><div class="pk-txt">Загружаем слова и звуки…</div>`;
        el.appendChild(bar);
      }, 350);
      return load(urls, {
        maxMs: Math.max(1500, 6000 - (Date.now() - t0)),
        onProgress: (p) => { if (!bar) return; if (!ok()) { bar.remove(); bar = null; return; } bar.querySelector("i").style.width = Math.round(p * 100) + "%"; }
      }).then(() => { clearTimeout(show); if (bar) bar.remove(); });
    }).catch(() => {});
  }
  // в фоне (продолжение урока после перезагрузки, квест); split:false — фразы целиком, без отдельных слов
  function background(lesson, queue, split, both) {
    const objs = [queue || [], lesson && lesson.words, lesson && lesson.phrases];
    ready(3000).then(() => { later(objs, split, both); return load(urlsFor(objs, split, both), { par: 3 }); }).catch(() => {});
  }

  // с дорожки: следующий урок — в хранилище телефона (в память не кладём), по 2 файла, не на «экономии трафика»
  const warmed = new Set();
  function warmLesson(id) {
    if (!id || warmed.has(id) || !hasCaches) return;
    const c = navigator.connection;
    if (c && (c.saveData || /2g/.test(c.effectiveType || ""))) return;
    warmed.add(id);
    setTimeout(() => {
      if (typeof COURSE_LANG === "undefined") return;
      fetch(`content/${COURSE_LANG}/lessons/${id}.json`).then(r => r.ok ? r.json() : null).then(d => {
        if (!d) { warmed.delete(id); return; }
        return ready(5000).then(() => { if (noIndex()) { warmed.delete(id); return; } return load(urlsFor([d.words, d.phrases]), { mem: false, par: 2 }); });
      }).catch(() => { warmed.delete(id); });
    }, 2500);
  }

  // ---------- копии .json (уроки, курс, списки) ----------
  const dkey = (url) => String(url).split("#")[0].split("?")[0];
  function dataPut(url, resp) { open(DATA).then(c => c && c.put(dkey(url), resp)).catch(() => {}); }
  function dataGet(url) { return open(DATA).then(c => c ? within(c.match(dkey(url)), 3000) : null).catch(() => null); }

  // старые копии: чужие версии хранилища — удалить; звуков/картинок > 2500 — убрать первые записанные (FIFO)
  function clean() {
    if (!hasCaches) return;
    caches.keys().then(ns => ns.forEach(n => { if (/^hirbis-/.test(n) && !KEEP.includes(n)) caches.delete(n); })).catch(() => {});
    open(MEDIA).then(c => c && c.keys().then(ks => { if (ks.length > 2500) ks.slice(0, ks.length - 2000).forEach(k => c.delete(k)); })).catch(() => {});
  }
  setTimeout(clean, 20000);

  window.HPack = { prepare, background, get, warmLesson, dataPut, dataGet, urlsFor, load };
})();
