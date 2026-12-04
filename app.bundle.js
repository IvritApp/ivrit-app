/* ===== Hirbis: склейка claude-docs/tools/bundle.ps1 — НЕ править здесь, правьте исходные файлы. Номера строк ошибок — по сжатой склейке этой же ?v= ===== */
window.APP_V = "202612032355"; window.ALPHABET_V = window.APP_V;
/* ===== avatar.js ===== */
try {
(function () {
const SKIN  = ["#f2c7a3", "#eab68c", "#d99d72", "#b97a52", "#7d4e33"];
const HAIRC = ["#2b2230", "#5a3a24", "#a0612f", "#e3b04b", "#d4542e", "#9aa0a8"];
const TOPC  = ["#5aa9f0", "#ff8a35", "#ffffff", "#2b2f3a", "#7fae5a", "#e8413a", "#b57be0"];
const KIPPAC = ["#1f2d4f", "#1d1e24", "#ffffff", "#3a8ad6", "#7fae5a", "#b57be0", "#c9a227"];
const BOTC  = ["#1f2d4f", "#3b5b8c", "#2b2f3a", "#c9b48a", "#7a8592", "#ffffff"];
const OPTIONS = {
head:  [{ id: "round", name: "Круглое" }, { id: "oval", name: "Овальное" }, { id: "square", name: "Квадратное" }],
eyes:  [{ id: "round", name: "Круглые" }, { id: "dots", name: "Точки" }, { id: "happy", name: "Радостные" }, { id: "lashes", name: "С ресницами" }],
mouth: [{ id: "smile", name: "Улыбка" }, { id: "grin", name: "Широкая" }, { id: "calm", name: "Спокойная" }, { id: "open", name: "Удивление" }],
hair:  [
{ id: "short", name: "Короткая", g: "m" }, { id: "side", name: "Пробор", g: "m" }, { id: "buzz", name: "Ёжик", g: "m" },
{ id: "curly", name: "Кудри", g: "m" }, { id: "undercut", name: "Андеркат", g: "m" }, { id: "quiff", name: "Кок", g: "m" },
{ id: "manbun", name: "Пучок", g: "m" }, { id: "afro", name: "Афро", g: "m" },
{ id: "fade", name: "Фейд", g: "m" }, { id: "crop", name: "Кроп", g: "m" }, { id: "slick", name: "Зачёс назад", g: "m" },
{ id: "wavy", name: "Волнистые", g: "m" }, { id: "twists", name: "Твисты", g: "m" },
{ id: "long", name: "Длинные", g: "f" }, { id: "bob", name: "Каре", g: "f" }, { id: "pony", name: "Хвост", g: "f" },
{ id: "curlylong", name: "Длинные кудри", g: "f" }, { id: "braid", name: "Коса", g: "f" }
],
top:    [{ id: "tee", name: "Футболка" }, { id: "hoodie", name: "Худи" }, { id: "shirt", name: "Рубашка", g: "m" },
{ id: "hasid", name: "Лапсердак", g: "m" }, { id: "blouse", name: "Блузка", g: "f" }],
beard:  [
{ id: "none", name: "Без бороды" }, { id: "stubble", name: "Щетина" }, { id: "short", name: "Короткая" }, { id: "long", name: "Длинная" }],
payot:  [{ id: "none", name: "Без пейсов" }, { id: "payot", name: "Пейсы" }],
headwear: [{ id: "none", name: "Без убора" }, { id: "kippa", name: "Кипа", g: "m" }, { id: "hasidhat", name: "Хасидская шляпа", g: "m" }, { id: "shtreimel", name: "Штраймл (меховая)", g: "m" }, { id: "tichel", name: "Платок", g: "f" }],
bottom: [{ id: "jeans", name: "Брюки" }, { id: "shorts", name: "Шорты" }, { id: "skirt", name: "Юбка", g: "f" },
{ id: "longskirt", name: "Длинная юбка", g: "f" }]
};
const SHOP = [
{ id: "leather",  slot: "outer", name: "Кожаная куртка",  stars: 49, rub: 99 },
{ id: "puffer",   slot: "outer", name: "Пуховик",          stars: 49, rub: 99 },
{ id: "beanie",   slot: "hat",   name: "Шапка с помпоном", stars: 25, rub: 49 },
{ id: "cap",      slot: "hat",   name: "Кепка Hirbis",     stars: 25, rub: 49 },
{ id: "sunglass", slot: "glasses", name: "Солнечные очки", stars: 19, rub: 39 },
{ id: "crown",    slot: "hat",   name: "Корона Хибри",     stars: 99, rub: 199 }
];
function defaults(gender) {
const f = gender === "f";
return {
head: f ? "oval" : "round", skin: 1, eyes: f ? "lashes" : "round", mouth: "smile", body: f ? "slim" : "base",
hair: f ? "long" : "short", hairColor: 1,
top: "tee", topColor: 0, bottom: f ? "skirt" : "jeans", bottomColor: 0,
gender: f ? "f" : "m",
beard: "none", payot: "none", headwear: "none", kippaColor: 0,
outer: null, hat: null, glasses: null,
owned: [],
hero: null,
look: 0
};
}
const HERO_RE = /^hero_[mf](10|[1-9])$/;
const LOOK_NAME = ["Как есть", "Образ 1", "Образ 2", "Образ 3", "Образ 4", "Образ 5", "Праздник", "Спорт", "Зима", "Ханука", "Лето"];
const LOOK_V = "20261203a";
const lookOk = (k) => Number.isInteger(k) && k >= 0 && k <= 10;
const lookItem = (k) => { try { return window.Eco && Eco.catalog ? Eco.catalog().items.find(x => x.kind === "look" && x.look === k) || null : null; } catch (e) { return null; } };
function lookOpen(k) {
if (k <= 5) return true;
if (typeof testMode === "function" && testMode()) return true;
const inv = (window.Eco && Eco.me && ((Eco.me() || {}).inv || {}).items) || [];
return inv.includes("look_" + k) || (k === 9 && inv.includes("badge_hanukkah"));
}
const lookForSale = (k) => { const it = lookItem(k); return it && !it.event && window.Eco && Eco.buyTap ? it : null; };
const lookLock = (k) => { const it = k === 9 ? null : lookForSale(k);
return k === 9 ? "🕎 Награда Хануки" : it ? Eco.priceText(it.price) + (it.alt ? " или " + Eco.priceText(it.alt) : "") : "Скоро в магазине"; };
function heroHTML(id, opts) {
const head = opts && opts.view === "head";
const v = (window.HirbisChars && HirbisChars.V) || "";
const look = opts && lookOk(opts.look) ? opts.look : 0;
if (look > 0) {
const src = `assets/chars/looks/${id}_${look}.webp?v=${LOOK_V}`;
const fb = `onerror="this.onerror=null;this.src='assets/chars/${id}_neutral.webp${v ? "?v=" + v : ""}'"`;
return `<span class="hb-avatar hero-pic${head ? " hero-head" : ""}${opts && opts.cls ? " " + opts.cls : ""}">${head
? `<img src="${src}" ${fb} alt="" draggable="false" decoding="async">`
: `<div class="ci" data-char="${id}" style="aspect-ratio:360/768"><img class="ci-look" src="${src}" ${fb} alt="" draggable="false" decoding="async"></div>`}</span>`;
}
const live = !head && typeof window.charImgHTML === "function" ? charImgHTML(id) : "";
return `<span class="hb-avatar hero-pic${head ? " hero-head" : ""}${opts && opts.cls ? " " + opts.cls : ""}">${live ||
`<img src="assets/chars/${id}_neutral.webp${v ? "?v=" + v : ""}" alt="" draggable="false" decoding="async">`}</span>`;
}
function pickHero(cfg, onDone) {
const base = JSON.parse(JSON.stringify(cfg || defaults("m")));
const g = base.gender || (typeof profile !== "undefined" && profile && profile.gender) || "m";
base.gender = g;
const list = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `hero_${g}${n}`);
let sel = HERO_RE.test(base.hero || "") && base.hero.startsWith("hero_" + g) ? base.hero : list[0];
let look = sel === base.hero && lookOk(base.look) ? base.look : 0;
const old = document.getElementById("heroPick"); if (old) old.remove();
const w = document.createElement("div");
w.id = "heroPick"; w.className = "hp-wrap";
w.innerHTML = `<div class="hp-card">
      <button class="hp-x" id="hpX" type="button" aria-label="Закрыть">✕</button>
      <h2 class="hp-title">Выбери своего героя</h2>
      <div class="hp-big" id="hpBig"></div>
      <div class="hp-sub">Герой</div>
      <div class="hp-grid">${list.map(id => `<button class="hp-one" type="button" data-id="${id}" aria-label="Герой ${id.slice(6)}">${heroHTML(id, { view: "head" })}</button>`).join("")}</div>
      <div class="hp-sub">Образ <small id="hpLookName"></small></div>
      <div class="hp-looks" id="hpLooks"></div>
      <div class="hp-buyp" id="hpBuy" hidden></div>
      <button class="btn blue hp-go" id="hpGo" type="button">Выбрать</button>
    </div>`;
document.body.appendChild(w);
requestAnimationFrame(() => w.classList.add("show"));
let trying = 0;
let bought = false;
const buyPanel = () => {
const p = el("hpBuy"), it = trying ? lookForSale(trying) : null;
p.hidden = !it; el("hpGo").hidden = !!it;
if (!it) { p.innerHTML = ""; return; }
p.innerHTML = `<div class="hp-buyt"><b>Образ «${LOOK_NAME[trying]}»</b><small>Подходит любому герою · за 🥐 копишь уроками, за 💎 — сразу</small></div>
        <div class="hp-buyb">${Eco.buyBtn(it)}${it.alt ? Eco.buyBtn(it, null, "gems") : ""}</div>
        <button class="hp-cancel" id="hpBuyNo" type="button">Отмена</button>`;
p.querySelectorAll("[data-buy]").forEach(b => b.onclick = () => {
const pr = b.dataset.pay === "gems" && it.alt ? it.alt : it.price, gem = pr.gems != null;
const short = gem ? pr.gems - Eco.gems() : (pr.bur || 0) - Eco.bur();
if (short > 0) { el("hpX").click(); Eco.needSheet(gem ? "gems" : "bur", short); return; }
buyIt(b);
});
const buyIt = (b) => Eco.buyTap(b, (r) => {
if (!w.isConnected) return;
if (!r.error) { look = trying; trying = 0; bought = true; }
if (r.error === "not_enough") { el("hpX").click(); return; }
show();
});
el("hpBuyNo").onclick = () => { trying = 0; show(); };
};
const looks = () => {
el("hpLooks").innerHTML = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(k => {
const open = lookOpen(k) || k === look;
return `<button class="hp-look${k === look && !trying ? " on" : ""}${trying && k === trying ? " on try" : ""}${open ? "" : " locked"}" type="button" data-k="${k}" aria-pressed="${k === look}"${open ? "" : ' aria-disabled="true"'} aria-label="${LOOK_NAME[k]}${open ? "" : " — " + lookLock(k)}">
          ${heroHTML(sel, { look: k })}${open ? "" : `<i class="hp-lock">🔒</i>`}</button>`;
}).join("");
el("hpLookName").textContent = "· " + LOOK_NAME[trying || look];
el("hpLooks").querySelectorAll(".hp-look").forEach(b => b.onclick = () => {
const k = +b.dataset.k;
if (!lookOpen(k) && k !== look) {
const ob = document.getElementById("onboarding");
if (lookForSale(k) && !(ob && !ob.hidden)) { trying = k; if (typeof vibrate === "function") vibrate("light"); show(); return; }
if (lookForSale(k)) { if (typeof showToast === "function") showToast(`${LOOK_NAME[k]}: потом — в магазине 🛍`); return; }
if (typeof showToast === "function") showToast(`${LOOK_NAME[k]}: ${lookLock(k)}`); if (typeof vibrate === "function") vibrate("warning"); return;
}
trying = 0; look = k; if (typeof vibrate === "function") vibrate("light"); if (typeof playSound === "function") playSound("pop"); show();
});
};
const show = () => {
el("hpBig").innerHTML = heroHTML(sel, { look: trying || look });
buyPanel();
if (bought) el("hpGo").textContent = "Надеть и выбрать";
const ci = el("hpBig").querySelector(".ci");
if (ci) { ci.classList.add("ci-hop"); setTimeout(() => ci.classList.remove("ci-hop"), 1000); }
w.querySelectorAll(".hp-one").forEach(b => { b.classList.toggle("on", b.dataset.id === sel); b.setAttribute("aria-pressed", String(b.dataset.id === sel)); });
looks();
};
w.querySelectorAll(".hp-one").forEach(b => b.onclick = () => { sel = b.dataset.id; look = 0; trying = 0; if (typeof vibrate === "function") vibrate("light"); if (typeof playSound === "function") playSound("pop"); show(); });
show();
const close = () => w.remove();
el("hpX").onclick = () => { close(); if (typeof startHomeBird === "function" && !document.getElementById("home").hidden) startHomeBird(); };
el("hpGo").onclick = () => { close(); base.hero = sel; base.look = look; onDone(sanitize(base)); };
}
const fits = (o, g) => !o.g || o.g === g;
function sanitize(c) {
const g = c.gender || "m", d = defaults(g);
["hair", "top", "bottom", "headwear"].forEach(k => {
const o = OPTIONS[k].find(x => x.id === c[k]);
if (!o || !fits(o, g)) c[k] = d[k];
});
if (g === "f") { c.beard = "none"; c.payot = "none"; }
if (c.hero != null && !(typeof c.hero === "string" && HERO_RE.test(c.hero) && c.hero.startsWith("hero_" + g))) c.hero = null;
if (!lookOk(c.look) || !c.hero) c.look = 0;
return c;
}
function shade(hex, k) {
const n = parseInt(hex.slice(1), 16);
let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
const f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
return "#" + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, "0")).join("");
}
const FACE = {
round:  `M56,86 Q56,40 100,40 Q144,40 144,86 Q144,120 124,131 Q100,141 76,131 Q56,120 56,86Z`,
oval:   `M60,86 Q60,38 100,38 Q140,38 140,86 Q140,122 122,134 Q100,145 78,134 Q60,122 60,86Z`,
square: `M56,82 Q56,40 100,40 Q144,40 144,82 L143,116 Q140,132 122,137 Q100,142 78,137 Q60,132 57,116Z`
};
function headShape(c, fill) { return `<path d="${FACE[c.head] || FACE.round}" fill="${fill}"/>`; }
function earsX(c) { return c.head === "oval" ? [60, 140] : [56, 144]; }
function hairCovered(c) { return c.hat === "beanie" || c.hat === "cap" || c.hat === "chef" || (!c.hat && (c.headwear === "hasidhat" || c.headwear === "shtreimel" || c.headwear === "tichel")); }
const HAIR_LIFT = { afro: -24, curly: -8, twists: -8, quiff: -10, manbun: -4 };
function hairBack(c, col) {
if (hairCovered(c)) {
if (c.hair === "afro") return [[52, 86, 13], [148, 86, 13], [50, 104, 12], [150, 104, 12], [56, 120, 10], [144, 120, 10]]
.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`).join("");
if (c.hair === "manbun") return "";
}
switch (c.hair) {
case "wavy":      return `<path d="M50,86 C44,20 156,20 150,86 L153,118 Q140,130 126,121 Q114,128 100,122 Q86,128 74,121 Q60,130 47,118Z" fill="${col}"/>`;
case "long":      return `<path d="M52,86 C46,16 154,16 148,86 L153,166 C134,176 66,176 47,166Z" fill="${col}"/>`;
case "bob":       return `<path d="M52,88 C46,16 154,16 148,88 L152,142 C134,150 66,150 48,142Z" fill="${col}"/>`;
case "curlylong": return `<path d="M52,86 L148,86 L152,158 Q100,170 48,158Z" fill="${col}"/>` +
[[50,100],[46,118],[48,136],[52,152],[150,100],[154,118],[152,136],[148,152],[72,164],[100,168],[128,164]]
.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="${col}"/>`).join("");
case "manbun":    return `<circle cx="100" cy="24" r="14" fill="${col}"/>`;
case "afro":      return `<circle cx="100" cy="68" r="54" fill="${col}"/>` +
Array.from({ length: 16 }, (_, i) => { const t = Math.PI * (0.9 + i / 15 * 1.2) ; return [100 + Math.cos(t) * 52, 68 + Math.sin(t) * 52]; })
.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="${col}"/>`).join("");
case "braid":     return `<path d="M52,88 C46,16 154,16 148,88 L150,118 Q100,126 50,118Z" fill="${col}"/>`;
case "pony":      return `<ellipse cx="150" cy="104" rx="13" ry="38" fill="${col}" transform="rotate(14 150 104)"/><circle cx="144" cy="70" r="7" fill="#ff8a35"/>`;
default: return "";
}
}
function curlsHTML(col, list) {
const light = shade(col, 0.18);
return list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`).join("") +
list.filter((_, i) => i % 2 === 0).map(([x, y]) =>
`<path d="M${x - 4},${y + 1.5} q1.5,-6 6,-4.5 q4.5,1.5 1.5,6" stroke="${light}" stroke-width="2" fill="none" stroke-linecap="round"/>`).join("");
}
function hairFront(c, col) {
const dark = shade(col, -0.18);
switch (c.hair) {
case "short": return `<path d="M54,90 C46,18 154,18 146,90 C138,62 122,54 100,56 C78,54 62,62 54,90Z" fill="${col}"/>`;
case "side":  return `<path d="M54,92 C44,16 156,16 146,92 C143,68 132,56 114,54 C96,66 70,60 54,92Z" fill="${col}"/><path d="M114,54 C109,46 102,42 95,40" stroke="${dark}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
case "buzz":  return `<path d="M58,78 C56,26 144,26 142,78 C124,64 76,64 58,78Z" fill="${col}" opacity=".92"/>`;
case "curly": return `<path d="M54,88 Q50,32 100,28 Q150,32 146,88 Q140,62 100,58 Q60,60 54,88Z" fill="${col}"/>` +
curlsHTML(col, [[56,82,10],[54,66,11],[60,50,12],[72,38,12],[86,30,12],[102,27,12],[118,30,12],[132,38,12],[142,52,11],[147,68,10],[148,84,9],[80,48,10],[100,42,10],[120,48,10]]);
case "undercut": return `<path d="M56,92 C54,72 56,64 62,60 L62,92Z M144,92 C146,72 144,64 138,60 L138,92Z" fill="${col}" opacity=".45"/>
                      <path d="M58,74 C54,30 142,22 146,66 C132,52 112,48 94,52 C78,54 66,62 58,74Z" fill="${col}"/>
                      <path d="M80,40 Q104,30 132,44" stroke="${dark}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
case "quiff": return `<path d="M54,88 C48,40 70,18 108,18 C140,20 156,42 146,88 C140,62 120,52 100,56 C80,54 62,62 54,88Z" fill="${col}"/>
                      <path d="M68,46 Q74,4 120,8 Q106,16 100,32 Q88,26 68,46Z" fill="${col}"/>
                      <path d="M80,30 Q92,12 112,12" stroke="${dark}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
case "manbun": return `<path d="M54,88 C48,26 152,26 146,88 C138,62 120,54 100,56 C80,54 62,62 54,88Z" fill="${col}"/>
                      <path d="M72,50 Q86,36 100,36 M128,50 Q114,36 100,36" stroke="${dark}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
case "afro":  return `<path d="M54,86 Q52,50 100,46 Q148,50 146,86 Q140,64 100,62 Q60,64 54,86Z" fill="${col}"/>`;
case "fade":  return `<path d="M55,94 C53,76 55,66 61,62 L63,94Z M145,94 C147,76 145,66 139,62 L137,94Z" fill="${col}" opacity=".32"/>
                      <path d="M58,74 C52,10 148,6 142,74 C134,60 120,55 104,57 C96,51 84,53 76,59 C68,61 62,66 58,74Z" fill="${col}"/>
                      <path d="M72,44 q6,-7 13,-3 M88,36 q6,-7 13,-3 M105,36 q6,-7 13,-3 M120,44 q5,-5 11,-1 M80,52 q5,-5 11,-2 M98,48 q5,-5 11,-2" stroke="${dark}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
case "crop":  return `<path d="M55,94 C53,78 55,68 60,64 L62,94Z M145,94 C147,78 145,68 140,64 L138,94Z" fill="${col}" opacity=".35"/>
                      <path d="M57,80 C51,26 149,26 143,80 L142,64 Q100,57 58,64Z" fill="${col}"/>
                      ${[64, 73, 82, 91, 100, 109, 118, 127, 136].map(x => `<path d="M${x},55 l2,8" stroke="${dark}" stroke-width="2" stroke-linecap="round"/>`).join("")}`;
case "slick": return `<path d="M54,88 C44,10 156,8 146,88 C142,66 130,56 112,52 C96,48 78,52 66,62 C60,68 56,76 54,88Z" fill="${col}"/>
                      <path d="M66,62 Q98,38 140,58 M74,52 Q102,30 136,46 M84,42 Q108,26 130,36" stroke="${dark}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
                      <path d="M80,46 Q100,34 120,38" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".22"/>`;
case "wavy":  return `<path d="M52,98 C44,18 156,18 148,98 C146,76 138,62 122,56 Q112,66 98,58 Q84,66 72,60 Q58,72 52,98Z" fill="${col}"/>
                      <path d="M64,44 q8,-6 16,0 t16,0 t16,0 t16,0 M58,62 q6,-6 12,0 M130,62 q6,-6 12,0" stroke="${dark}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
case "twists": return `<path d="M56,88 C50,30 150,30 144,88 C138,64 122,58 100,60 C78,58 62,64 56,88Z" fill="${col}"/>` +
[[60, 70, -30], [64, 54, -24], [72, 42, -16], [84, 34, -8], [98, 30, 0], [112, 32, 6], [126, 38, 14], [136, 50, 22], [141, 66, 30],
[76, 54, -12], [92, 46, -4], [108, 46, 4], [122, 52, 12]]
.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="5.2" ry="10" fill="${col}" transform="rotate(${r} ${x} ${y})"/><path d="M${x - 3},${y - 4} l6,3 M${x - 3},${y + 2} l6,3" stroke="${dark}" stroke-width="1.2" transform="rotate(${r} ${x} ${y})"/>`).join("");
case "braid": return `<path d="M52,100 C44,18 156,18 148,100 C144,72 124,56 102,60 L100,66 L98,60 C76,56 56,72 52,100Z" fill="${col}"/>
                      <path d="M58,104 Q56,120 62,128" stroke="${col}" stroke-width="10" fill="none" stroke-linecap="round"/>
                      ${[132, 146, 160, 174, 188].map((y, i) => `<ellipse cx="${63 - (i % 2) * 2}" cy="${y}" rx="7.5" ry="8.5" fill="${col}"/><path d="M${57 - (i % 2) * 2},${y - 2} q6,5 12,0" stroke="${dark}" stroke-width="1.4" fill="none"/>`).join("")}
                      <rect x="57" y="196" width="10" height="5" rx="2" fill="#ff8a35"/><path d="M58,201 l-2,10 M62,201 l0,11 M66,201 l2,10" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`;
case "long":
case "pony":  return `<path d="M52,100 C44,18 156,18 148,100 C144,72 124,56 102,60 L100,66 L98,60 C76,56 56,72 52,100Z" fill="${col}"/>`;
case "bob":   return `<path d="M52,98 C44,18 156,18 148,98 L148,78 C128,70 72,70 52,78Z" fill="${col}"/>`;
case "curlylong": return `<path d="M52,94 Q48,32 100,28 Q152,32 148,94 Q142,64 100,60 Q58,62 52,94Z" fill="${col}"/>` +
curlsHTML(col, [[54,74,9],[58,58,10],[68,44,10],[82,35,10],[100,31,10],[118,35,10],[132,44,10],[142,58,10],[146,74,9]]);
default: return "";
}
}
function eyes(c, hairCol) {
const L = 82, R = 118, Y = 90;
const fem = c.eyes === "lashes";
const brow = shade(hairCol, -0.1), bw = fem ? 2.8 : 4;
const brows = `<path d="M${L - 9} ${Y - 13} Q${L} ${Y - 18} ${L + 9} ${Y - 14}" stroke="${brow}" stroke-width="${bw}" fill="none" stroke-linecap="round"/>
                   <path d="M${R - 9} ${Y - 14} Q${R} ${Y - 18} ${R + 9} ${Y - 13}" stroke="${brow}" stroke-width="${bw}" fill="none" stroke-linecap="round"/>`;
const iris = "#8a5222", pupil = "#24150e";
let e = "";
if (c.eyes === "happy") {
e = [L, R].map(x => `<path d="M${x - 7} ${Y + 2} Q${x} ${Y - 6} ${x + 7} ${Y + 2}" stroke="${pupil}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`).join("");
} else if (c.eyes === "dots") {
e = [L, R].map(x => `<g class="av-eye"><ellipse cx="${x}" cy="${Y}" rx="4.4" ry="5.6" fill="${pupil}"/><circle cx="${x + 1.6}" cy="${Y - 2}" r="1.6" fill="#fff"/></g>`).join("");
} else {
e = [L, R].map(x => `<g class="av-eye"><ellipse cx="${x}" cy="${Y}" rx="9.6" ry="10.8" fill="#fff"/>
        <circle cx="${x + .6}" cy="${Y + 1.4}" r="7" fill="${iris}"/><circle cx="${x + .6}" cy="${Y + 1.8}" r="4" fill="${pupil}"/>
        <circle cx="${x + 3}" cy="${Y - 1.4}" r="2.5" fill="#fff"/><circle cx="${x - 2}" cy="${Y + 4.4}" r="1.1" fill="#fff" opacity=".8"/></g>`).join("");
if (fem) e += `<path d="M${L - 9.5} ${Y - 4} l-4.4 -2.6 M${L - 7.4} ${Y - 7.6} l-2.4 -3.8 M${R + 9.5} ${Y - 4} l4.4 -2.6 M${R + 7.4} ${Y - 7.6} l2.4 -3.8" stroke="${pupil}" stroke-width="2" stroke-linecap="round"/>`;
}
return brows + e;
}
function mouth(c) {
const ink = "#7a2630";
switch (c.mouth) {
case "grin": return `<path d="M86,111 Q100,128 114,111 Q100,115 86,111Z" fill="${ink}"/><path d="M88,111.6 Q100,115.4 112,111.6 L111,114.4 Q100,118 89,114.4Z" fill="#fff"/>`;
case "calm": return `<path d="M93,115 Q100,119 107,115" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
case "open": return `<ellipse cx="100" cy="116" rx="5.4" ry="6.6" fill="${ink}"/><ellipse cx="100" cy="119.4" rx="3.2" ry="2" fill="#ff6b6b"/>`;
default:     return `<path d="M90,112 Q100,124 110,112 Q100,115 90,112Z" fill="${ink}"/>
                           <path d="M91.6,112.6 Q100,115.2 108.4,112.6 L107.6,114.6 Q100,117 92.4,114.6Z" fill="#fff"/>
                           <ellipse cx="100" cy="119" rx="4" ry="1.8" fill="#ff6b6b"/>`;
}
}
function sleeveCol(c) {
if (c.outer === "leather") return "#2b2b33";
if (c.outer === "puffer") return "#ff8a35";
if (c.top === "hasid") return "#1d1e24";
return TOPC[c.topColor] || TOPC[0];
}
function isSlim(c) { return c.body ? c.body === "slim" : c.eyes === "lashes"; }
function torso(c, pose) {
const W = isSlim(c) ? 31 : 37;
const col = TOPC[c.topColor] || TOPC[0], dk = shade(col, -0.16), skin = SKIN[c.skin] || SKIN[1];
const sc = sleeveCol(c), sdk = shade(sc, -0.16);
const longSleeve = c.top !== "tee" || !!c.outer;
const xl = 100 - W, xr = 100 + W;
const arm = (side) => {
const cx = side === "l" ? xl - 7 : xr + 7;
const sleeve = longSleeve
? `<rect x="${cx - 8.5}" y="152" width="17" height="86" rx="8.5" fill="${sc}"/><rect x="${cx - 8.5}" y="230" width="17" height="8" rx="4" fill="${sdk}"/>`
: `<rect x="${cx - 9.5}" y="150" width="19" height="38" rx="9" fill="${sc}"/>
           <rect x="${cx - 9.5}" y="182" width="19" height="6" rx="3" fill="${sdk}"/>`;
return `<g class="hs-arm hs-arm-${side} av-arm-${side}">
        <rect x="${cx - 7}" y="160" width="14" height="82" rx="7" fill="${skin}"/>
        <ellipse cx="${cx}" cy="246" rx="7.6" ry="9" fill="${skin}"/>${sleeve}</g>`;
};
let body = `<path d="M${xl},162 Q${xl + 2},150 ${xl + 22},148 L${xr - 22},148 Q${xr - 2},150 ${xr},162 L${xr - 2},248 Q100,254 ${xl + 2},248Z" fill="${col}"/>
                <path d="M${xr - 18},160 Q${xr - 10},176 ${xr - 12},244 L${xr - 2},244 L${xr},166Z" fill="${dk}" opacity=".4"/>`;
if (c.top === "tee")    body += `<path d="M88,149 Q100,158 112,149" stroke="${dk}" stroke-width="3.4" fill="none"/>`;
if (c.top === "hoodie") body += `<path d="M82,150 Q100,172 118,150" fill="${dk}"/><line x1="95" y1="160" x2="94" y2="182" stroke="#fff" stroke-width="2.4"/><line x1="105" y1="160" x2="106" y2="182" stroke="#fff" stroke-width="2.4"/><rect x="82" y="212" width="36" height="22" rx="8" fill="${dk}"/>`;
if (c.top === "hasid")  body = `<path d="M${xl - 2},162 Q${xl},150 ${xl + 22},148 L${xr - 22},148 Q${xr},150 ${xr + 2},162 L${xr + 8},300 Q100,306 ${xl - 8},300Z" fill="#1d1e24"/>
                <path d="M88,148 L100,170 L112,148Z" fill="#fff"/><path d="M100,170 L100,300" stroke="#34353d" stroke-width="2"/>
                <path d="M88,148 L98,176 L94,148Z M112,148 L102,176 L106,148Z" fill="#2c2d35"/>
                <rect x="${xl}" y="236" width="${xr - xl}" height="6" fill="#2c2d35"/>
                ${[0, 1, 2, 3].map(i => `<path d="M${xl + 4 + i * 2.4},242 l-1,${34 + i * 3} M${xr - 4 - i * 2.4},242 l1,${34 + i * 3}" stroke="#f4f4f4" stroke-width="1.4"/>`).join("")}`;
if (c.top === "blouse") body += `<path d="M90,148 L100,166 L110,148Z" fill="${skin}"/>
                <path d="M88,148 Q92,158 100,166 Q108,158 112,148" stroke="#fff" stroke-width="3" fill="none" opacity=".85"/>
                <path d="M${xl + 4},200 Q100,208 ${xr - 4},200" stroke="${dk}" stroke-width="2" fill="none" opacity=".5"/>`;
if (c.top === "shirt")  body += `<path d="M88,148 L100,164 L112,148 L107,144 L100,154 L93,144Z" fill="#fff"/><line x1="100" y1="164" x2="100" y2="248" stroke="${dk}" stroke-width="1.8"/>` +
[184, 204, 224].map(y => `<circle cx="100" cy="${y}" r="2.4" fill="${dk}"/>`).join("");
return arm("l") + arm("r") + body;
}
function legs(c, pose) {
const slim = isSlim(c);
const col = BOTC[c.bottomColor] || BOTC[0], dk = shade(col, 0.14), skin = SKIN[c.skin] || SKIN[1];
const pants = c.bottom === "jeans";
const lx = slim ? 89 : 87, rx = slim ? 111 : 113, lw = slim ? 18 : 22;
const shoe = (x) => `<path d="M${x - 15},378 Q${x - 15},364 ${x - 3},362 L${x + 8},362 Q${x + 18},365 ${x + 20},378Z" fill="#f4f6f9"/>
      <rect x="${x - 17}" y="376" width="39" height="8" rx="4" fill="#c9d1db"/>
      <path d="M${x - 5},366 l8,0 M${x - 5},370.5 l8,0" stroke="#c9d1db" stroke-width="2"/>`;
const leg = (x, side) => `<g class="hs-leg hs-leg-${side} av-leg-${side}">
        ${pants
? `<rect x="${x - lw / 2}" y="244" width="${lw}" height="112" rx="6" fill="${col}"/><rect x="${x - lw / 2 - 1}" y="348" width="${lw + 2}" height="11" rx="4" fill="${dk}"/>`
: `<rect x="${x - lw / 2 + 2}" y="258" width="${lw - 4}" height="104" rx="7" fill="${skin}"/>`}
        ${shoe(x)}</g>`;
let s = leg(lx, "l") + leg(rx, "r");
const hip = slim ? 31 : 36;
if (pants)                 s += `<rect x="${100 - hip}" y="240" width="${hip * 2}" height="22" rx="6" fill="${col}"/>`;
if (c.bottom === "shorts") s += `<path d="M${100 - hip},242 L${100 + hip},242 L${102 + hip},290 L104,290 L100,280 L96,290 L${98 - hip},290Z" fill="${col}"/>`;
if (c.bottom === "longskirt") s += `<path d="M${100 - hip},240 L${100 + hip},240 L${114 + hip},366 Q100,372 ${86 - hip},366Z" fill="${col}"/>
                                        <path d="M${100 - hip + 6},250 L${92 - hip},360 M100,248 L100,368 M${100 + hip - 6},250 L${108 + hip},360" stroke="${shade(col, -0.15)}" stroke-width="1.6" opacity=".5"/>`;
if (c.bottom === "skirt")  s += `<path d="M${100 - hip},240 L${100 + hip},240 L${112 + hip},290 Q100,300 ${88 - hip},290Z" fill="${col}"/>`;
return s;
}
function beard(c, col) {
const must = `<path d="M85,108 Q92,103 100,106 Q108,103 115,108 Q108,107 100,109 Q92,107 85,108Z" fill="${col}"/>`;
if (c.beard === "stubble") return `<path d="M58,96 Q60,128 78,136 Q100,146 122,136 Q140,128 142,96 Q136,118 120,122 Q100,116 80,122 Q64,118 58,96Z" fill="${col}" opacity=".32"/>`;
if (c.beard === "short") return `<path d="M57,94 Q58,130 78,140 Q100,152 122,140 Q142,130 143,94 Q137,118 120,124 Q100,118 80,124 Q63,118 57,94Z" fill="${col}"/>` + must;
if (c.beard === "long") return `<path d="M57,94 Q57,128 72,148 Q82,188 100,198 Q118,188 128,148 Q143,128 143,94 Q137,118 120,124 Q100,118 80,124 Q63,118 57,94Z" fill="${col}"/>
      <path d="M86,150 Q92,172 100,186 M114,150 Q108,172 100,186 M100,140 L100,180" stroke="${shade(col, -0.2)}" stroke-width="1.6" fill="none" opacity=".6"/>` + must;
return "";
}
function payot(c, col) {
if (c.payot !== "payot") return "";
const lock = (x, d) => `<path d="M${x},74 q${-4 * d},12 0,22 q${4 * d},8 0,16 q${-4 * d},7 0,14 q${4 * d},6 0,12" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
return lock(55, 1) + lock(145, -1);
}
function headwear(c) {
if (c.hat) return "";
if (c.headwear === "kippa") {
const kc = KIPPAC[c.kippaColor || 0] || KIPPAC[0], rim = kc === "#ffffff" ? "#3a8ad6" : "#ffffff";
return `<path d="M74,42 Q100,20 126,42 Q100,34 74,42Z" fill="${kc}" stroke="${shade(kc, -0.15)}" stroke-width=".8"/>
      <path d="M77,40.5 Q100,33 123,40.5" stroke="${rim}" stroke-width="2" fill="none" opacity=".85"/>`;
}
if (c.headwear === "hasidhat") return `<ellipse cx="100" cy="52" rx="64" ry="10" fill="#141418"/>
      <path d="M66,52 Q63,12 100,10 Q137,12 134,52Z" fill="#1d1e24"/>
      <path d="M67,42 Q100,46 133,42 L134,50 Q100,54 66,50Z" fill="#33343c"/>
      <path d="M86,14 Q100,22 114,14" stroke="#33343c" stroke-width="3" fill="none"/>`;
if (c.headwear === "shtreimel") {
let fur = "";
for (let row = 0; row < 3; row++) {
for (let i = 0; i <= 14; i++) {
const x = 40 + i * 8.6, y = 26 + row * 12 + (i % 2) * 3;
fur += `<ellipse cx="${x.toFixed(1)}" cy="${y}" rx="6.5" ry="9" fill="${(i + row) % 3 === 0 ? "#5e3822" : (i + row) % 3 === 1 ? "#73472b" : "#875535"}" transform="rotate(${(i % 3 - 1) * 10} ${x.toFixed(1)} ${y})"/>`;
}
}
return `<path d="M34,60 L34,26 Q34,10 100,10 Q166,10 166,26 L166,60 Q166,70 100,70 Q34,70 34,60Z" fill="#4f2f1c"/>
        <ellipse cx="100" cy="18" rx="60" ry="9" fill="#141418"/>
        <ellipse cx="100" cy="17" rx="44" ry="5" fill="#26262e"/>
        ${fur}
        <path d="M34,58 Q100,74 166,58 L166,62 Q100,78 34,62Z" fill="#3b2314" opacity=".7"/>
        ${[48, 70, 92, 114, 136, 156].map(x => `<path d="M${x},30 q3,10 -1,22" stroke="#a87650" stroke-width="1.6" fill="none" opacity=".55"/>`).join("")}`;
}
if (c.headwear === "tichel") return `<path d="M50,100 Q40,22 100,18 Q160,22 150,100 Q146,74 134,62 Q100,46 66,62 Q54,74 50,100Z" fill="#7d5aa6"/>
      <path d="M58,64 Q100,44 142,64" stroke="#9c7cc4" stroke-width="5" fill="none"/>
      ${[[76,36],[100,30],[124,36],[64,54],[136,54],[88,46],[112,46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#c9b5e6"/>`).join("")}`;
return "";
}
function headwearBack(c) {
if (c.hat || c.headwear !== "tichel") return "";
return `<path d="M52,86 C46,20 154,20 148,86 L150,120 Q100,128 50,120Z" fill="#6a4a92"/>
      <circle cx="152" cy="70" r="13" fill="#7d5aa6"/><path d="M156,80 Q170,100 160,120 M150,82 Q160,104 148,122" stroke="#7d5aa6" stroke-width="8" fill="none" stroke-linecap="round"/>`;
}
function outerwear(c) {
const W = isSlim(c) ? 31 : 37, xl = 100 - W, xr = 100 + W;
if (c.outer === "leather") return `
      <path d="M${xl - 2},164 Q${xl},150 ${xl + 22},147 L96,150 L92,250 L${xl},250Z" fill="#2b2b33"/>
      <path d="M${xr + 2},164 Q${xr},150 ${xr - 22},147 L104,150 L108,250 L${xr},250Z" fill="#2b2b33"/>
      <path d="M${xl + 22},147 L96,150 L90,172Z M${xr - 22},147 L104,150 L110,172Z" fill="#45454f"/>
      <circle cx="94" cy="206" r="2.2" fill="#c9c9d1"/><circle cx="106" cy="206" r="2.2" fill="#c9c9d1"/>`;
if (c.outer === "puffer") return `
      <path d="M${xl - 4},166 Q${xl - 2},144 ${xl + 24},142 L${xr - 24},142 Q${xr + 2},144 ${xr + 4},166 L${xr + 2},254 L${xl - 2},254Z" fill="#ff8a35"/>
      ${[176, 200, 224].map(y => `<path d="M${xl - 2} ${y} Q100 ${y + 7} ${xr + 2} ${y}" stroke="#e46d1c" stroke-width="3" fill="none"/>`).join("")}
      <line x1="100" y1="144" x2="100" y2="254" stroke="#e46d1c" stroke-width="3"/>
      <rect x="84" y="134" width="32" height="15" rx="7" fill="#e46d1c"/>`;
return "";
}
function hat(c) {
if (c.hat === "beanie") return `
      <path d="M54,72 C54,20 146,20 146,72Z" fill="#e8413a"/>
      <rect x="50" y="64" width="100" height="16" rx="8" fill="#c62f29"/>
      ${[64, 82, 100, 118, 136].map(x => `<line x1="${x}" y1="66" x2="${x}" y2="78" stroke="#a8241f" stroke-width="2.6"/>`).join("")}
      <circle cx="100" cy="20" r="11" fill="#ffffff"/>`;
if (c.hat === "cap") return `
      <path d="M56,76 C56,26 144,26 144,76Z" fill="#5aa9f0"/>
      <path d="M100,68 Q146,64 170,78 Q146,86 100,80Z" fill="#3a8ad6"/>
      <circle cx="100" cy="30" r="4.4" fill="#3a8ad6"/>
      <path d="M88,52 L93,42 L98,52 L103,40 L108,52" stroke="#ff8a35" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
if (c.hat === "chef") return `
      <path d="M60,66 Q40,40 62,30 Q66,8 90,14 Q100,2 112,12 Q136,6 140,30 Q160,40 140,66Z" fill="#ffffff" stroke="#e3ebf3" stroke-width="2"/>
      <rect x="58" y="58" width="84" height="16" rx="6" fill="#eef4fa" stroke="#dbe5ef" stroke-width="1.5"/>`;
if (c.hat === "crown") return `
      <path d="M70,46 L77,18 L90,38 L100,10 L110,38 L123,18 L130,46Z" fill="#ffc928" stroke="#e0a400" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="100" cy="30" r="4.4" fill="#ff8a35"/><circle cx="82" cy="38" r="3.4" fill="#5aa9f0"/><circle cx="118" cy="38" r="3.4" fill="#5aa9f0"/>`;
return "";
}
function glasses(c) {
if (c.glasses !== "sunglass") return "";
return `<rect x="71" y="81" width="25" height="17" rx="7" fill="#23263a"/><rect x="104" y="81" width="25" height="17" rx="7" fill="#23263a"/>
            <line x1="96" y1="88" x2="104" y2="88" stroke="#23263a" stroke-width="3"/>
            <line x1="75" y1="85" x2="83" y2="85" stroke="#fff" stroke-width="2" opacity=".6" stroke-linecap="round"/>
            <line x1="108" y1="85" x2="116" y2="85" stroke="#fff" stroke-width="2" opacity=".6" stroke-linecap="round"/>`;
}
let UID = 0;
function svg(cfg, opts) {
if (cfg && typeof cfg.hero === "string" && HERO_RE.test(cfg.hero) && ((opts && opts.view === "head") || (opts && opts.hero)))
return heroHTML(cfg.hero, Object.assign({}, opts, { look: lookOk(cfg.look) ? cfg.look : 0 }));
const c = Object.assign(defaults("m"), cfg || {});
const pose = (opts && opts.pose) || "stand";
const skin = SKIN[c.skin] || SKIN[1], hairCol = HAIRC[c.hairColor] || HAIRC[1];
const skinD = shade(skin, -0.1);
const [ex1, ex2] = earsX(c);
const hideHairTop = c.hat === "beanie" || c.hat === "cap" || c.hat === "chef";
const head = opts && opts.view === "head";
const HS = 1.42, BS = 0.74, NY = 140, DY = 386 - (NY + (386 - NY) * BS);
const headT = `translate(100 ${NY}) scale(${HS}) translate(-100 -${NY})`, bodyT = `translate(100 ${NY}) scale(1 ${BS}) translate(-100 -${NY})`;
const vb = head ? "14 14 172 200" : "0 0 200 400";
const id = "av" + (++UID);
const top = TOPC[c.topColor] || TOPC[0];
const G = (str, col, gid) => str.split(`fill="${col}"`).join(`fill="url(#${id}${gid})"`);
const coverHair = c.headwear === "tichel" && !c.hat;
const hideTop = hideHairTop || coverHair || ((c.headwear === "hasidhat" || c.headwear === "shtreimel") && !c.hat);
return `<svg class="hb-avatar hs-person pose-${pose}${opts && opts.cls ? " " + opts.cls : ""}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" overflow="visible">
      <defs>
        <radialGradient id="${id}s" cx="42%" cy="36%" r="72%"><stop offset="0" stop-color="${shade(skin, .16)}"/><stop offset=".55" stop-color="${skin}"/><stop offset="1" stop-color="${shade(skin, -.12)}"/></radialGradient>
        <linearGradient id="${id}h" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="${shade(hairCol, .26)}"/><stop offset=".5" stop-color="${hairCol}"/><stop offset="1" stop-color="${shade(hairCol, -.14)}"/></linearGradient>
        <linearGradient id="${id}t" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="${shade(top, .18)}"/><stop offset=".6" stop-color="${top}"/><stop offset="1" stop-color="${shade(top, -.12)}"/></linearGradient>
      </defs>
      ${head ? "" : `<ellipse cx="100" cy="386" rx="46" ry="7" fill="#1e3c6e" opacity=".12"/>`}
      <g transform="translate(0 ${DY.toFixed(1)})">
      <g transform="${headT}">${coverHair ? headwearBack(c) : G(hairBack(c, hairCol), hairCol, "h")}</g>
      <g class="av-body" transform="${bodyT}">
      ${legs(c, pose)}
      <rect x="92" y="130" width="16" height="22" rx="5" fill="${skinD}"/>
      ${G(torso(c, pose), top, "t")}
      ${outerwear(c)}
      </g>
      <g transform="${headT}"><g class="av-head hs-head">
        <circle cx="${ex1}" cy="92" r="9" fill="${skin}"/><circle cx="${ex2}" cy="92" r="9" fill="${skin}"/>
        <circle cx="${ex1}" cy="92" r="4.5" fill="${skinD}"/><circle cx="${ex2}" cy="92" r="4.5" fill="${skinD}"/>
        ${headShape(c, `url(#${id}s)`)}
        <path d="M66,128 Q100,148 134,128 Q120,140 100,141 Q80,140 66,128Z" fill="${skinD}" opacity=".25"/>
        <ellipse cx="73" cy="106" rx="7" ry="4" fill="#ff8f80" opacity=".35"/>
        <ellipse cx="127" cy="106" rx="7" ry="4" fill="#ff8f80" opacity=".35"/>
        <ellipse cx="100" cy="102" rx="3.6" ry="2.6" fill="${skinD}"/>
        <ellipse cx="101.4" cy="100.6" rx="1.4" ry="1" fill="#fff" opacity=".55"/>
        ${eyes(c, hairCol)}
        ${beard(c, hairCol)}
        <g class="av-mouth">${mouth(c)}</g>
        ${coverHair ? "" : hideTop ? (["long", "bob", "pony", "curlylong"].includes(c.hair) ? `<path d="M53,78 C52,92 53,102 54,108 L62,82Z M147,78 C148,92 147,102 146,108 L138,82Z" fill="${hairCol}"/>` : "") : G(hairFront(c, hairCol), hairCol, "h")}
        ${coverHair || hideTop || ["buzz"].includes(c.hair) ? "" : `<path d="M76,46 Q98,34 120,42" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".18"/>`}
        ${payot(c, hairCol)}
        <g transform="translate(0 ${c.headwear === "kippa" ? (HAIR_LIFT[c.hair] || 0) : 0})">${headwear(c)}</g>
        ${glasses(c)}
        <g transform="translate(0 ${c.hat === "crown" ? (HAIR_LIFT[c.hair] || 0) : 0})">${hat(c)}</g>
      </g></g>
      </g>
    </svg>`;
}
const TABS = [
{ id: "face",  name: "Лицо" },
{ id: "hair",  name: "Волосы" },
{ id: "wear",  name: "Одежда" },
{ id: "shop",  name: "Магазин ⭐" }
];
let cur = null, tryOn = null, tab = "face", doneCb = null;
function el(id) { return document.getElementById(id); }
function toastMsg(t) { if (typeof showToast === "function") showToast(t); }
function openEditor(cfg, onDone) {
cur = JSON.parse(JSON.stringify(cfg)); tryOn = null; tab = "face"; doneCb = onDone;
cur.gender = cur.gender || (typeof profile !== "undefined" && profile && profile.gender) || "m";
sanitize(cur);
document.querySelectorAll("body > section").forEach(s => { if (s.id !== "avatarEditor") s.hidden = true; });
el("avatarEditor").hidden = false;
renderTabs(); renderPanel(); renderPreview();
window.scrollTo(0, 0);
}
function shown() {
const c = Object.assign({}, cur);
if (tryOn) c[tryOn.slot] = tryOn.id;
return c;
}
function renderPreview() {
el("aePrev").innerHTML = svg(shown(), { pose: "stand" });
el("aeTry").hidden = !tryOn;
if (tryOn) el("aeTry").textContent = "Примерка: " + tryOn.name;
const p = el("aePrev"); p.classList.remove("bump"); void p.offsetWidth; p.classList.add("bump");
}
function renderTabs() {
el("aeTabs").innerHTML = TABS.map(t => `<button class="ae-tab ${t.id === tab ? "on" : ""}" data-t="${t.id}">${t.name}</button>`).join("");
el("aeTabs").querySelectorAll(".ae-tab").forEach(b => b.onclick = () => { tab = b.dataset.t; tryOn = null; renderTabs(); renderPanel(); renderPreview(); });
}
function optionRow(title, key, list, view) {
return `<div class="ae-group"><div class="ae-title">${title}</div><div class="ae-row">` +
list.filter(o => fits(o, cur.gender)).map(o => {
const c = Object.assign({}, cur, { [key]: o.id });
return `<button class="ae-opt ${cur[key] === o.id ? "on" : ""}" data-k="${key}" data-v="${o.id}">
          <span class="ae-mini">${svg(c, { view })}</span><span class="ae-cap">${o.name}</span></button>`;
}).join("") + `</div></div>`;
}
function swatchRow(title, key, colors) {
return `<div class="ae-group"><div class="ae-title">${title}</div><div class="ae-row sw">` +
colors.map((col, i) => `<button class="ae-sw ${cur[key] === i ? "on" : ""}" data-k="${key}" data-i="${i}" style="background:${col}"></button>`).join("") +
`</div></div>`;
}
function renderPanel() {
let h = "";
if (tab === "face") {
h += optionRow("Форма лица", "head", OPTIONS.head, "head");
h += swatchRow("Цвет кожи", "skin", SKIN);
h += optionRow("Глаза", "eyes", OPTIONS.eyes, "head");
h += optionRow("Улыбка", "mouth", OPTIONS.mouth, "head");
if (cur.gender !== "f") h += optionRow("Борода", "beard", OPTIONS.beard, "head");
} else if (tab === "hair") {
h += optionRow("Причёска", "hair", OPTIONS.hair, "head");
h += swatchRow("Цвет волос", "hairColor", HAIRC);
if (cur.gender !== "f") h += optionRow("Пейсы", "payot", OPTIONS.payot, "head");
} else if (tab === "wear") {
h += optionRow("Головной убор", "headwear", OPTIONS.headwear, "head");
if (cur.headwear === "kippa") h += swatchRow("Цвет кипы", "kippaColor", KIPPAC);
h += optionRow("Верх", "top", OPTIONS.top);
h += swatchRow("Цвет верха", "topColor", TOPC);
h += optionRow("Низ", "bottom", OPTIONS.bottom);
h += swatchRow("Цвет низа", "bottomColor", BOTC);
} else {
h += `<div class="ae-shop-note">Базовая одежда — бесплатно. Особые вещи можно будет купить за ⭐ Telegram Stars или рубли. Нажми на вещь, чтобы примерить.</div><div class="ae-shop">` +
SHOP.map(it => {
const owned = (cur.owned || []).includes(it.id), worn = cur[it.slot] === it.id;
const c = Object.assign({}, cur, { [it.slot]: it.id });
return `<div class="ae-item ${tryOn && tryOn.id === it.id ? "on" : ""}" data-id="${it.id}">
            <span class="ae-mini big">${svg(c, { view: it.slot === "outer" ? undefined : "head" })}</span>
            <span class="ae-cap">${it.name}</span>
            ${owned
? `<button class="ae-buy owned" data-wear="${it.id}">${worn ? "Снять" : "Надеть"}</button>`
: `<span class="ae-price">⭐ ${it.stars} · ${it.rub} ₽</span><button class="ae-buy" data-buy="${it.id}">🔒 Купить</button>`}
          </div>`;
}).join("") + `</div>`;
}
el("aePanel").innerHTML = h;
el("aePanel").querySelectorAll(".ae-opt").forEach(b => b.onclick = () => { cur[b.dataset.k] = b.dataset.v; tick(); });
el("aePanel").querySelectorAll(".ae-sw").forEach(b => b.onclick = () => { cur[b.dataset.k] = +b.dataset.i; tick(); });
el("aePanel").querySelectorAll(".ae-item").forEach(card => card.onclick = e => {
const it = SHOP.find(x => x.id === card.dataset.id);
if (e.target.dataset.buy) { toastMsg("Покупки появятся совсем скоро ✨"); return; }
if (e.target.dataset.wear) { cur[it.slot] = cur[it.slot] === it.id ? null : it.id; tryOn = null; tick(); return; }
tryOn = tryOn && tryOn.id === it.id ? null : it; renderPanel(); renderPreview();
});
}
function tick() {
if (typeof vibrate === "function") vibrate("success");
renderPanel(); renderPreview();
}
function initEditor() {
if (!el("avatarEditor")) return;
el("aeDone").onclick = () => {
SHOP.forEach(it => { if (cur[it.slot] === it.id && !(cur.owned || []).includes(it.id)) cur[it.slot] = null; });
el("avatarEditor").hidden = true;
if (doneCb) doneCb(cur);
};
}
document.addEventListener("DOMContentLoaded", initEditor);
if (document.readyState !== "loading") initEditor();
const CHARS = {
david:  { gender: "m", head: "round", skin: 0, hair: "curly", hairColor: 0, eyes: "round", mouth: "grin", top: "tee", topColor: 0, bottom: "jeans", bottomColor: 0 },
tzila:  { gender: "f", head: "oval", skin: 1, hair: "long", hairColor: 2, eyes: "lashes", mouth: "smile", top: "tee", topColor: 1, bottom: "jeans", bottomColor: 1, body: "slim" },
seller: { gender: "m", skin: 2, hair: "short", hairColor: 0, beard: "short", mouth: "grin", top: "tee", topColor: 2, bottom: "jeans", bottomColor: 2, hat: "chef" },
grocer: { gender: "m", skin: 2, hair: "short", hairColor: 1, beard: "short", headwear: "kippa", top: "shirt", topColor: 4, bottom: "jeans", bottomColor: 0 },
driver: { gender: "m", skin: 1, hair: "short", hairColor: 5, beard: "stubble", top: "shirt", topColor: 0, bottom: "jeans", bottomColor: 2, hat: "cap" }
};
function charSVG(name, opts) {
const cfg = CHARS[name]; if (!cfg) return "";
return svg(sanitize(Object.assign(defaults(cfg.gender), cfg)), opts);
}
window.HirbisAvatar = { svg, defaults, sanitize, openEditor, pickHero, OPTIONS, SHOP, SKIN, HAIRC, TOPC, BOTC, KIPPAC, CHARS, charSVG };
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== scene.js ===== */
try {
(function () {
"use strict";
const W = 360, H = 700;
const ASSETS = "assets/";
const TEXT = {
country:  { he: "יִשְׂרָאֵל", ru: "Израиль" },
hereIAm:  { ru: "Эй! Я здесь!" },
welcome:  { he: { m: "בָּרוּךְ הַבָּא", f: "בְּרוּכָה הַבָּאָה" }, ru: "Добро пожаловать в Израиль!" },
hello:    { m: "Шалом, Давид! Как же я рад тебя видеть!", f: "Шалом, Циля! Как же я рада тебя видеть!" },
taxi:     { he: "מוֹנִית", ru: "Такси!" },
hungry:   { m: "Ты голоден? Едем за шаурмой!", f: "Ты голодна? Едем за шаурмой!" },
yes:      { ru: "Ещё как!" },
arrived:  { ru: "Приехали! Заказываешь ты — на иврите 😉" },
drive:    { ru: "Садись, поехали! По дороге кое-что расскажу 😉" },
final:    { small: "Квест", big: "Первая шаурма", sub: "Закажи шаурму на иврите" }
};
const C = {
blue: "#5aa9f0", blueD: "#3a8ad6", blueL: "#cfe8fb", sky: "#e6f3fd",
orange: "#ff8a35", orangeL: "#ff9f43", ink: "#191b29",
sand: "#f6e4c0", green: "#7cc490", greenD: "#5aa874", grey: "#c9d6e3"
};
const LOOK = {
david: { custom: "david" },
tzila: { custom: "tzila" },
playerM: { skin: "#f1c9a8", hair: "short", hairC: "#6b4a32", top: "#6fbfb4", bottom: "#3a4660", shoes: "#ffffff" },
playerF: { skin: "#f1c9a8", hair: "long", hairC: "#5a3a26", top: "#6fbfb4", bottom: "#3a4660", shoes: "#ffffff" },
seller: { char: "seller", skin: "#e8b48c", hair: "short", hairC: "#2b211c", top: "#ffffff", bottom: "#ffffff", shoes: C.ink, hat: "chef", beard: true },
grocer: { char: "grocer", skin: "#d9a27a", hair: "short", hairC: "#4a3a2e", top: "#3f8f5a", bottom: "#2f3b52", shoes: C.ink, hat: "kippa", beard: true },
driver: { char: "driver", skin: "#eabd98", hair: "short", hairC: "#444", top: "#8fa8c8", bottom: "#34405e", shoes: C.ink, hat: "cap" }
};
function davidSVG() {
const skin = "#f4c39a", skinD = "#e5a77c", hair = "#2b2130", hairL = "#463949";
const tee = "#1f7fd6", teeD = "#1766b3", jeans = "#1f2d4f", cuff = "#3b4b72";
let curls = "";
const ring = [[22,44,8],[21,33,9],[25,22,10],[33,13,10],[43,8,10],[54,7,10],[64,10,10],[73,17,10],[78,28,9],[79,39,8],[30,30,8],[50,16,9],[68,26,8],[40,20,8],[59,18,8]];
ring.forEach(([x, y, r]) => { curls += `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#hsDavH)"/>`; });
let swirls = "";
[[26,24],[38,12],[52,9],[66,14],[75,27],[23,37],[46,20],[61,21]].forEach(([x, y]) => {
swirls += `<path d="M${x - 3},${y + 1} q1,-4 4,-3 q3,1 1,4" stroke="${hairL}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
});
const shoe = (x, flip) => `<path d="M${x - 9},190 Q${x - 9},182 ${x - 2},181 L${x + 5},181 Q${x + 11},183 ${x + 12},190 Z" fill="#f4f6f9"/>
      <rect x="${x - 10}" y="189" width="${23}" height="4" rx="2" fill="#c9d1db"/>
      <path d="M${x - 3},183.5 l5,0 M${x - 3},186 l5,0" stroke="#c9d1db" stroke-width="1.1"/>`;
return `<svg viewBox="0 0 100 200" class="hs-person hs-david" overflow="visible">
      <defs>
        <radialGradient id="hsDavS" cx="42%" cy="36%" r="72%"><stop offset="0" stop-color="#fbd5b4"/><stop offset=".55" stop-color="#f4c39a"/><stop offset="1" stop-color="#dca47c"/></radialGradient>
        <linearGradient id="hsDavH" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#4a3b4e"/><stop offset=".5" stop-color="#2b2130"/><stop offset="1" stop-color="#1e1722"/></linearGradient>
        <linearGradient id="hsDavT" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#4a9be4"/><stop offset=".6" stop-color="#1f7fd6"/><stop offset="1" stop-color="#1766b3"/></linearGradient>
      </defs>
      <g transform="translate(0 66) scale(1 1.104) translate(0 -78)">
      <g class="hs-leg hs-leg-l">
        <rect x="36.5" y="124" width="13" height="55" rx="3" fill="${jeans}"/>
        <rect x="36" y="174" width="14" height="6" rx="2" fill="${cuff}"/>${shoe(42)}</g>
      <g class="hs-leg hs-leg-r">
        <rect x="50.5" y="124" width="13" height="55" rx="3" fill="${jeans}"/>
        <rect x="50" y="174" width="14" height="6" rx="2" fill="${cuff}"/>${shoe(58)}</g>
      <path d="M35,124 L65,124 L65,134 L35,134Z" fill="${jeans}"/>
      <g class="hs-arm hs-arm-l">
        <rect x="21.5" y="100" width="8" height="34" rx="4" fill="${skin}"/>
        <path d="M21,133 q-1,6 3,8 q3,1 5,-1 l1,-6 q-1,-4 -5,-4 q-3,0 -4,3Z" fill="${skin}"/>
        <path d="M24,88 Q30,84 34,88 L33,104 Q27,106 20,103 Z" fill="${tee}"/>
        <path d="M20,101 Q27,104 33,102 L33,105 Q27,107 20,104Z" fill="${teeD}"/></g>
      <g class="hs-arm hs-arm-r">
        <rect x="70.5" y="100" width="8" height="34" rx="4" fill="${skin}"/>
        <path d="M79,133 q1,6 -3,8 q-3,1 -5,-1 l-1,-6 q1,-4 5,-4 q3,0 4,3Z" fill="${skin}"/>
        <path d="M76,88 Q70,84 66,88 L67,104 Q73,106 80,103 Z" fill="${tee}"/>
        <path d="M80,101 Q73,104 67,102 L67,105 Q73,107 80,104Z" fill="${teeD}"/></g>
      <path d="M31,92 Q32,86 42,85 L58,85 Q68,86 69,92 L68,128 Q50,131 32,128Z" fill="url(#hsDavT)"/>
      <path d="M58,92 Q63,100 62,124 L68,124 L68,96Z" fill="${teeD}" opacity=".45"/>
      <rect x="44.5" y="78" width="11" height="10" rx="3" fill="${skinD}"/>
      <path d="M42,85.5 Q50,91 58,85.5" stroke="${teeD}" stroke-width="2.4" fill="none"/>
      </g>
      <g transform="translate(50 70) scale(.7) translate(-50 -87)"><g class="hs-head">
        <circle cx="22.5" cy="50" r="6" fill="${skin}"/><circle cx="77.5" cy="50" r="6" fill="${skin}"/>
        <circle cx="22.5" cy="50" r="3" fill="${skinD}"/><circle cx="77.5" cy="50" r="3" fill="${skinD}"/>
        <path d="M23,46 Q23,20 50,20 Q77,20 77,46 Q77,70 64,79 Q50,87 36,79 Q23,70 23,46Z" fill="url(#hsDavS)"/>
        <path d="M26,56 Q27,74 38,80 Q50,87 62,80 Q73,74 74,56 Q70,70 61,73 Q50,69 39,73 Q30,70 26,56Z" fill="#a9785a" opacity=".42"/>
        <path d="M42,62 Q50,59 58,62" stroke="#a9785a" stroke-width="2" fill="none" opacity=".5" stroke-linecap="round"/>
        <ellipse cx="31" cy="60" rx="5" ry="3" fill="#ff8f80" opacity=".4"/><ellipse cx="69" cy="60" rx="5" ry="3" fill="#ff8f80" opacity=".4"/>
        <g class="hs-eyes">
          <ellipse cx="39" cy="46" rx="7" ry="7.5" fill="#fff"/><ellipse cx="61" cy="46" rx="7" ry="7.5" fill="#fff"/>
          <circle cx="39.5" cy="47" r="5" fill="#8a5222"/><circle cx="60.5" cy="47" r="5" fill="#8a5222"/>
          <circle cx="39.5" cy="47.5" r="2.6" fill="#24150e"/><circle cx="60.5" cy="47.5" r="2.6" fill="#24150e"/>
          <circle cx="41.2" cy="45" r="1.6" fill="#fff"/><circle cx="62.2" cy="45" r="1.6" fill="#fff"/>
        </g>
        <path d="M30,36 Q38,30 46,35" stroke="${hair}" stroke-width="3.8" fill="none" stroke-linecap="round"/>
        <path d="M54,35 Q62,30 70,36" stroke="${hair}" stroke-width="3.8" fill="none" stroke-linecap="round"/>
        <ellipse cx="50" cy="56" rx="3.2" ry="2.4" fill="${skinD}"/>
        <path d="M39,63.5 Q50,76 61,63.5 Q50,66.5 39,63.5Z" fill="#7a2630"/>
        <path d="M40.5,64 Q50,67 59.5,64 L58.8,66.2 Q50,69 41.2,66.2Z" fill="#fff"/>
        <ellipse cx="50" cy="70.6" rx="4.4" ry="2" fill="#ff6b6b"/>
        <path d="M22,46 Q19,14 50,12 Q81,14 78,46 Q74,30 50,28 Q28,29 22,46Z" fill="${hair}"/>
        ${curls}${swirls}
      </g></g>
    </svg>`;
}
function tzilaSVG() {
const skin = "#f0c19c", skinD = "#e0a882", hair = "#7a4a2e", hairL = "#93603f", hairD = "#633a22";
const tee = "#ef9a62", teeD = "#dc8550", jeans = "#c7d3d0", cuff = "#b2c0bd", shoeC = "#6aa0c4";
const shoe = (x) => `<path d="M${x - 8},190 Q${x - 8},182 ${x - 1},181 L${x + 5},181 Q${x + 10},183 ${x + 11},190Z" fill="${shoeC}"/>
      <rect x="${x - 9}" y="189" width="21" height="4" rx="2" fill="#eef2f6"/>
      <path d="M${x - 2},183.4 l4.4,0 M${x - 2},185.8 l4.4,0" stroke="#fff" stroke-width="1"/>`;
const freckles = [[43.5,51],[45.5,52.6],[42,53],[56.5,51],[54.5,52.6],[58,53],[47.5,50.2],[52.5,50.2]]
.map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".55" fill="#cf9473" opacity=".75"/>`).join("");
const eye = (x) => `<ellipse cx="${x}" cy="44" rx="4.4" ry="4.8" fill="#fff"/>
      <circle cx="${x + .3}" cy="44.6" r="3" fill="#7c9c5c"/><circle cx="${x + .3}" cy="44.8" r="1.6" fill="#22301a"/>
      <circle cx="${x + 1.3}" cy="43.4" r=".95" fill="#fff"/>`;
return `<svg viewBox="0 0 100 200" class="hs-person hs-david hs-tzila" overflow="visible">
      <defs>
        <radialGradient id="hsTzS" cx="42%" cy="36%" r="72%"><stop offset="0" stop-color="#f8d3b4"/><stop offset=".55" stop-color="#f0c19c"/><stop offset="1" stop-color="#d9a681"/></radialGradient>
        <linearGradient id="hsTzH" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#9a6a48"/><stop offset=".5" stop-color="#7a4a2e"/><stop offset="1" stop-color="#5e3620"/></linearGradient>
        <linearGradient id="hsTzT" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#f6b483"/><stop offset=".6" stop-color="#ef9a62"/><stop offset="1" stop-color="#d9844f"/></linearGradient>
      </defs>
      <path fill="url(#hsTzH)" d="M25,40 Q23,11 50,10 Q77,11 75,40 L77,62 Q81,74 77,86 Q81,98 76,108 Q70,116 62,112 L38,112 Q30,116 24,108 Q19,98 23,86 Q19,74 23,62Z"/>
      <path d="M24,88 Q21,98 26,106 M76,88 Q79,98 74,106" stroke="${hairD}" stroke-width="1.2" fill="none" opacity=".55"/>
      <g class="hs-leg hs-leg-l"><rect x="41" y="122" width="8.5" height="54" rx="3" fill="${jeans}"/>
        <rect x="40.5" y="171" width="9.5" height="6" rx="2" fill="${cuff}"/><rect x="42" y="176" width="6.5" height="5" fill="${skin}"/>${shoe(44)}</g>
      <g class="hs-leg hs-leg-r"><rect x="50.5" y="122" width="8.5" height="54" rx="3" fill="${jeans}"/>
        <rect x="50" y="171" width="9.5" height="6" rx="2" fill="${cuff}"/><rect x="51.5" y="176" width="6.5" height="5" fill="${skin}"/>${shoe(55)}</g>
      <path d="M39.5,120 L60.5,120 L61,131 L39,131Z" fill="${jeans}"/>
      <path d="M50,121 L50,130" stroke="${cuff}" stroke-width=".8"/>
      <g class="hs-arm hs-arm-l"><rect x="28.6" y="80" width="6.8" height="42" rx="3.4" fill="${skin}"/>
        <ellipse cx="32" cy="123.5" rx="3.8" ry="4.4" fill="${skin}"/>
        <rect x="27.2" y="75" width="9.6" height="18" rx="4.6" fill="${tee}"/><rect x="27.2" y="90" width="9.6" height="3" rx="1.5" fill="${teeD}"/></g>
      <g class="hs-arm hs-arm-r"><rect x="64.6" y="80" width="6.8" height="42" rx="3.4" fill="${skin}"/>
        <ellipse cx="68" cy="123.5" rx="3.8" ry="4.4" fill="${skin}"/>
        <rect x="63.2" y="75" width="9.6" height="18" rx="4.6" fill="${tee}"/><rect x="63.2" y="90" width="9.6" height="3" rx="1.5" fill="${teeD}"/></g>
      <rect x="46" y="63" width="8" height="13" rx="2.5" fill="${skinD}"/>
      <path d="M35,82 Q36,76 43,75 L57,75 Q64,76 65,82 L64,123 Q50,126 36,123Z" fill="url(#hsTzT)"/>
      <path d="M57,80 Q61,92 60,121 L64,121 L64.6,84Z" fill="${teeD}" opacity=".45"/>
      <path d="M44,75.6 Q50,80 56,75.6" stroke="${teeD}" stroke-width="1.6" fill="none"/>
      <g transform="translate(0 -1)"><g class="hs-head">
        <circle cx="28" cy="45" r="3.8" fill="${skin}"/><circle cx="72" cy="45" r="3.8" fill="${skin}"/>
        <circle cx="72.4" cy="50.4" r="1.1" fill="#e8a25c"/>
        <path d="M28.5,43 Q28.5,20 50,20 Q71.5,20 71.5,43 Q71.5,59 62,65.5 Q50,71 38,65.5 Q28.5,59 28.5,43Z" fill="url(#hsTzS)"/>
        <ellipse cx="36" cy="53" rx="3.8" ry="2.2" fill="#ff9c8a" opacity=".35"/><ellipse cx="64" cy="53" rx="3.8" ry="2.2" fill="#ff9c8a" opacity=".35"/>
        ${freckles}
        <g class="hs-eyes">${eye(41.5)}${eye(58.5)}</g>
        <path d="M37,40.6 l-2.2,-1.2 M37.6,39.4 l-1.2,-1.9 M63,40.6 l2.2,-1.2 M62.4,39.4 l1.2,-1.9" stroke="#3a2418" stroke-width=".9" stroke-linecap="round"/>
        <path d="M37.4,37 Q41.5,34.4 45.6,36.4" stroke="${hairD}" stroke-width="1.3" fill="none" stroke-linecap="round"/>
        <path d="M54.4,36.4 Q58.5,34.4 62.6,37" stroke="${hairD}" stroke-width="1.3" fill="none" stroke-linecap="round"/>
        <ellipse cx="50" cy="50.4" rx="1.7" ry="1.2" fill="${skinD}"/>
        <path d="M44.4,56 Q50,62.8 55.6,56 Q50,57.6 44.4,56Z" fill="#8a3438"/>
        <path d="M45.4,56.3 Q50,57.9 54.6,56.3 L54.1,57.5 Q50,59 45.9,57.5Z" fill="#fff"/>
        <path d="M27,47 Q23,15 51,16 Q77,17 73,46 Q70,32 62,27 Q55,33 44,31 Q34,31 27,47Z" fill="url(#hsTzH)"/>
        <path d="M33,30 Q44,22 58,22 M38,27 Q48,21 62,24" stroke="${hairL}" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".8"/>
        <rect x="63" y="25" width="6.6" height="6.6" rx="1.6" fill="#e8874a" transform="rotate(14 66.3 28.3)"/>
        <path d="M65,27.4 q1.4,-1 2.6,.3 q.8,1.2 -.6,2" stroke="#c96f39" stroke-width=".7" fill="none"/>
      </g></g>
    </svg>`;
}
function personSVG(o) {
if (window.HirbisAvatar && HirbisAvatar.charSVG) {
const key = o.custom === "david" || o.custom === "tzila" ? o.custom : o.char;
if (key && HirbisAvatar.CHARS[key]) return HirbisAvatar.charSVG(key, { pose: "stand", cls: o.custom ? "hs-david" + (key === "tzila" ? " hs-tzila" : "") : "" });
if (o === LOOK.playerM || o === LOOK.playerF) return HirbisAvatar.svg(HirbisAvatar.defaults(o === LOOK.playerF ? "f" : "m"), { pose: "stand" });
}
if (o.custom === "tzila") return tzilaSVG();
if (o.custom === "david") return davidSVG();
if (o.custom === "avatar" && window.HirbisAvatar) return HirbisAvatar.svg(o.cfg, { pose: "stand" });
const legC = o.legs || o.bottom;
const backHair = o.hair === "long"
? `<path d="M24,46 Q22,13 50,13 Q78,13 76,46 L79,98 Q64,106 50,99 Q36,106 21,98Z" fill="${o.hairC}"/>` : "";
const lower = o.skirt
? `<path d="M31,110 L69,110 L78,146 Q50,152 22,146Z" fill="${o.bottom}"/>`
: `<rect x="31" y="108" width="38" height="26" rx="8" fill="${o.bottom}"/>`;
let hair = "";
if (o.hair === "curly") {
hair = `<path d="M26,46 Q22,18 50,18 Q78,18 74,46 Q70,30 50,31 Q32,31 26,46Z" fill="${o.hairC}"/>
        <circle cx="32" cy="27" r="8" fill="${o.hairC}"/><circle cx="43" cy="20" r="9" fill="${o.hairC}"/>
        <circle cx="56" cy="19" r="9" fill="${o.hairC}"/><circle cx="67" cy="26" r="8" fill="${o.hairC}"/>`;
} else if (o.hair === "long") {
hair = `<path d="M27,46 Q28,20 50,20 Q72,20 73,46 Q64,30 46,31 Q34,33 27,46Z" fill="${o.hairC}"/>
        <circle cx="66" cy="27" r="4" fill="${C.orange}"/>`;
} else {
hair = `<path d="M26,44 Q24,19 50,19 Q76,19 74,44 Q66,30 50,30 Q34,30 26,44Z" fill="${o.hairC}"/>`;
}
let hat = "";
if (o.hat === "chef") hat = `<path d="M30,34 Q18,16 34,12 Q38,0 52,4 Q66,-2 70,12 Q84,16 70,34Z" fill="#fff"/><rect x="29" y="28" width="42" height="9" rx="3" fill="#eef4fa"/>`;
if (o.hat === "cap") hat = `<path d="M27,36 Q28,16 50,16 Q72,16 73,36Z" fill="${C.blueD}"/><rect x="60" y="32" width="24" height="5" rx="2.5" fill="${C.blueD}"/>`;
if (o.hat === "kippa") hat = `<path d="M37,21 Q50,9 63,21 Q50,17 37,21Z" fill="#2f3b52"/>`;
const beard = o.beard ? `<path d="M32,52 Q34,72 50,72 Q66,72 68,52 Q60,62 50,62 Q40,62 32,52Z" fill="${o.hairC}"/>` : "";
return `<svg viewBox="0 0 100 200" class="hs-person" overflow="visible">
      ${backHair}
      <g class="hs-leg hs-leg-l"><rect x="36" y="124" width="12" height="58" rx="6" fill="${legC}"/><ellipse cx="41" cy="184" rx="10" ry="6" fill="${o.shoes}"/></g>
      <g class="hs-leg hs-leg-r"><rect x="52" y="124" width="12" height="58" rx="6" fill="${legC}"/><ellipse cx="59" cy="184" rx="10" ry="6" fill="${o.shoes}"/></g>
      ${lower}
      <rect x="30" y="72" width="40" height="52" rx="14" fill="${o.top}"/>
      <g class="hs-arm hs-arm-l"><rect x="20" y="76" width="11" height="50" rx="5.5" fill="${o.top}"/><circle cx="25.5" cy="128" r="6" fill="${o.skin}"/></g>
      <g class="hs-arm hs-arm-r"><rect x="69" y="76" width="11" height="50" rx="5.5" fill="${o.top}"/><circle cx="74.5" cy="128" r="6" fill="${o.skin}"/></g>
      <rect x="45" y="62" width="10" height="14" rx="3" fill="${o.skin}"/>
      <circle cx="27.5" cy="48" r="4.5" fill="${o.skin}"/><circle cx="72.5" cy="48" r="4.5" fill="${o.skin}"/>
      <circle cx="50" cy="45" r="23" fill="${o.skin}"/>
      ${beard}
      <circle cx="42" cy="45" r="3" fill="${C.ink}"/><circle cx="58" cy="45" r="3" fill="${C.ink}"/>
      <circle cx="43" cy="44" r="1" fill="#fff"/><circle cx="59" cy="44" r="1" fill="#fff"/>
      <ellipse cx="36" cy="53" rx="4" ry="2.5" fill="#ff9f8a" opacity=".55"/><ellipse cx="64" cy="53" rx="4" ry="2.5" fill="#ff9f8a" opacity=".55"/>
      <path d="M44,55 Q50,60 56,55" stroke="${C.ink}" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${hair}${hat}
    </svg>`;
}
function suitcaseSVG() {
return `<svg viewBox="0 0 50 74" overflow="visible">
      <rect x="21" y="0" width="3" height="22" fill="#9fb0c2"/><rect x="29" y="0" width="3" height="22" fill="#9fb0c2"/>
      <rect x="18" y="0" width="17" height="5" rx="2.5" fill="#7d8ea2"/>
      <g filter="url(#hsPaper)"><rect x="4" y="18" width="44" height="46" rx="8" fill="${C.orange}"/></g>
      <rect x="14" y="20" width="5" height="42" fill="#fff" opacity=".45"/><rect x="33" y="20" width="5" height="42" fill="#fff" opacity=".45"/>
      <circle cx="26" cy="34" r="5" fill="${C.blue}"/>
      <g class="hs-wheel"><circle cx="13" cy="68" r="5" fill="${C.ink}"/><circle cx="13" cy="68" r="1.6" fill="#ccc"/></g>
      <g class="hs-wheel"><circle cx="39" cy="68" r="5" fill="${C.ink}"/><circle cx="39" cy="68" r="1.6" fill="#ccc"/></g>
    </svg>`;
}
function planeSVG() {
let win = "";
for (let x = 58; x <= 156; x += 10) win += `<circle cx="${x}" cy="37" r="2.4" fill="${C.blue}"/>`;
return `<svg viewBox="0 0 200 80" overflow="visible">
      <path d="M98,30 L134,30 L114,16 L104,16Z" fill="#c4d5e6"/>
      <path d="M30,30 L12,4 Q10,1 14,1 L30,1 Q34,1 37,5 L58,30Z" fill="${C.orange}"/>
      <g filter="url(#hsPaper)"><path d="M18,40 Q16,28 34,28 L168,28 Q192,30 198,42 Q192,54 168,54 L40,54 Q22,52 18,40Z" fill="#fff"/></g>
      <path d="M170,31 Q186,33 192,39 L181,39 Q177,34 170,34Z" fill="${C.blueD}"/>
      <rect x="30" y="46" width="150" height="3" rx="1.5" fill="${C.blue}"/>
      ${win}
      <path d="M22,37 L6,35 Q2,35 4,39 L24,43Z" fill="#ffb27a"/>
      <g class="hs-gear"><rect x="62" y="52" width="3" height="12" fill="#8a97a6"/><circle cx="63.5" cy="67" r="4" fill="#2a2d3d"/>
        <rect x="150" y="52" width="3" height="12" fill="#8a97a6"/><circle cx="151.5" cy="67" r="4" fill="#2a2d3d"/></g>
      <g filter="url(#hsPaper)"><path d="M84,47 L126,47 L108,64 L96,64Z" fill="#dbe7f3"/></g>
      <ellipse cx="104" cy="60" rx="12" ry="5" fill="#c9d8e8"/><ellipse cx="115" cy="60" rx="2" ry="4.5" fill="${C.orange}"/>
    </svg>`;
}
function cloud(x, y, s) {
return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#hsPaper)"><path d="M0,30 Q0,14 16,14 Q20,0 38,2 Q52,-6 62,10 Q80,8 80,24 Q86,32 76,36 L6,36 Q0,36 0,30Z" fill="#fff"/></g>`;
}
function palm(x, base, s) {
return `<g transform="translate(${x},${base}) scale(${s})">
      <g filter="url(#hsPaper)"><path d="M-6,0 Q-10,-90 6,-172 L15,-170 Q2,-90 8,0Z" fill="#cf9f6e"/></g>
      <path d="M-5,-40 L7,-40 M-4,-80 L7,-80 M0,-120 L10,-120" stroke="#b8865a" stroke-width="2"/>
      <g transform="translate(10,-172)"><g class="hs-frond">
        <path d="M0,0 Q-44,-34 -86,-4 Q-44,-16 0,8Z" fill="${C.greenD}"/>
        <path d="M0,0 Q44,-34 86,-4 Q44,-16 0,8Z" fill="${C.greenD}"/>
        <path d="M0,0 Q-30,-50 -64,-50 Q-28,-30 0,6Z" fill="${C.green}"/>
        <path d="M0,0 Q30,-50 64,-50 Q28,-30 0,6Z" fill="${C.green}"/>
        <path d="M0,2 Q-40,6 -66,40 Q-30,16 0,8Z" fill="${C.green}"/>
        <path d="M0,2 Q40,6 66,40 Q30,16 0,8Z" fill="${C.green}"/>
        <circle cx="-5" cy="8" r="5" fill="#a8743f"/><circle cx="5" cy="9" r="5" fill="#a8743f"/>
      </g></g>
    </g>`;
}
function sunSVG(cx, cy) {
let rays = "";
for (let i = 0; i < 12; i++) rays += `<rect x="-3" y="-62" width="6" height="16" rx="3" fill="#ffd27a" transform="rotate(${i * 30})"/>`;
return `<g transform="translate(${cx},${cy})"><g class="hs-rays">${rays}</g>
      <circle r="40" fill="#ffe7b8" opacity=".6"/><circle r="30" fill="#ffc46b" filter="url(#hsPaper)"/></g>`;
}
function bldg(x, w, h, col, base) {
base = base || 560;
let s = `<g filter="url(#hsPaper)"><rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${col}"/></g>`;
for (let y = base - h + 16; y < base - 24; y += 28) {
for (let wx = x + 8; wx < x + w - 14; wx += 18) s += `<rect x="${wx}" y="${y}" width="10" height="12" rx="2" fill="#a9d2f3"/>`;
s += `<rect x="${x - 3}" y="${y + 15}" width="${w + 6}" height="5" rx="2.5" fill="#fff" filter="url(#hsPaper)"/>`;
}
return s;
}
function bgFlight() {
let city = "";
[[150,16,26,"#e9f2fb"],[168,12,40,"#d7e7f6"],[182,20,22,"#fff"],[206,14,66,"#dbe9f6"],[224,16,58,"#cfe2f3"],
[244,14,74,"#e5eff9"],[262,22,30,"#fff"],[288,12,46,"#d7e7f6"],[302,26,24,"#eef5fd"],[330,14,38,"#dbe9f6"],[346,20,26,"#fff"]]
.forEach(b => { city += `<rect x="${b[0]}" y="${472 - b[2]}" width="${b[1]}" height="${b[2]}" fill="${b[3]}"/>`; });
let dashes = "", lights = "";
for (let x = 6; x < 360; x += 40) dashes += `<rect x="${x}" y="626" width="22" height="3" rx="1.5" fill="#fff"/>`;
for (let x = 10; x < 360; x += 30) lights += `<circle cx="${x}" cy="611" r="2" fill="${C.orangeL}"/><circle cx="${x}" cy="645" r="2" fill="${C.orangeL}"/>`;
return `<svg class="hs-bg" viewBox="0 0 360 700" width="360" height="700">
      <defs><linearGradient id="hsSky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9ddf7"/><stop offset="1" stop-color="#f3faff"/></linearGradient></defs>
      <rect width="360" height="700" fill="url(#hsSky1)"/>
      ${sunSVG(290, 112)}
      <g filter="url(#hsPaper)">${city}</g>
      <rect y="472" width="360" height="125" fill="#8fd0f0"/>
      <path d="M20,505 q10,-5 20,0 t20,0 M140,530 q10,-5 20,0 t20,0 M250,500 q10,-5 20,0 t20,0 M60,560 q10,-5 20,0 t20,0 M290,560 q10,-5 20,0 t20,0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>
      <path d="M0,590 Q90,576 180,584 T360,580 L360,606 L0,606Z" fill="${C.sand}" filter="url(#hsPaper)"/>
      <rect y="603" width="360" height="97" fill="#d9edd2"/>
      <rect y="612" width="360" height="32" fill="#b7c3cf" filter="url(#hsPaper)"/>
      ${dashes}${lights}
      ${palm(26, 604, .38)}${palm(338, 602, .32)}
    </svg>`;
}
function bgHall() {
let floor = "";
[612, 640, 676].forEach(y => floor += `<line x1="0" y1="${y}" x2="360" y2="${y}" stroke="#d3e1ee" stroke-width="2"/>`);
[-60, 40, 140, 240, 340, 440].forEach(x => floor += `<line x1="${x + 40}" y1="588" x2="${x}" y2="700" stroke="#d3e1ee" stroke-width="2"/>`);
let lamps = "";
[60, 180, 300].forEach(x => lamps += `<ellipse cx="${x}" cy="40" rx="30" ry="6" fill="#fff"/><ellipse cx="${x}" cy="40" rx="30" ry="6" fill="#fff6dc" opacity=".8"/>`);
return `<svg class="hs-bg" viewBox="0 0 360 700" width="360" height="700">
      <defs>
        <linearGradient id="hsGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0f8"/><stop offset="1" stop-color="#eef7ff"/></linearGradient>
        <clipPath id="hsWin"><rect x="8" y="68" width="344" height="214"/></clipPath>
      </defs>
      <rect width="360" height="700" fill="#f4f9fe"/>
      <rect width="360" height="58" fill="#eaf3fc"/>${lamps}
      <rect x="0" y="60" width="360" height="230" fill="#dcebf8"/>
      <rect x="8" y="68" width="344" height="214" fill="url(#hsGlass)"/>
      <g clip-path="url(#hsWin)" opacity=".9">
        ${palm(60, 290, .55)}${palm(300, 290, .45)}
        <path d="M200,282 L214,214 L236,214 L232,282Z" fill="${C.orange}" opacity=".85"/>
        <rect x="8" y="262" width="344" height="20" fill="#cfe2f3"/>
      </g>
      <rect x="92" y="68" width="6" height="214" fill="#dcebf8"/><rect x="178" y="68" width="6" height="214" fill="#dcebf8"/><rect x="264" y="68" width="6" height="214" fill="#dcebf8"/>
      <line x1="94" y1="290" x2="94" y2="320" stroke="#b5c7d8" stroke-width="3"/><line x1="266" y1="290" x2="266" y2="320" stroke="#b5c7d8" stroke-width="3"/>
      <g filter="url(#hsPaper)"><rect x="34" y="316" width="292" height="74" rx="14" fill="${C.blue}"/></g>
      <text x="180" y="348" text-anchor="middle" font-size="26" font-weight="700" fill="#fff" font-family="Arial, 'DejaVu Sans', sans-serif">ברוכים הבאים</text>
      <text x="180" y="376" text-anchor="middle" font-size="18" font-weight="600" fill="#fff" font-family="-apple-system, 'Segoe UI', Roboto, sans-serif">Добро пожаловать</text>
      <rect y="560" width="360" height="8" fill="#d4e7f8"/>
      <rect x="12" y="408" width="132" height="180" rx="6" fill="#c9dbec" filter="url(#hsPaper)"/>
      <rect x="18" y="414" width="120" height="174" fill="#9fbcd6"/>
      <g class="hs-door hs-door-l"><rect x="18" y="414" width="60" height="174" fill="#e4f2fd" opacity=".95"/><rect x="72" y="480" width="3" height="34" rx="1.5" fill="#9fb7cc"/></g>
      <g class="hs-door hs-door-r"><rect x="78" y="414" width="60" height="174" fill="#e4f2fd" opacity=".95"/><rect x="81" y="480" width="3" height="34" rx="1.5" fill="#9fb7cc"/></g>
      <rect y="588" width="360" height="112" fill="#e2ecf6"/>${floor}
      <g filter="url(#hsPaper)">
        <ellipse cx="300" cy="528" rx="9" ry="26" fill="${C.greenD}" transform="rotate(-25 300 548)"/>
        <ellipse cx="320" cy="526" rx="9" ry="28" fill="${C.green}" transform="rotate(20 320 548)"/>
        <ellipse cx="310" cy="520" rx="9" ry="30" fill="${C.green}"/>
        <path d="M290,548 L330,548 L324,588 L296,588Z" fill="${C.orangeL}"/>
      </g>
    </svg>`;
}
function bgStreetSky() {
return `<svg class="hs-bg" viewBox="0 0 360 700" width="360" height="700">
      <defs><linearGradient id="hsSky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9ddf7"/><stop offset="1" stop-color="#f3faff"/></linearGradient></defs>
      <rect width="360" height="700" fill="url(#hsSky3)"/>
      ${sunSVG(74, 104)}
      ${cloud(190, 70, .8)}${cloud(280, 150, .55)}
    </svg>`;
}
function farTile() {
let s = "";
s += bldg(40, 22, 270, "#dbe9f6") + bldg(214, 26, 300, "#dbe9f6");
s += bldg(0, 70, 190, "#ffffff") + bldg(74, 60, 150, "#fbf1e4") + bldg(138, 80, 232, "#ffffff")
+ bldg(222, 62, 170, "#eaf3fc") + bldg(288, 72, 204, "#ffffff");
s += `<rect x="360" y="470" width="360" height="72" fill="#8fd0f0"/>
      <path d="M380,495 q10,-5 20,0 t20,0 M470,515 q10,-5 20,0 t20,0 M600,492 q10,-5 20,0 t20,0 M660,520 q10,-5 20,0 t20,0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".75"/>
      <g transform="translate(520,448)" filter="url(#hsPaper)"><path d="M0,26 L44,26 L38,36 L6,36Z" fill="#fff"/><path d="M22,24 L22,-12 L44,22Z" fill="#fff"/><path d="M20,24 L20,-4 L4,22Z" fill="${C.orangeL}"/></g>
      <path d="M360,536 Q450,526 540,532 T720,530 L720,560 L360,560Z" fill="${C.sand}" filter="url(#hsPaper)"/>
      <g filter="url(#hsPaper)">
        <path d="M410,534 L410,500" stroke="#9fb0c2" stroke-width="3"/><path d="M386,504 Q410,484 434,504Z" fill="${C.orangeL}"/>
        <path d="M590,532 L590,498" stroke="#9fb0c2" stroke-width="3"/><path d="M566,502 Q590,482 614,502Z" fill="#fff"/>
        <path d="M640,556 L644,520 M676,556 L672,520" stroke="#c9b08c" stroke-width="4"/>
        <rect x="634" y="496" width="48" height="26" rx="3" fill="#fff"/><path d="M628,498 L658,482 L688,498Z" fill="${C.blue}"/>
      </g>`;
return `<svg viewBox="0 0 720 700" width="720" height="700">${s}</svg>`;
}
function midTile() {
return `<svg viewBox="0 0 360 700" width="360" height="700" overflow="visible">
      ${palm(70, 580, .62)}
      <g filter="url(#hsPaper)"><rect x="252" y="440" width="5" height="140" fill="#9fb0c2"/><path d="M254,442 Q254,428 272,428 L278,428" stroke="#9fb0c2" stroke-width="5" fill="none"/><rect x="270" y="426" width="18" height="8" rx="4" fill="#fff"/></g>
      ${palm(210, 582, .5)}
    </svg>`;
}
function bgStreetGround() {
return `<svg class="hs-bg" viewBox="0 0 360 700" width="360" height="700">
      <rect y="556" width="360" height="42" fill="#efe4d2"/>
      <path d="M0,572 L360,572" stroke="#e4d6bf" stroke-width="2"/>
      <rect y="596" width="360" height="7" fill="#dccfb9"/>
      <rect y="603" width="360" height="97" fill="#b4c1ce"/>
    </svg>`;
}
function dashTile() {
return `<svg viewBox="0 0 120 700" width="120" height="700"><rect x="0" y="650" width="54" height="5" rx="2.5" fill="#fff"/></svg>`;
}
const TAXI_BODY = "M38,72 Q38,58 50,55 L66,52 L82,25 Q86,20 94,20 L150,20 Q158,20 163,25 L188,50 L212,53 Q226,56 226,72 L226,84 Q226,90 220,90 L44,90 Q38,90 38,84Z";
const TAXI_WIN = "M93,30 L128,30 L128,49 L76,49Z M134,30 L152,30 Q156,30 159,33 L175,49 L134,49Z";
function taxiBackSVG() {
return `<svg viewBox="0 0 220 110"><path d="${TAXI_WIN}" fill="#cfe3f4"/></svg>`;
}
function taxiFrontSVG() {
const wheel = (cx) => `<circle cx="${cx}" cy="88" r="18" fill="#dfe8f1"/>
      <g class="hs-wheel"><circle cx="${cx}" cy="88" r="15" fill="#2a2d3d"/><circle cx="${cx}" cy="88" r="7" fill="#dfe7ef"/>
      <path d="M${cx - 6},88 L${cx + 6},88 M${cx},82 L${cx},94" stroke="#8fa1b4" stroke-width="2.4"/></g>`;
return `<svg viewBox="0 0 220 110" overflow="visible">
      <g filter="url(#hsPaper)">
        <rect x="100" y="6" width="48" height="16" rx="4" fill="${C.orangeL}"/>
        <path d="${TAXI_BODY} ${TAXI_WIN}" fill="#fff" fill-rule="evenodd"/>
      </g>
      <text x="124" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" font-family="Arial, 'DejaVu Sans', sans-serif">מונית</text>
      <path d="${TAXI_WIN}" fill="#bfe0f8" opacity=".28"/>
      <path d="M95,29 L100,29 L84,46 L79,46Z" fill="#fff" opacity=".6"/>
      <rect x="40" y="62" width="184" height="6" fill="${C.orange}"/>
      <path d="M131,50 L131,86 M71,50 L67,86" stroke="#dfe7ef" stroke-width="2"/>
      <rect x="112" y="56" width="10" height="3" rx="1.5" fill="#b5c4d3"/><rect x="164" y="56" width="10" height="3" rx="1.5" fill="#b5c4d3"/>
      <ellipse cx="222" cy="60" rx="4" ry="5" fill="#ffd86b"/><rect x="38" y="57" width="4" height="9" rx="2" fill="#ff6b5a"/>
      <rect x="32" y="78" width="16" height="7" rx="3.5" fill="#dfe7ef"/><rect x="216" y="78" width="16" height="7" rx="3.5" fill="#dfe7ef"/>
      ${wheel(68)}${wheel(190)}
    </svg>`;
}
function shopSVG() {
let awning = "";
const sw = 222 / 9;
for (let i = 0; i < 9; i++) {
const x = 4 + i * sw, c = i % 2 ? "#fff" : C.orange;
awning += `<rect x="${x}" y="38" width="${sw + .5}" height="18" fill="${c}"/><path d="M${x},55 a${sw / 2},${sw / 2} 0 0 0 ${sw},0Z" fill="${c}"/>`;
}
let bands = "";
for (let x = 130; x < 190; x += 9) bands += `<rect x="${x}" y="80" width="4" height="64" fill="#e39a5c"/>`;
const seller = personSVG(LOOK.seller).replace('<svg viewBox="0 0 100 200"', '<svg x="58" y="72" width="48" height="96" viewBox="0 0 100 200"');
return `<svg viewBox="0 0 230 190" overflow="visible">
      <defs><clipPath id="hsCone"><path d="M146,86 L176,86 L170,140 L152,140Z"/></clipPath></defs>
      <g filter="url(#hsPaper)"><rect x="10" y="40" width="210" height="150" fill="#fff7ea"/></g>
      <rect x="4" y="40" width="10" height="150" fill="#f1e5d1"/><rect x="216" y="40" width="10" height="150" fill="#f1e5d1"/>
      <rect x="26" y="74" width="178" height="80" rx="4" fill="#ffe4c4"/>
      <path d="M26,96 L204,96 M26,118 L204,118" stroke="#fbd6ad" stroke-width="2"/>
      <rect x="36" y="82" width="10" height="14" rx="3" fill="${C.green}"/><rect x="50" y="84" width="10" height="12" rx="3" fill="#ff6b5a"/>
      <rect x="180" y="80" width="10" height="64" rx="3" fill="${C.orange}" class="hs-glow"/>
      <line x1="161" y1="76" x2="161" y2="150" stroke="#8a97a6" stroke-width="3"/>
      <path d="M146,86 L176,86 L170,140 L152,140Z" fill="#c8763c"/>
      <g clip-path="url(#hsCone)"><g class="hs-spit">${bands}</g></g>
      <path d="M146,100 L175,100 M147,114 L173,114 M149,128 L171,128" stroke="#a85c28" stroke-width="2" opacity=".6"/>
      <g class="hs-steam" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9">
        <path d="M156,74 q-5,-8 0,-16 t0,-16"/><path d="M168,72 q5,-8 0,-16 t0,-16"/></g>
      ${seller}
      <rect x="14" y="142" width="202" height="9" rx="3" fill="#dbe9f6"/>
      <rect x="18" y="150" width="194" height="40" fill="#fff"/>
      <rect x="18" y="168" width="194" height="6" fill="${C.blue}"/>
      <path d="M30,142 a10,7 0 0 1 20,0Z" fill="${C.green}"/><path d="M56,142 a10,7 0 0 1 20,0Z" fill="#ff6b5a"/>
      <path d="M82,142 a10,7 0 0 1 20,0Z" fill="#ffd86b"/><path d="M108,142 a10,7 0 0 1 20,0Z" fill="${C.sand}"/>
      ${awning}
      <g filter="url(#hsPaper)"><rect x="40" y="0" width="150" height="36" rx="9" fill="${C.blue}"/></g>
      <text x="115" y="25" text-anchor="middle" font-size="21" font-weight="700" fill="#fff" font-family="Arial, 'DejaVu Sans', sans-serif">שווארמה</text>
    </svg>`;
}
function heartSVG() {
return `<svg viewBox="0 0 24 22"><path d="M12,21 C-6,9 4,-4 12,5 C20,-4 30,9 12,21Z" fill="${C.orange}"/></svg>`;
}
const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <filter id="hsPaper" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.1" flood-color="#2a4a6a" flood-opacity=".22"/></filter>
  </defs></svg>`;
function playArrivalScene(container, opts, onDone) {
opts = opts || {};
const female = opts.gender === "f";
const part = opts.part || "all";
const G = female ? "f" : "m";
const profile = opts.profile || {};
const friendName = female ? "Циля" : "Давид";
const friendLook = female ? LOOK.tzila : LOOK.david;
const playerLook = female ? LOOK.playerF : LOOK.playerM;
let done = false, scale = 1;
const timers = [], anims = [];
const root = el("div", "hs-root");
const fitsInside = container && container !== document.body && container.clientHeight >= 300 &&
getComputedStyle(container).position !== "static";
if (fitsInside) root.classList.add("hs-inside");
root.innerHTML = DEFS;
const frame = el("div", "hs-frame", root);
const skip = el("button", "hs-skip", root);
skip.type = "button";
skip.textContent = "Пропустить ›";
skip.onclick = finish;
(container || document.body).appendChild(root);
function fit() {
const r = root.getBoundingClientRect();
const sx = r.width / W, sy = r.height / H;
const cover = Math.max(sx, sy), contain = Math.min(sx, sy);
scale = cover / contain <= 1.3 ? cover : contain;
frame.style.transform = `translate(-50%, -50%) scale(${scale})`;
}
fit();
window.addEventListener("resize", fit);
function el(tag, cls, parent) {
const e = document.createElement(tag);
if (cls) e.className = cls;
if (parent) parent.appendChild(e);
return e;
}
function at(t, fn) { timers.push(setTimeout(() => { if (!done) fn(); }, t * 1000)); }
function anim(e, kf, o) {
const a = e.animate(kf, Object.assign({ fill: "forwards" }, o));
anims.push(a);
return a;
}
function put(parent, html, x, y, w, h, cls) {
const e = el("div", "hs-abs " + (cls || ""), parent);
e.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
e.innerHTML = html;
e._dx = 0; e._dy = 0;
return e;
}
function move(e, dx, dy, dur, easing) {
const from = `translate(${e._dx}px, ${e._dy}px)`;
e._dx = dx; e._dy = dy;
return anim(e, [{ transform: from }, { transform: `translate(${dx}px, ${dy}px)` }],
{ duration: dur * 1000, easing: easing || "ease-in-out" });
}
function fade(e, to, dur) {
return anim(e, [{ opacity: getComputedStyle(e).opacity }, { opacity: to }], { duration: dur * 1000 });
}
function say(anchor, who, ru, he, dur) {
const b = el("div", "hs-bubble", anchor);
anchor.style.zIndex = 12;
b.innerHTML = (who ? `<div class="hs-who">${who}</div>` : "") +
(he ? `<div class="hs-he" dir="rtl">${he}</div>` : "") + (ru ? `<div>${ru}</div>` : "");
const fr = frame.getBoundingClientRect(), ar = anchor.getBoundingClientRect();
const ax = (ar.left - fr.left) / scale, aw = ar.width / scale, bw = b.offsetWidth;
const center = ax + aw / 2;
const left = Math.min(Math.max(center - bw / 2, 10), W - 10 - bw);
b.style.left = (left - ax) + "px";
b.style.setProperty("--tx", (center - left) + "px");
requestAnimationFrame(() => b.classList.add("show"));
if (dur) at(dur, () => { b.classList.remove("show"); setTimeout(() => b.remove(), 400); });
return b;
}
function playerFig(pose) {
try {
if (window.HirbisAvatar && typeof HirbisAvatar.svg === "function") {
const s = HirbisAvatar.svg(profile.avatar, { pose: pose });
if (s) return `<div class="hs-fig hs-custom">${s}</div>`;
}
} catch (e) {  }
return `<div class="hs-fig">${personSVG(playerLook)}</div>`;
}
const fig = (look) => `<div class="hs-fig">${personSVG(look)}</div>`;
const setPose = (actor, cls, on) => actor.firstElementChild.classList.toggle(cls, on);
function scene() { const s = el("div", "hs-scene", frame); return s; }
let current = null;
function show(s) { if (current) current.classList.remove("on"); s.classList.add("on"); current = s; }
const s1 = scene();
s1.innerHTML = bgFlight();
const clouds = put(s1, `<svg viewBox="0 0 720 300" width="720" height="300">${cloud(30, 60, 1)}${cloud(230, 150, .7)}${cloud(400, 40, .9)}${cloud(600, 170, .6)}</svg>`, 0, 40, 720, 300);
const plane = put(s1, planeSVG(), 0, 544, 220, 88, "hs-plane");
const cap = put(s1, `<div class="hs-caption"><span class="hs-he" dir="rtl">${TEXT.country.he}</span><span>${TEXT.country.ru}</span></div>`, 0, 210, 360, 60);
const s2 = scene();
s2.innerHTML = bgHall();
const friend2 = put(s2, fig(friendLook), 250, 480, 80, 160);
const player2 = put(s2, playerFig("walk"), 38, 480, 80, 160, "hs-player");
const bag2 = put(player2, suitcaseSVG(), -26, 108, 36, 54, "hs-bag");
player2.style.opacity = 0;
const s3 = scene();
s3.innerHTML = bgStreetSky();
const far = put(s3, farTile() + farTile(), 0, 0, 1440, 700, "hs-layer");
const ground = put(s3, bgStreetGround(), 0, 0, 360, 700);
const mid = put(s3, midTile() + midTile() + midTile(), 0, 0, 1080, 700, "hs-layer");
let dashHTML = ""; for (let i = 0; i < 5; i++) dashHTML += dashTile();
const dashes = put(s3, dashHTML, 0, 0, 600, 700, "hs-layer");
const shop = put(s3, shopSVG(), 124, 380, 230, 190, "hs-shop");
shop.style.visibility = "hidden";
const friend3 = put(s3, fig(friendLook), 262, 466, 65, 130);
const player3 = put(s3, playerFig("stand"), 186, 466, 65, 130, "hs-player");
put(player3, suitcaseSVG(), -22, 86, 30, 44, "hs-bag");
const taxi = put(s3, "", -22, 552, 264, 132, "hs-taxi");
taxi.innerHTML = `<div class="hs-abs hs-full">${taxiBackSVG()}</div><div class="hs-abs hs-full hs-pass"></div><div class="hs-abs hs-full">${taxiFrontSVG()}</div>`;
const pass = taxi.querySelector(".hs-pass");
put(pass, fig(LOOK.driver), 168, 30, 34, 68);
const pFriend = put(pass, fig(friendLook), 101, 30, 34, 68);
const pPlayer = put(pass, playerFig("sit"), 124, 30, 34, 68);
pFriend.style.opacity = 0; pPlayer.style.opacity = 0;
const talkFriend = put(taxi, "", 96, 20, 30, 20);
const talkPlayer = put(taxi, "", 128, 20, 30, 20);
const loops = [
anim(far, [{ transform: "translateX(0)" }, { transform: "translateX(-720px)" }], { duration: 9000, iterations: Infinity, fill: "none" }),
anim(mid, [{ transform: "translateX(0)" }, { transform: "translateX(-360px)" }], { duration: 1800, iterations: Infinity, fill: "none" }),
anim(dashes, [{ transform: "translateX(0)" }, { transform: "translateX(-120px)" }], { duration: 420, iterations: Infinity, fill: "none" })
];
loops.forEach(a => { a.playbackRate = 0; });
function speed(to, dur) {
const from = loops[0].playbackRate, t0 = performance.now();
(function step(now) {
if (done) return;
const k = Math.min(1, (now - t0) / (dur * 1000));
const e = to > from ? k * k : 1 - (1 - k) * (1 - k);
loops.forEach(a => { a.playbackRate = from + (to - from) * e; });
if (k < 1) requestAnimationFrame(step);
})(t0);
}
const finalCard = put(frame, `<div class="hs-final">
        <img src="${ASSETS}gift-shawarma.png" alt="">
        <div class="hs-final-small">${TEXT.final.small}</div>
        <div class="hs-final-big">${TEXT.final.big}</div>
        <div class="hs-final-sub">${TEXT.final.sub}</div></div>`, 30, 180, 300, 300, "hs-final-wrap");
finalCard.onclick = finish;
if (part === "shop") {
show(s3);
[player3, friend3].forEach(a => { a.style.opacity = 0; });
pFriend.style.opacity = 1; pPlayer.style.opacity = 1;
taxi.classList.add("hs-moving", "hs-driving"); speed(1, .4);
at(.6, () => say(talkFriend, friendName, TEXT.hungry[G].replace("Ты голоден? ", "").replace("Ты голодна? ", "") , "", 1.6));
at(.8, () => {
shop.style.visibility = "visible";
setPose(shop, "wave", true);
anim(shop, [{ transform: "translateX(330px)" }, { transform: "translateX(0)" }], { duration: 2600, easing: "cubic-bezier(.25,.6,.3,1)" });
speed(0, 2.6);
});
at(3.4, () => taxi.classList.remove("hs-moving", "hs-driving"));
at(3.5, () => say(talkFriend, friendName, TEXT.arrived.ru, "", 2));
at(5.6, () => finalCard.classList.add("show"));
at(7.8, finish);
return { skip: finish };
}
show(s1);
anim(clouds, [{ transform: "translateX(0)" }, { transform: "translateX(-240px)" }], { duration: 6000 });
anim(plane, [
{ transform: "translate(-260px, -430px) rotate(9deg) scale(1.25)", offset: 0 },
{ transform: "translate(0px, -90px) rotate(5deg) scale(1.05)", offset: .55, easing: "ease-out" },
{ transform: "translate(70px, 0px) rotate(-3deg) scale(1)", offset: .72, easing: "ease-out" },
{ transform: "translate(110px, 0px) rotate(0deg) scale(1)", offset: .86 },
{ transform: "translate(124px, 0px) rotate(0deg) scale(1)", offset: 1 }
], { duration: 4600, easing: "linear" });
at(.5, () => cap.classList.add("show"));
at(3.3, () => {
[70 + 70, 70 + 167].forEach((x, i) => {
const p = put(s1, `<svg viewBox="0 0 30 20"><circle cx="10" cy="12" r="7" fill="#fff"/><circle cx="20" cy="10" r="8" fill="#fff"/></svg>`, x - 12, 610, 30, 20);
anim(p, [{ transform: "scale(.4)", opacity: .95 }, { transform: `translate(${-26 - i * 6}px,-10px) scale(1.6)`, opacity: 0 }], { duration: 900, easing: "ease-out" });
});
});
at(4.2, () => cap.classList.remove("show"));
const T2 = 5;
at(T2, () => { show(s2); setPose(friend2, "wave", true); });
at(T2 + .4, () => s2.querySelector(".hs-bg").classList.add("hs-open"));
at(T2 + .7, () => say(friend2, friendName, TEXT.hereIAm.ru, "", 1.8));
at(T2 + .9, () => {
fade(player2, 1, .35);
setPose(player2, "walk", true); bag2.classList.add("hs-roll");
move(player2, 72, 0, 2, "cubic-bezier(.3,.1,.5,1)");
});
at(T2 + 2.9, () => { setPose(player2, "walk", false); bag2.classList.remove("hs-roll"); });
at(T2 + 2.7, () => {
setPose(friend2, "wave", false); setPose(friend2, "walk", true);
move(friend2, -86, 0, .8, "ease-in");
});
at(T2 + 3.5, () => {
setPose(friend2, "walk", false);
setPose(friend2, "hug-r", true); setPose(player2, "hug-l", true);
anim(friend2, [{ transform: "translate(-86px,0)" }, { transform: "translate(-86px,-10px)" }, { transform: "translate(-86px,0)" }], { duration: 500, easing: "ease-out" });
anim(player2, [{ transform: "translate(72px,0)" }, { transform: "translate(72px,-10px)" }, { transform: "translate(72px,0)" }], { duration: 500, easing: "ease-out", delay: 60 });
for (let i = 0; i < 4; i++) {
const h = put(s2, heartSVG(), 168 + i * 10, 470, 18, 17);
anim(h, [{ transform: "translate(0,0) scale(.3)", opacity: 0 },
{ transform: `translate(${(i - 1.5) * 22}px,-30px) scale(1)`, opacity: 1, offset: .4 },
{ transform: `translate(${(i - 1.5) * 34}px,-80px) scale(.8)`, opacity: 0 }],
{ duration: 1600, delay: i * 140, easing: "ease-out", fill: "both" });
}
});
at(T2 + 3.8, () => say(friend2, friendName, TEXT.welcome.ru, TEXT.welcome.he[G], 1.6));
at(T2 + 4.9, () => { setPose(friend2, "hug-r", false); setPose(player2, "hug-l", false); });
at(T2 + 5.5, () => say(player2, "", TEXT.hello[G], "", 1.9));
const T3 = 12.4;
at(T3, () => { show(s3); setPose(friend3, "wave", true); });
at(T3 + .4, () => say(friend3, friendName, TEXT.taxi.ru, TEXT.taxi.he, 1.6));
at(T3 + .6, () => {
taxi.classList.add("hs-moving");
anim(taxi, [{ transform: "translateX(-300px)" }, { transform: "translateX(0)" }], { duration: 1800, easing: "cubic-bezier(.2,.7,.35,1)" });
});
at(T3 + 2.2, () => { taxi.classList.remove("hs-moving"); setPose(friend3, "wave", false); });
at(T3 + 2.4, () => {
[player3, friend3].forEach(a => { setPose(a, "walk", true); move(a, -84, 0, 1, "ease-in"); });
anim(player3, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, delay: 700 });
anim(friend3, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, delay: 700 });
});
at(T3 + 3.2, () => { fade(pFriend, 1, .4); fade(pPlayer, 1, .4); });
at(T3 + 3.7, () => { taxi.classList.add("hs-moving", "hs-driving"); speed(1, 1.2); });
if (part === "arrival") {
at(T3 + 4.4, () => say(talkFriend, friendName, TEXT.hungry[G], "", 2.6));
at(T3 + 7.2, () => say(talkPlayer, "", TEXT.yes.ru, "", 1.6));
at(T3 + 9.2, finish);
return { skip: finish };
}
at(T3 + 4.4, () => say(talkFriend, friendName, TEXT.hungry[G], "", 2.4));
at(T3 + 7.0, () => say(talkPlayer, "", TEXT.yes.ru, "", 1.4));
at(T3 + 8.4, () => {
shop.style.visibility = "visible";
setPose(shop, "wave", true);
anim(shop, [{ transform: "translateX(330px)" }, { transform: "translateX(0)" }], { duration: 2600, easing: "cubic-bezier(.25,.6,.3,1)" });
speed(0, 2.6);
});
at(T3 + 11, () => taxi.classList.remove("hs-moving", "hs-driving"));
at(T3 + 11.1, () => say(talkFriend, friendName, TEXT.arrived.ru, "", 2));
at(T3 + 13.2, () => finalCard.classList.add("show"));
at(T3 + 15.4, finish);
function finish() {
if (done) return;
done = true;
timers.forEach(clearTimeout);
root.classList.add("hs-out");
setTimeout(() => {
anims.forEach(a => { try { a.cancel(); } catch (e) {} });
window.removeEventListener("resize", fit);
root.remove();
if (typeof onDone === "function") onDone();
}, 380);
}
return { skip: finish };
}
const BOWLS = [
{ kind: "salad", x: 4 }, { kind: "hummus", x: 38 }, { kind: "chips", x: 72 },
{ kind: "tahini", x: 254 }, { kind: "spicy", x: 288 }
];
const SOURCE = { "meat-turkey": [294, 470], "meat-chicken": [294, 470], "meat-veal": [294, 470] };
BOWLS.forEach(b => { SOURCE[b.kind] = [b.x + 17, 548]; });
function chopSVG(kind, w) {
const h = Math.round(w * .6);
const R = (seed) => { let x = seed; return () => (x = (x * 9301 + 49297) % 233280) / 233280; };
const r = R(kind.length * 31 + w);
let p = "";
const n = 9;
const at = () => [4 + r() * (w - 10), 3 + r() * (h - 9)];
if (kind.startsWith("meat")) {
const cols = kind === "meat-chicken" ? ["#e0a25a", "#c8843e"] : kind === "meat-veal" ? ["#8e4a22", "#a85c28"] : ["#c8763c", "#a85c28"];
for (let i = 0; i < n; i++) { const [x, y] = at(); p += `<rect x="${x}" y="${y}" width="${w * .26}" height="${h * .16}" rx="2" fill="${cols[i % 2]}" transform="rotate(${r() * 50 - 25} ${x} ${y})"/>`; }
} else if (kind === "salad") {
for (let i = 0; i < n + 3; i++) { const [x, y] = at(); const c = ["#5aa874", "#7cc490", "#ff6b5a", "#fbe7a1"][i % 4]; p += `<rect x="${x}" y="${y}" width="${w * .13}" height="${w * .13}" rx="1.5" fill="${c}" transform="rotate(${r() * 40} ${x} ${y})"/>`; }
} else if (kind === "hummus") {
p = `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w * .42}" ry="${h * .36}" fill="#e9c98f"/>
        <path d="M${w * .3},${h * .5} q${w * .2},-${h * .3} ${w * .4},0" stroke="#d4ad6c" stroke-width="2" fill="none"/>
        <circle cx="${w * .55}" cy="${h * .45}" r="${w * .05}" fill="#c9a24a"/>`;
} else if (kind === "tahini") {
p = `<path d="M${w * .1},${h * .4} q${w * .15},-${h * .3} ${w * .3},0 t${w * .3},0 t${w * .2},0" stroke="#f6f0e2" stroke-width="${h * .2}" fill="none" stroke-linecap="round"/>
        <path d="M${w * .15},${h * .7} q${w * .2},-${h * .2} ${w * .4},0 t${w * .3},0" stroke="#efe6cf" stroke-width="${h * .16}" fill="none" stroke-linecap="round"/>`;
} else if (kind === "spicy") {
for (let i = 0; i < n; i++) { const [x, y] = at(); p += `<circle cx="${x}" cy="${y}" r="${w * .06}" fill="${i % 3 ? "#e5322b" : "#5aa874"}"/>`; }
} else if (kind === "chips") {
for (let i = 0; i < n; i++) { const [x, y] = at(); p += `<rect x="${x}" y="${y}" width="${w * .07}" height="${h * .5}" rx="1.5" fill="${i % 2 ? "#ffd86b" : "#f5c242"}" transform="rotate(${r() * 80 - 40} ${x} ${y})"/>`; }
}
return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" overflow="visible">${p}</svg>`;
}
function counterBackSVG() {
let tiles = "";
for (let y = 300; y < 560; y += 22) tiles += `<path d="M0,${y} L360,${y}" stroke="#f3e2c8" stroke-width="2"/>`;
for (let x = 0; x < 360; x += 30) tiles += `<path d="M${x},300 L${x},560" stroke="#f6e8d3" stroke-width="2"/>`;
let bands = "";
for (let x = 262; x < 330; x += 10) bands += `<rect x="${x}" y="400" width="5" height="130" fill="#e39a5c"/>`;
return `<svg class="hs-bg" viewBox="0 0 360 700" width="360" height="700">
      <defs><clipPath id="hsCone2"><path d="M262,404 L326,404 L312,530 L276,530Z"/></clipPath></defs>
      <rect width="360" height="700" fill="#fff4e4"/>${tiles}
      <g filter="url(#hsPaper)">
        <rect x="20" y="352" width="104" height="96" rx="10" fill="${C.blue}"/>
        <text x="72" y="378" text-anchor="middle" font-size="17" font-weight="700" fill="#fff" font-family="Arial, 'DejaVu Sans', sans-serif">תַּפְרִיט</text>
        <path d="M34,394 L110,394 M34,410 L98,410 M34,426 L104,426" stroke="#cfe8fb" stroke-width="5" stroke-linecap="round"/>
      </g>
      <rect x="318" y="380" width="12" height="160" rx="4" fill="${C.orange}" class="hs-glow"/>
      <line x1="294" y1="388" x2="294" y2="545" stroke="#8a97a6" stroke-width="4"/>
      <path d="M262,404 L326,404 L312,530 L276,530Z" fill="#c8763c"/>
      <g clip-path="url(#hsCone2)"><g class="hs-spit">${bands}</g></g>
      <g class="hs-steam" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9">
        <path d="M284,392 q-6,-10 0,-20 t0,-20"/><path d="M302,390 q6,-10 0,-20 t0,-20"/></g>
    </svg>`;
}
function counterFrontSVG() {
let awning = "";
const sw = 40;
for (let i = 0; i < 9; i++) {
const x = i * sw, c = i % 2 ? "#fff" : C.orange;
awning += `<rect x="${x}" y="286" width="${sw + .5}" height="26" fill="${c}"/><path d="M${x},311 a${sw / 2},${sw / 2 * .7} 0 0 0 ${sw},0Z" fill="${c}"/>`;
}
const bowl = (x, kind) => `<g transform="translate(${x},538)">
      <path d="M0,18 a17,13 0 0 0 34,0Z" fill="#fff" filter="url(#hsPaper)"/>
      <g transform="translate(-1,6)">${chopSVG(kind, 36)}</g>
      <path d="M0,18 L34,18" stroke="#dbe9f6" stroke-width="2"/></g>`;
return `<svg class="hs-abs hs-full" viewBox="0 0 360 700" width="360" height="700" style="left:0;top:0;width:360px;height:700px">
      <g filter="url(#hsPaper)">
        <rect x="0" y="556" width="360" height="14" fill="#dbe9f6"/>
        <rect x="0" y="568" width="360" height="132" fill="#fff"/>
      </g>
      <rect x="0" y="606" width="360" height="10" fill="${C.blue}"/>
      ${BOWLS.map(b => bowl(b.x, b.kind)).join("")}
      <rect x="0" y="300" width="12" height="270" fill="#f1e5d1"/><rect x="348" y="300" width="12" height="270" fill="#f1e5d1"/>
      <g filter="url(#hsPaper)">${awning}</g>
    </svg>`;
}
function goodSVG(kind, w) {
const h = Math.round(w * .75);
const P = {
bread: `<path d="M3,24 Q2,10 14,8 Q20,4 27,8 Q38,10 37,24Z" fill="#d99a4e"/><path d="M6,14 Q20,6 34,14" stroke="#e8b26a" stroke-width="4" fill="none" stroke-linecap="round"/>
              <path d="M12,10 l3,6 M19,8 l3,6 M26,9 l3,6" stroke="#b9772f" stroke-width="2" stroke-linecap="round"/><rect x="3" y="22" width="34" height="3" rx="1.5" fill="#c98a3e"/>`,
milk: `<rect x="17" y="0" width="6" height="3" rx="1" fill="${C.blue}"/><path d="M17.5,3 L22.5,3 L22.5,7 Q27,9 27,13 L27,28 Q27,30 25,30 L15,30 Q13,30 13,28 L13,13 Q13,9 17.5,7Z" fill="#fff" stroke="#c9dcec" stroke-width="1"/>
             <rect x="13.5" y="15" width="13" height="9" fill="${C.blue}"/><text x="20" y="22" text-anchor="middle" font-size="6.2" font-weight="700" fill="#fff" font-family="Arial, sans-serif">חלב</text>
             <path d="M15.5,11 L15.5,13" stroke="#e3eef8" stroke-width="1.2" stroke-linecap="round"/>`,
cheese: `<path d="M4,25 L36,25 L36,13 L10,8Z" fill="#ffd35a"/><path d="M4,25 L36,25 L36,13 L4,25Z" fill="#f5c242"/>
               <circle cx="15" cy="15" r="2" fill="#e8b23a"/><circle cx="26" cy="19" r="2.5" fill="#e8b23a"/><circle cx="31" cy="15" r="1.4" fill="#e8b23a"/>`,
eggs: `<path d="M4,6 L36,6 L34,15 L6,15Z" fill="#d9c7ad"/><rect x="2" y="15" width="36" height="13" rx="2" fill="#c9b49a"/>
             <path d="M2,21.5 L38,21.5" stroke="#b39d82" stroke-width="1"/>
             <ellipse cx="9" cy="14.5" rx="4.2" ry="5" fill="#fff7ea"/><ellipse cx="20" cy="14" rx="4.2" ry="5" fill="#fbeedc"/><ellipse cx="31" cy="14.5" rx="4.2" ry="5" fill="#fff7ea"/>
             <ellipse cx="7.5" cy="12.5" rx="1.2" ry="1.6" fill="#fff"/><ellipse cx="18.5" cy="12" rx="1.2" ry="1.6" fill="#fff"/><ellipse cx="29.5" cy="12.5" rx="1.2" ry="1.6" fill="#fff"/>
             <circle cx="9" cy="25" r="1.4" fill="#b39d82"/><circle cx="20" cy="25" r="1.4" fill="#b39d82"/><circle cx="31" cy="25" r="1.4" fill="#b39d82"/>`,
tomatoes: `<circle cx="11" cy="20" r="7" fill="#e5483d"/><circle cx="27" cy="20" r="7" fill="#ef5a4a"/><circle cx="19" cy="13" r="6.5" fill="#e04237"/>
                 <path d="M19,6.5 l-3,-1 M19,6.5 l3,-1 M19,6.5 l0,-2.5 M11,13 l-2.5,-1 M11,13 l2.5,-1 M27,13 l-2.5,-1 M27,13 l2.5,-1" stroke="#3f8f4c" stroke-width="1.6" stroke-linecap="round"/>
                 <ellipse cx="8.5" cy="18" rx="1.6" ry="1" fill="#ff9a8f"/><ellipse cx="24.5" cy="18" rx="1.6" ry="1" fill="#ff9a8f"/>`,
cucumbers: `<path d="M4,15 Q4,11 9,11 L32,9 Q36,9 36,12.5 Q36,16 32,16 L9,18 Q4,18 4,15Z" fill="#2f7d3c"/>
                  <path d="M6,23 Q6,19 11,19 L33,19 Q37,19 37,22.5 Q37,26 33,26 L11,27 Q6,27 6,23Z" fill="#3a8f47"/>
                  <path d="M9,13 L32,11.5 M11,21.5 L33,21" stroke="#5fb06b" stroke-width="1" stroke-linecap="round"/>
                  ${[[8,14],[11,12.5],[13,15.5],[16,13],[19,15],[21,12],[24,14.2],[27,11.6],[29,13.8],[32,12],[10,24],[13,21],[15,25],[18,22.5],[21,24.5],[23,21],[26,23.8],[29,21.2],[31,24],[34,22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".45" fill="#e6f5e8"/>`).join("")}`,
apples: `<circle cx="11" cy="20" r="7" fill="#9ccc4a"/><circle cx="27" cy="20" r="7" fill="#8cc23e"/><circle cx="19" cy="13" r="6.8" fill="#a6d453"/>
               <path d="M19,6.5 q0.5,-3 2.5,-4.5" stroke="#7a5233" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M21,4 q4,-2 6,1 q-4,2 -6,-1Z" fill="#3f8f4c"/>
               <ellipse cx="16.5" cy="10.5" rx="1.6" ry="1.1" fill="#d9f0a8"/><ellipse cx="8.5" cy="18" rx="1.6" ry="1.1" fill="#d9f0a8"/><ellipse cx="24.5" cy="18" rx="1.6" ry="1.1" fill="#d9f0a8"/>`,
bananas: `<path d="M8,6 Q6,22 22,26 Q32,27 36,20 Q24,24 15,17 Q11,12 11,6Z" fill="#ffd35a"/>
                <path d="M11,6 Q11,18 22,21 Q30,22 35,15 Q24,18 17,12 Q14,9 14,6Z" fill="#ffe07a"/>
                <path d="M14,6 Q15,14 23,16 Q30,16 33,10 Q24,13 19,9 Q17,7.5 17,6Z" fill="#ffe993"/>
                <rect x="8" y="3" width="9" height="4" rx="1.5" fill="#7a5233"/><circle cx="36" cy="20" r="1" fill="#5a3d24"/><circle cx="35" cy="15" r="1" fill="#5a3d24"/><circle cx="33" cy="10" r="1" fill="#5a3d24"/>`,
pita: `<ellipse cx="20" cy="18" rx="17" ry="9" fill="#e9c48a"/><ellipse cx="20" cy="17" rx="15" ry="7.4" fill="#f3d7a2"/>
             <circle cx="13" cy="15" r="1.3" fill="#d9a560"/><circle cx="22" cy="19" r="1.6" fill="#d9a560"/><circle cx="28" cy="14.5" r="1.1" fill="#d9a560"/><circle cx="17" cy="20.5" r="1" fill="#d9a560"/>`,
bag: `<path d="M8,10 L32,10 L35,28 L5,28Z" fill="#fff" stroke="#d7e3ee"/><path d="M13,10 q0,-8 7,-8 q7,0 7,8" stroke="#d7e3ee" stroke-width="2" fill="none"/>
            <text x="20" y="23" text-anchor="middle" font-size="7" font-weight="700" fill="${C.blue}" font-family="Arial, sans-serif">שקית</text>`
};
return `<svg viewBox="0 0 40 30" width="${w}" height="${h}" overflow="visible">${P[kind] || P.bag}</svg>`;
}
const SHELF_GOODS = [
{ kind: "bread", x: 14, y: 322 }, { kind: "bread", x: 60, y: 322 }, { kind: "pita", x: 110, y: 324 }, { kind: "pita", x: 156, y: 324 }, { kind: "pita", x: 133, y: 316 },
{ kind: "milk", x: 236, y: 322 }, { kind: "milk", x: 264, y: 322 }, { kind: "milk", x: 292, y: 322 }, { kind: "milk", x: 320, y: 322 },
{ kind: "cheese", x: 14, y: 392 }, { kind: "cheese", x: 60, y: 392 }, { kind: "eggs", x: 250, y: 392 }, { kind: "eggs", x: 302, y: 392 },
{ kind: "tomatoes", x: 10, y: 458, crate: 1 }, { kind: "cucumbers", x: 64, y: 458, crate: 1 }, { kind: "apples", x: 246, y: 458, crate: 1 }, { kind: "bananas", x: 300, y: 458, crate: 1 }
];
const MK_SOURCE = { bag: [320, 540] };
SHELF_GOODS.forEach(g => { if (!MK_SOURCE[g.kind]) MK_SOURCE[g.kind] = [g.x + 22, g.y + 16]; });
function crateSVG() {
return `<rect x="-3" y="27" width="50" height="7" rx="1.5" fill="#c58d55"/><path d="M-3,30.5 L47,30.5" stroke="#a5713e" stroke-width="1"/>
      <rect x="-3" y="25" width="4" height="9" rx="1" fill="#a5713e"/><rect x="43" y="25" width="4" height="9" rx="1" fill="#a5713e"/>`;
}
function makoletBackSVG() {
const shelf = (y) => `<rect x="0" y="${y}" width="360" height="8" fill="#c99a6b"/><rect x="0" y="${y + 8}" width="360" height="4" fill="#a87a4e"/>`;
return `<svg class="hs-bg" viewBox="0 0 360 700" width="360" height="700">
      <rect width="360" height="700" fill="#eaf4ec"/>
      <rect x="0" y="300" width="360" height="260" fill="#f4faf5"/>
      ${shelf(352)}${shelf(422)}${shelf(492)}
      ${SHELF_GOODS.map(g => `<g transform="translate(${g.x},${g.y})">${goodSVG(g.kind, 44).replace("<svg ", "<svg x=\"0\" y=\"0\" ")}${g.crate ? crateSVG() : ""}</g>`).join("")}
    </svg>`;
}
function makoletFrontSVG() {
return `<svg class="hs-abs hs-full" viewBox="0 0 360 700" width="360" height="700" style="left:0;top:0;width:360px;height:700px">
      <g filter="url(#hsPaper)">
        <rect x="0" y="282" width="360" height="34" fill="#3f8f5a"/>
        <text x="180" y="307" text-anchor="middle" font-size="20" font-weight="700" fill="#fff" font-family="Arial, 'DejaVu Sans', sans-serif">מַכֹּלֶת</text>
      </g>
      <g filter="url(#hsPaper)">
        <rect x="0" y="556" width="360" height="14" fill="#d8c3a5"/>
        <rect x="0" y="568" width="360" height="132" fill="#fff"/>
      </g>
      <rect x="0" y="606" width="360" height="10" fill="#3f8f5a"/>
      <g filter="url(#hsPaper)">
        <rect x="282" y="512" width="62" height="44" rx="6" fill="#4b5668"/>
        <rect x="290" y="518" width="46" height="14" rx="3" fill="#bfe6c8"/>
        <text x="313" y="529" text-anchor="middle" font-size="10" font-weight="700" fill="#2c6b3f" font-family="Arial, sans-serif">₪</text>
        <rect x="292" y="538" width="10" height="6" rx="2" fill="#dfe6ee"/><rect x="308" y="538" width="10" height="6" rx="2" fill="#dfe6ee"/><rect x="324" y="538" width="10" height="6" rx="2" fill="#dfe6ee"/>
      </g>
      <g transform="translate(14,520)">${goodSVG("bag", 40)}</g>
    </svg>`;
}
const VIEW_MIN = 300;
function createStage(view, opts) {
opts = opts || {};
const female = opts.gender === "f";
const profile = opts.profile || {};
const friendLook = female ? LOOK.tzila : LOOK.david;
const playerLook = female ? LOOK.playerF : LOOK.playerM;
const place = opts.place || "taxi";
const anims = [];
let dead = false;
const root = document.createElement("div");
root.className = "hs-stage";
root.innerHTML = DEFS;
const frame = document.createElement("div");
frame.className = "hs-frame hs-stage-frame";
root.appendChild(frame);
view.appendChild(root);
function put(parent, html, x, y, w, h, cls) {
const e = document.createElement("div");
e.className = "hs-abs " + (cls || "");
e.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
e.innerHTML = html;
parent.appendChild(e);
return e;
}
function playerFig(pose) {
try {
if (window.HirbisAvatar && typeof HirbisAvatar.svg === "function") {
const sv = HirbisAvatar.svg(profile.avatar, { pose: pose });
if (sv) return `<div class="hs-fig hs-custom">${sv}</div>`;
}
} catch (e) {}
return `<div class="hs-fig">${personSVG(playerLook)}</div>`;
}
const fig = (look) => `<div class="hs-fig">${personSVG(look)}</div>`;
const who = {};
let far, mid, dashes, breadBox = null;
const close = place === "counter" || place === "makolet";
if (!close) {
frame.insertAdjacentHTML("beforeend", bgStreetSky());
far = put(frame, farTile() + farTile(), 0, 0, 1440, 700, "hs-layer");
put(frame, bgStreetGround(), 0, 0, 360, 700);
mid = put(frame, midTile() + midTile() + midTile(), 0, 0, 1080, 700, "hs-layer");
let dashHTML = ""; for (let i = 0; i < 5; i++) dashHTML += dashTile();
dashes = put(frame, dashHTML, 0, 0, 600, 700, "hs-layer");
}
if (place === "counter") {
root.classList.add("hs-counter");
frame.insertAdjacentHTML("beforeend", counterBackSVG());
who.seller = put(frame, fig(LOOK.seller), 130, 432, 100, 200, "hs-seller");
who.sellerHead = who.seller;
frame.insertAdjacentHTML("beforeend", counterFrontSVG());
breadBox = put(frame, "", 104, 520, 152, 80, "hs-bread");
who.me = put(frame, "", 20, 690, 60, 10);
who.friend = put(frame, "", 280, 690, 60, 10);
} else if (place === "makolet") {
root.classList.add("hs-counter", "hs-makolet");
frame.insertAdjacentHTML("beforeend", makoletBackSVG());
who.seller = put(frame, fig(LOOK.grocer), 130, 432, 100, 200, "hs-seller");
frame.insertAdjacentHTML("beforeend", makoletFrontSVG());
breadBox = put(frame, "", 60, 520, 220, 40, "hs-bread hs-goods");
who.me = put(frame, "", 20, 690, 60, 10);
who.friend = put(frame, "", 280, 690, 60, 10);
} else if (place === "taxi") {
const loops = [
far.animate([{ transform: "translateX(0)" }, { transform: "translateX(-720px)" }], { duration: 9000, iterations: Infinity }),
mid.animate([{ transform: "translateX(0)" }, { transform: "translateX(-360px)" }], { duration: 1800, iterations: Infinity }),
dashes.animate([{ transform: "translateX(0)" }, { transform: "translateX(-120px)" }], { duration: 420, iterations: Infinity })
];
anims.push(...loops);
const big = put(frame, "", 20, 552, 264, 132, "hs-taxi-big");
const taxi = put(big, "", 0, 0, 264, 132, "hs-taxi hs-moving hs-driving");
taxi.innerHTML = `<div class="hs-abs hs-full">${taxiBackSVG()}</div><div class="hs-abs hs-full hs-pass"></div><div class="hs-abs hs-full">${taxiFrontSVG()}</div>`;
const pass = taxi.querySelector(".hs-pass");
put(pass, fig(LOOK.driver), 168, 30, 34, 68);
who.friend = put(pass, fig(friendLook), 101, 30, 34, 68);
who.me = put(pass, playerFig("sit"), 124, 30, 34, 68);
} else {
const shop = put(frame, shopSVG(), 65, 366, 230, 190, "hs-shop");
who.seller = put(shop, "", 64, 72, 36, 30);
who.me = put(frame, playerFig("stand"), 34, 470, 65, 130, "hs-player");
who.friend = put(frame, fig(friendLook), 262, 470, 65, 130);
}
function fit() {
const w = view.clientWidth, h = view.clientHeight;
const sc = close ? Math.min(w / 300, h / 330) : Math.min(w / VIEW_MIN, h / VIEW_MIN);
const bottom = place === "taxi" || close ? H : 628;
const ty = close ? -280 * sc + Math.max(0, (h - 420 * sc) / 2)
: Math.min(0, h - bottom * sc);
frame.style.transform = `translate(${(w - W * sc) / 2}px, ${ty}px) scale(${sc})`;
root.style.setProperty("--split", (ty + 562 * sc) + "px");
}
fit();
window.addEventListener("resize", fit);
let ro = null;
if (window.ResizeObserver) { ro = new ResizeObserver(() => { fit(); placeBubble(); }); ro.observe(view); }
let bubble = null, bubbleAnchor = null, bubbleTop = false;
function placeBubble() {
if (!bubble || !bubbleAnchor) return;
if (bubbleTop) {
const vr = view.getBoundingClientRect(), ar = bubbleAnchor.getBoundingClientRect();
const cx = ar.left - vr.left + ar.width / 2, bw = bubble.offsetWidth, vw = view.clientWidth;
const left = Math.min(Math.max(cx - bw / 2, 8), vw - 8 - bw);
bubble.style.left = left + "px"; bubble.style.top = "46px"; bubble.style.bottom = "auto";
bubble.style.setProperty("--tx", Math.min(Math.max(cx - left, 18), bw - 18) + "px");
return;
}
const b = bubble, anchor = bubbleAnchor;
const vr = view.getBoundingClientRect(), ar = anchor.getBoundingClientRect();
const cx = ar.left - vr.left + ar.width / 2;
const headTop = ar.top - vr.top;
const bw = b.offsetWidth, vw = view.clientWidth;
const left = Math.min(Math.max(cx - bw / 2, 8), vw - 8 - bw);
b.style.left = left + "px";
b.style.bottom = Math.max(view.clientHeight - headTop + 10, 0) + "px";
b.style.setProperty("--tx", Math.min(Math.max(cx - left, 18), bw - 18) + "px");
}
function hide() {
if (!bubble) return;
const b = bubble; bubble = null; bubbleAnchor = null; bubbleTop = false;
b.classList.remove("show");
setTimeout(() => b.remove(), 300);
}
function say(speaker, html) {
hide();
if (dead) return null;
const anchor = who[speaker] || who.friend;
const b = document.createElement("div");
b.className = "hs-st-bubble " + speaker;
b.innerHTML = html;
root.appendChild(b);
bubble = b; bubbleAnchor = anchor; bubbleTop = close && speaker === "seller";
placeBubble();
requestAnimationFrame(() => b.classList.add("show"));
return b;
}
function destroy() {
dead = true;
anims.forEach(a => { try { a.cancel(); } catch (e) {} });
window.removeEventListener("resize", fit);
if (ro) ro.disconnect();
root.remove();
}
let bread = null;
function food(it) {
if (!breadBox) return;
if (place === "makolet") {
const n = breadBox.querySelectorAll(".hs-topping").length;
const x = 4 + (n % 6) * 36, y = n >= 6 ? -18 : 0, w = 38;
const el = document.createElement("div");
el.className = "hs-topping";
el.style.left = x + "px"; el.style.top = y + "px";
el.style.setProperty("--ix", (110 - x - w / 2) + "px");
el.innerHTML = goodSVG(it, w);
breadBox.appendChild(el);
const src = MK_SOURCE[it] || [180, 420];
const dx = src[0] - (60 + x + w / 2), dy = src[1] - (520 + y);
el.animate([
{ transform: `translate(${dx}px, ${dy}px) scale(.9)`, opacity: 0 },
{ transform: `translate(${dx}px, ${dy - 8}px) scale(.9)`, opacity: 1, offset: .15 },
{ transform: `translate(${dx * .45}px, ${Math.min(dy, 0) - 50}px) scale(1.05)`, offset: .55 },
{ transform: "translate(0, 0) scale(1)" }
], { duration: 900, easing: "ease-in-out", fill: "both" });
const s = who.seller;
s.classList.remove("hs-put", "hs-put-l", "hs-put-r"); void s.offsetWidth;
s.classList.add("hs-put", src[0] < 180 ? "hs-put-l" : "hs-put-r");
return;
}
if (it === "pita" || it === "lafa") {
breadBox.innerHTML = "";
breadBox.dataset.kind = it;
bread = document.createElement("img");
bread.className = "hs-bread-base " + it; bread.src = ASSETS + "ing-" + it + ".png";
breadBox.appendChild(bread);
return;
}
const pita = breadBox.dataset.kind === "pita";
const n = breadBox.querySelectorAll(".hs-topping").length;
const spotsL = [[46, 22], [70, 18], [58, 30], [40, 34], [78, 30], [54, 12]];
const spotsP = [[52, 16], [62, 20], [56, 24], [48, 20], [66, 14], [58, 12]];
const [x, y] = (pita ? spotsP : spotsL)[n % 6];
const w = pita ? 34 : 44;
const el = document.createElement("div");
el.className = "hs-topping";
el.style.left = x + "px"; el.style.top = y + "px";
el.innerHTML = chopSVG(it, w);
breadBox.appendChild(el);
const src = SOURCE[it] || [180, 470];
let delay = 0;
if (it.startsWith("meat")) {
delay = 2000;
const sl = who.seller;
sl.classList.remove("hs-put", "hs-put-l", "hs-put-r"); sl.classList.add("hs-cut");
const knife = put(frame, `<svg viewBox="0 0 14 44"><rect x="5" y="0" width="5" height="30" rx="2.5" fill="#d7e0ea"/><path d="M5,2 L10,2 L10,28 Q7.5,32 5,28Z" fill="#eef3f8"/><rect x="4" y="29" width="7" height="14" rx="2.5" fill="#4a3426"/></svg>`, 256, 404, 14, 44, "hs-knife");
for (let i = 0; i < 7; i++) {
const bit = put(frame, chopSVG(it, 22), 266 + (i % 3) * 6, 420 + (i % 4) * 22, 22, 13, "hs-shave");
bit.style.animationDelay = (0.25 + i * 0.2) + "s";
setTimeout(() => bit.remove(), 2200);
}
setTimeout(() => { knife.remove(); sl.classList.remove("hs-cut"); }, 1900);
}
const dx = src[0] - (104 + x + w / 2), dy = src[1] - (520 + y);
el.animate([
{ transform: `translate(${dx}px, ${dy}px) scale(.8)`, opacity: 0 },
{ transform: `translate(${dx}px, ${dy - 10}px) scale(.8)`, opacity: 1, offset: .15 },
{ transform: `translate(${dx * .45}px, ${Math.min(dy, 0) - 60}px) scale(1)`, offset: .55 },
{ transform: "translate(0, 0) scale(1)" }
], { duration: 900, delay, easing: "ease-in-out", fill: "both" });
if (!delay) {
const s = who.seller;
s.classList.remove("hs-put", "hs-put-l", "hs-put-r"); void s.offsetWidth;
s.classList.add("hs-put", src[0] < 180 ? "hs-put-l" : "hs-put-r");
}
}
function wrap(img, cb) {
if (!breadBox) { if (cb) cb(); return; }
breadBox.querySelectorAll(".hs-topping").forEach((t, k) => { t.getAnimations().forEach(a => a.finish()); t.getAnimations().forEach(a => a.cancel()); t.style.transitionDelay = (k * 60) + "ms"; t.classList.add("in"); });
setTimeout(() => {
breadBox.innerHTML = `<img class="hs-wrapped" src="${ASSETS}${img}.png" alt="">`;
}, 900);
setTimeout(() => breadBox.classList.add("give"), 2200);
setTimeout(() => { if (cb) cb(); }, 3600);
}
return { say, hide, destroy, fit, root, food, wrap };
}
window.createStage = createStage;
window.goodSVG = goodSVG;
window.friendFigureSVG = (gender) => personSVG(gender === "f" ? LOOK.tzila : LOOK.david);
window.playArrivalScene = playArrivalScene;
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== chars.js ===== */
try {
(function () {
const V = "20261203b";
const A = ["neutral", "talk", "blink", "happy", "oops"], AB = A.concat(["think", "wave", "point", "listen", "surprised"]);
const HEROES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(x => "hero_m" + x).concat([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(x => "hero_f" + x));
const CHARS = { david: AB, tzila: AB };
["seller", "grocer", "driver", "neighbor", "waitress", "vendor", "doctor", "boss", "clerk", "landlord",
"avi", "rina", "tova", "shlomo", "talia", "yosef", "irit", "batya", "moti", "igor"].concat(HEROES).forEach(id => { CHARS[id] = A; });
const SIZE = { hibri: [600, 640] };
const ENABLED = true;
const has = (id) => ENABLED && !!CHARS[id];
const RIG_ON = () => { try { return localStorage.getItem("hirbis_rig_on") === "1"; } catch (e) { return false; } };
const RIG2_ON = () => { try { return localStorage.getItem("hirbis_rig2") !== "0"; } catch (e) { return true; } };
window.charImgHTML = function (id, cls) {
if (!has(id)) return "";
if (window.HirbisRig && HirbisRig.has2 && HirbisRig.has2(id) && RIG2_ON()) return HirbisRig.html2(id, cls);
if (window.HirbisRig && HirbisRig.has(id) && RIG_ON()) return HirbisRig.html(id, cls);
const b = CHARS[id].includes("think") ? " ci-b" : "";
const [w, h] = SIZE[id] || [360, 768];
return `<div class="ci${b} ${cls || ""}" data-char="${id}" style="aspect-ratio:${w}/${h}">${CHARS[id].map(f =>
`<img class="ci-f ci-${f}" src="assets/chars/${id}_${f}.webp?v=${V}" width="${w}" height="${h}" decoding="async" alt="" draggable="false">`).join("")}</div>`;
};
if (ENABLED) setInterval(() => {
document.querySelectorAll(".ci").forEach(el => {
if (Math.random() < .45 && !el.closest("[hidden]")) { el.classList.add("ci-blinking"); setTimeout(() => el.classList.remove("ci-blinking"), 160); }
});
}, 1700);
const oldFriend = window.friendFigureSVG;
window.friendFigureSVG = function (gender) {
const id = gender === "f" ? "tzila" : "david";
return has(id) ? charImgHTML(id) : (oldFriend ? oldFriend(gender) : "");
};
window.HirbisChars = { has, CHARS, HEROES, V };
const MOOD = { happy: "ci-happy", cheer: "ci-happy ci-hop", dance: "ci-happy ci-hop", fly: "ci-happy ci-hop", run: "ci-happy ci-hop",
sad: "ci-oops", think: "ci-think", wave: "ci-wave", point: "ci-point", listen: "ci-listen", surprised: "ci-surprised", sleep: "ci-sleep",
flyout: "ci-happy ci-flyout", talk: "talking" };
const ONE = { happy: 1000, cheer: 1900, fly: 1300, flyout: 900 };
function mascot3D(host, mood, o) {
if (!host) return null;
o = o || {};
let c = host._haM;
if (!c || !c.el.isConnected) {
if (c && c.destroy) c.destroy();
const w = document.createElement("div");
w.className = "ha-m ha-m3d";
w.innerHTML = charImgHTML("hibri");
host.appendChild(w);
const ci = w.firstElementChild;
c = host._haM = { el: w, mood: null, timer: 0, done: Promise.resolve() };
c.set = function (m, oo) {
oo = oo || {};
clearTimeout(c.timer);
ci.className = "ci ci-b " + (MOOD[m] || "");
if (oo.size) w.style.setProperty("--ha-m-size", oo.size + "px");
w.classList.toggle("ha-m--flip", !!oo.flip);
c.mood = m;
if (m === "cheer" && window.HAnim && HAnim.sparkle && !HAnim.reduced) setTimeout(() => { if (w.isConnected) HAnim.sparkle(w, { count: 8 }); }, 480);
if (ONE[m]) {
c.done = new Promise(res => {
c.timer = setTimeout(() => {
if (m === "flyout") w.classList.add("ha-m--gone");
else if (!oo.hold) c.set(oo.then || "idle");
res();
}, ONE[m]);
});
} else c.done = Promise.resolve();
return c;
};
c.talk = function (ms) { ci.classList.add("talking"); clearTimeout(c.tt); c.tt = setTimeout(() => ci.classList.remove("talking"), ms || 1200); return c; };
c.destroy = function () { clearTimeout(c.timer); clearTimeout(c.tt); w.remove(); host._haM = null; };
}
return c.set(mood || "idle", o);
}
function wrapMascot() {
if (!window.HAnim || !has("hibri") || HAnim._mascotSVG) return;
HAnim._mascotSVG = HAnim.mascot;
HAnim.mascot = mascot3D;
}
window.HirbisChars.wrapMascot = wrapMascot;
window.addEventListener("DOMContentLoaded", wrapMascot);
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== rig.js ===== */
try {
(function () {
const V = "20261127s";
const BOX_W = 360, BOX_H = 768, FIG_TOP = 114, FIG_H = 647, FIG_CX = 183.5;
const RIGS = {
david: {
top: 23, bottom: 1511, cx: 511, headTurn: 1, lips: "#693919", lid: "#392013",
part: { uarmA: [242, 427, 138, 165], farmA: [135, 523, 184, 290], uarmB: [645, 427, 135, 167], farmB: [703, 525, 185, 288],
head: [406, 23, 189, 277], body: [136, 288, 750, 1223] },
joint: { shA: [333.7, 476.7], elA: [283, 560], shB: [690.3, 476.7], elB: [741, 560], neck: [507, 300] },
eyes: { L: [476, 160, 25, 22], R: [542, 158, 25, 22] }, mouth: [513, 213, 50, 17]
},
tzila: {
top: 27, bottom: 1473, cx: 514, headTurn: .45, lips: "#7a2a22", lid: "#301308",
part: { uarmA: [282, 422, 143, 172], farmA: [180, 525, 171, 294], uarmB: [604, 422, 138, 176], farmB: [672, 528, 171, 291],
head: [332, 27, 350, 285], body: [181, 300, 633, 1173] },
joint: { shA: [372.2, 456.3], elA: [312, 559], shB: [655.8, 456.3], elB: [716, 559], neck: [514, 312] },
eyes: { L: [468, 181, 31, 24], R: [553, 180, 29, 25] }, mouth: [509, 235, 33, 13]
}
};
const has = (id) => !!RIGS[id];
const V2R = "20261203a";
const RIGS2 = {
david: { top: 22, bottom: 1514, cx: 504, lips: "#62341c", lid: "#392013",
eyes: { L: [471, 164, 24, 21], R: [538, 158, 23, 21] }, mouth: [510, 216, 37, 13] },
tzila: { top: 42, bottom: 1496, cx: 506, lips: "#913425", lid: "#301308",
eyes: { L: [465, 196, 31, 21], R: [550, 195, 30, 21] }, mouth: [509, 249, 31, 12] }
};
const GEST = ["wave", "point", "thumb", "cheer", "think", "shrug", "oops", "clap"];
const has2 = (id) => !!RIGS2[id];
function faceSVG(R, src, box) {
const E = R.eyes, M = R.mouth;
const cover = (n, e) => `<image class="rg-cov rg-cov-${n}" href="${src("c_" + n)}" xlink:href="${src("c_" + n)}" x="${e[0] - e[2] - 2}" y="${e[1] - e[3] - 2}" width="${Math.floor(2 * e[2] + 5)}" height="${Math.floor(2 * e[3] + 5)}"/>`;
const half = (n, e) => { const x = e[0] - e[2] - 2, y = e[1] - e[3] - 2, w = Math.floor(2 * e[2] + 5), hh = Math.floor(2 * e[3] + 5);
return `<svg x="${x}" y="${y}" width="${w}" height="${Math.round(hh * .48)}" viewBox="0 0 ${w} ${Math.round(hh * .48)}" overflow="hidden"><image href="${src("c_" + n)}" xlink:href="${src("c_" + n)}" x="0" y="0" width="${w}" height="${hh}"/></svg>`; };
const lids = (dir) => ["L", "R"].map(s => { const e = E[s], x0 = e[0] - e[2] * .78, x1 = e[0] + e[2] * .78, cy = e[1] + e[3] * (dir > 0 ? .1 : .25);
return `<path d="M${x0} ${cy} Q${e[0]} ${cy + dir * e[3] * .7} ${x1} ${cy}" fill="none" stroke="${R.lid}" stroke-width="${Math.max(3, e[3] * .2)}" stroke-linecap="round"/>`; }).join("");
const mx = M[0], my = M[1], mw = M[2] * 1.5, dark = "#4a1a12", tongue = "#e8817a";
const shape = (n, d, inner) => `<g class="rg-m rg-m-${n}">${d}${inner || ""}</g>`;
const oval = (w, hh, dy) => `<ellipse cx="${mx}" cy="${my + (dy || 0)}" rx="${w / 2}" ry="${hh / 2}" fill="${dark}"/>`;
const mouths =
shape("M", `<path d="M${mx - mw * .36} ${my} Q${mx} ${my + mw * .06} ${mx + mw * .36} ${my}" fill="none" stroke="${R.lips}" stroke-width="${Math.max(3, mw * .07)}" stroke-linecap="round"/>`) +
shape("E", oval(mw * .62, mw * .2), `<rect x="${mx - mw * .25}" y="${my - mw * .1}" width="${mw * .5}" height="${mw * .07}" rx="${mw * .03}" fill="#fff"/>`) +
shape("A", oval(mw * .6, mw * .4, mw * .05), `<ellipse cx="${mx}" cy="${my + mw * .17}" rx="${mw * .2}" ry="${mw * .08}" fill="${tongue}"/>`) +
shape("O", oval(mw * .34, mw * .38, mw * .04), `<ellipse cx="${mx}" cy="${my + mw * .15}" rx="${mw * .1}" ry="${mw * .06}" fill="${tongue}"/>`) +
shape("laugh", `<path d="M${mx - mw * .38} ${my - mw * .06} Q${mx} ${my - mw * .1} ${mx + mw * .38} ${my - mw * .06} Q${mx + mw * .3} ${my + mw * .42} ${mx} ${my + mw * .42} Q${mx - mw * .3} ${my + mw * .42} ${mx - mw * .38} ${my - mw * .06}Z" fill="${dark}"/>`) +
shape("sad", `<path d="M${mx - mw * .3} ${my + mw * .08} Q${mx} ${my - mw * .12} ${mx + mw * .3} ${my + mw * .08}" fill="none" stroke="${R.lips}" stroke-width="${Math.max(3, mw * .07)}" stroke-linecap="round"/>`) +
shape("surprised", oval(mw * .22, mw * .28, mw * .03));
return `<svg class="rg-face" viewBox="${box.join(" ")}" aria-hidden="true">
      <g class="rg-eyec">${cover("eyeL", E.L)}${cover("eyeR", E.R)}</g><g class="rg-eyeh">${half("eyeL", E.L)}${half("eyeR", E.R)}</g>
      <g class="rg-lid rg-lid-closed">${lids(1)}</g><g class="rg-lid rg-lid-happy">${lids(-1)}</g>
      <g class="rg-mouthc">${cover("mouth", M)}</g>${mouths}</svg>`;
}
function build2(id) {
const R = RIGS2[id], k = FIG_H / (R.bottom - R.top);
const X = (u) => ((FIG_CX + (u - R.cx) * k) / BOX_W * 100).toFixed(3);
const Y = (v) => ((FIG_TOP + (v - R.top) * k) / BOX_H * 100).toFixed(3);
const Wp = (w) => (w * k / BOX_W * 100).toFixed(3);
const src = (n) => `assets/rig2/${id}/${n}.webp?v=${V2R}`;
const pl = `left:${X(0)}%;top:${Y(0)}%;width:${Wp(1024)}%`;
const body = `<div class="rg-g rg-torso rg2-body" style="transform-origin:${X(R.cx)}% ${Y(R.bottom)}%">
      <img class="rg-p" src="${src("base")}" alt="" draggable="false" decoding="async" style="${pl}">
      <div class="rg2-facebox" style="${pl}">${faceSVG(R, src, [0, 0, 1024, 1536])}</div></div>`;
const gest = GEST.map(g => `<img class="rg2-g rg2-g-${g}" data-src="${src("g_" + g)}" alt="" draggable="false" decoding="async" style="${pl}">`).join("");
return { body, gest };
}
function build(id) {
const R = RIGS[id], k = FIG_H / (R.bottom - R.top);
const X = (u) => ((FIG_CX + (u - R.cx) * k) / BOX_W * 100).toFixed(3);
const Y = (v) => ((FIG_TOP + (v - R.top) * k) / BOX_H * 100).toFixed(3);
const Wp = (w) => (w * k / BOX_W * 100).toFixed(3);
const src = (n) => `assets/rig/${id}/${n}.webp?v=${V}`;
const img = (n) => { const b = R.part[n]; return `<img class="rg-p rg-${n}i" src="${src(n)}" alt="" draggable="false" decoding="async" style="left:${X(b[0])}%;top:${Y(b[1])}%;width:${Wp(b[2])}%">`; };
const org = (j) => `transform-origin:${X(j[0])}% ${Y(j[1])}%`;
const J = R.joint;
const h = R.part.head, E = R.eyes, M = R.mouth;
const cover = (n, e) => `<image class="rg-cov rg-cov-${n}" href="${src("c_" + n)}" xlink:href="${src("c_" + n)}" x="${e[0] - e[2] - 2}" y="${e[1] - e[3] - 2}" width="${Math.floor(2 * e[2] + 5)}" height="${Math.floor(2 * e[3] + 5)}"/>`;
const half = (n, e) => { const x = e[0] - e[2] - 2, y = e[1] - e[3] - 2, w = Math.floor(2 * e[2] + 5), hh = Math.floor(2 * e[3] + 5);
return `<svg x="${x}" y="${y}" width="${w}" height="${Math.round(hh * .48)}" viewBox="0 0 ${w} ${Math.round(hh * .48)}" overflow="hidden"><image href="${src("c_" + n)}" xlink:href="${src("c_" + n)}" x="0" y="0" width="${w}" height="${hh}"/></svg>`; };
const lids = (cls, dir) => ["L", "R"].map(s => { const e = E[s], x0 = e[0] - e[2] * .78, x1 = e[0] + e[2] * .78, cy = e[1] + e[3] * (dir > 0 ? .1 : .25);
return `<path class="${cls}" d="M${x0} ${cy} Q${e[0]} ${cy + dir * e[3] * .7} ${x1} ${cy}" fill="none" stroke="${R.lid}" stroke-width="${Math.max(3, e[3] * .2)}" stroke-linecap="round"/>`; }).join("");
const mx = M[0], my = M[1], mw = M[2] * 1.5;
const dark = "#4a1a12", tongue = "#e8817a";
const shape = (n, d, inner) => `<g class="rg-m rg-m-${n}">${d}${inner || ""}</g>`;
const oval = (w, hh, dy) => `<ellipse cx="${mx}" cy="${my + (dy || 0)}" rx="${w / 2}" ry="${hh / 2}" fill="${dark}"/>`;
const mouths =
shape("M", `<path d="M${mx - mw * .36} ${my} Q${mx} ${my + mw * .06} ${mx + mw * .36} ${my}" fill="none" stroke="${R.lips}" stroke-width="${Math.max(3, mw * .07)}" stroke-linecap="round"/>`) +
shape("E", oval(mw * .62, mw * .2), `<rect x="${mx - mw * .25}" y="${my - mw * .1}" width="${mw * .5}" height="${mw * .07}" rx="${mw * .03}" fill="#fff"/>`) +
shape("A", oval(mw * .6, mw * .4, mw * .05), `<ellipse cx="${mx}" cy="${my + mw * .17}" rx="${mw * .2}" ry="${mw * .08}" fill="${tongue}"/>`) +
shape("O", oval(mw * .34, mw * .38, mw * .04), `<ellipse cx="${mx}" cy="${my + mw * .15}" rx="${mw * .1}" ry="${mw * .06}" fill="${tongue}"/>`) +
shape("laugh", `<path d="M${mx - mw * .38} ${my - mw * .06} Q${mx} ${my - mw * .1} ${mx + mw * .38} ${my - mw * .06} Q${mx + mw * .3} ${my + mw * .42} ${mx} ${my + mw * .42} Q${mx - mw * .3} ${my + mw * .42} ${mx - mw * .38} ${my - mw * .06}Z" fill="${dark}"/>`,
`<path d="M${mx - mw * .3} ${my - mw * .05} L${mx + mw * .3} ${my - mw * .05} L${mx + mw * .26} ${my + mw * .05} L${mx - mw * .26} ${my + mw * .05}Z" fill="#fff"/><ellipse cx="${mx}" cy="${my + mw * .3}" rx="${mw * .16}" ry="${mw * .08}" fill="${tongue}"/>`) +
shape("sad", `<path d="M${mx - mw * .3} ${my + mw * .08} Q${mx} ${my - mw * .12} ${mx + mw * .3} ${my + mw * .08}" fill="none" stroke="${R.lips}" stroke-width="${Math.max(3, mw * .07)}" stroke-linecap="round"/>`) +
shape("surprised", oval(mw * .22, mw * .28, mw * .03));
const face = `<svg class="rg-face" viewBox="${h[0]} ${h[1]} ${h[2]} ${h[3]}" style="left:${X(h[0])}%;top:${Y(h[1])}%;width:${Wp(h[2])}%" aria-hidden="true">
      <g class="rg-eyec">${cover("eyeL", E.L)}${cover("eyeR", E.R)}</g><g class="rg-eyeh">${half("eyeL", E.L)}${half("eyeR", E.R)}</g>
      <g class="rg-lid rg-lid-closed">${lids("", 1)}</g><g class="rg-lid rg-lid-happy">${lids("", -1)}</g>
      <g class="rg-mouthc">${cover("mouth", M)}</g>${mouths}</svg>`;
const arm = (s) => `<div class="rg-g rg-arm${s}" style="${org(J["sh" + s])}">${img("uarm" + s)}
      <div class="rg-g rg-farm${s}" style="${org(J["el" + s])}">${img("farm" + s)}</div></div>`;
return `${arm("A")}${arm("B")}<div class="rg-g rg-torso" style="${org([R.cx, J.neck[1] + 400])}">${img("body")}
      <div class="rg-g rg-head" style="${org(J.neck)};--ht:${R.headTurn}">${img("head")}${face}</div></div>`;
}
window.HirbisRig = {
has, has2,
html2(id, cls) {
const b = build2(id);
return `<div class="ci rig rig2 ${cls || ""}" data-char="${id}" data-e="open" data-m="smile" data-p="" data-g="" aria-hidden="true"
        style="aspect-ratio:${BOX_W}/${BOX_H}"><div class="rg">${b.body}</div><div class="rg2-gs">${b.gest}</div></div>`;
},
html(id, cls) {
const V2 = window.HirbisChars ? HirbisChars.V : "";
const pose = (f) => `<img class="rg-pose rg-pose-${f}" src="assets/chars/${id}_${f}.webp?v=${V2}" alt="" draggable="false" decoding="async">`;
return `<div class="ci rig ${cls || ""}" data-char="${id}" data-e="open" data-m="smile" data-p="" style="aspect-ratio:${BOX_W}/${BOX_H}"><div class="rg">${build(id)}</div>${pose("happy")}${pose("wave")}</div>`;
}
};
const TALK = ["A", "E", "O", "M", "E", "A", "M", "O"];
function decide(el, now) {
const c = el.classList, up = el.parentElement, act = (n) => c.contains("ci-" + n) || !!(up && up.closest(".act-" + n));
let e = "open", m = "smile", p = "";
const happy = c.contains("ci-happy") || act("cheer") || act("thumb"), oops = c.contains("ci-oops") || act("oops");
const talking = c.contains("talking") || c.contains("lip-on") || !!(up && up.closest(".talking, .act-talk"));
if (happy) { e = "happy"; m = "laugh"; p = "cheer"; }
else if (oops) { e = "half"; m = "sad"; p = "oops"; }
else if (act("think") || c.contains("ci-listen")) { e = "half"; m = "smile"; p = "think"; }
else if (c.contains("ci-surprised")) { m = "surprised"; p = "surprised"; }
else if (act("wave")) p = "wave";
else if (c.contains("ci-point")) p = "point";
if (c.contains("ci-blinking") && e !== "happy") e = "closed";
if (!happy && !oops) {
if (c.contains("lip-on") && el.dataset.lv !== undefined) {
const lv = +el.dataset.lv || 0;
m = lv === 0 ? "M" : lv === 1 ? "E" : lv === 2 ? (el._alt ? "A" : "E") : (el._alt ? "O" : "A");
} else if (c.contains("lip-on")) m = "M";
else if (talking) m = TALK[Math.floor(now / 120) % TALK.length];
if (talking && p === "") p = "talk";
}
return { e, m, p };
}
function tick() {
if (document.hidden) return;
const now = performance.now();
document.querySelectorAll(".ci.rig").forEach(el => {
if (el.closest("[hidden]")) return;
if (!el._ready) { if ([...el.querySelectorAll(".rg img")].every(i => i.complete)) { el._ready = true; el.classList.add("rg-ready"); } }
const lv = el.dataset.lv;
if (lv !== el._lv) { el._lv = lv; if (lv && lv !== "0") el._alt = !el._alt; }
const s = decide(el, now), d = el.dataset;
if (d.e !== s.e) d.e = s.e;
if (d.m !== s.m) d.m = s.m;
if (d.p !== s.p) d.p = s.p;
if (el.classList.contains("rig2")) { const g = gesture2(el, s, now); if (d.g !== g) d.g = g; }
});
}
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const WAVED = {};
function ready(el, g) {
if (!g) return true;
const im = el.querySelector(".rg2-g-" + g); if (!im) return false;
if (!im.getAttribute("src") && im.dataset.src) im.src = im.dataset.src;
return im.complete && im.naturalWidth > 0;
}
function gesture2(el, s, now) {
const g = gesture2raw(el, s, now);
return ready(el, g) ? g : "";
}
function gesture2raw(el, s, now) {
const c = el.classList, up = el.parentElement, act = (n) => c.contains("ci-" + n) || !!(up && up.closest(".act-" + n));
const id = el.dataset.char, lip = c.contains("lip-on");
const talkingNow = lip || c.contains("talking") || !!(up && up.closest(".talking, .act-talk"));
if (!el._born) {
el._born = now;
if (!talkingNow && now - (WAVED[id] || -1e9) > 60000) { WAVED[id] = now; el._g = { g: "wave", until: now + 1500 }; }
}
if (c.contains("ci-listen")) return "";
let want = "";
if (s.p === "cheer") want = act("thumb") ? "thumb" : (el._cheer || (el._cheer = pick(["cheer", "thumb", "clap"])));
else { el._cheer = null;
if (s.p === "oops") want = "oops";
else if (s.p === "think") want = "think";
else if (s.p === "wave") want = "wave";
else if (s.p === "point") want = "point";
else if (s.p === "surprised") want = "oops"; }
if (want) { el._g = null; return want; }
const G = el._g;
if (G && now < G.until) return G.g;
if (G && G.g) { el._g = { g: "", until: now + (s.p === "talk" ? 1400 + Math.random() * 1600 : 6000 + Math.random() * 7000) }; return ""; }
if (!G) { el._g = { g: "", until: now + 5000 + Math.random() * 5000 }; return ""; }
if (s.p === "talk" && lip) { el._g = { g: "", until: now + 600 }; return ""; }
if (s.p === "talk") el._g = { g: pick(["point", "shrug", "point"]), until: now + 1100 };
else el._g = { g: pick(["think", "think", "thumb", "shrug"]), until: now + 1700 };
return el._g.g;
}
setInterval(tick, 70);
setTimeout(() => { try { if (localStorage.getItem("hirbis_rig2") === "0") return; } catch (e) {}
Object.keys(RIGS2).forEach(id => ["base", "c_eyeL", "c_eyeR", "c_mouth", "g_wave", "g_cheer", "g_thumb", "g_oops"]
.forEach(n => { const i = new Image(); i.src = `assets/rig2/${id}/${n}.webp?v=${V2R}`; })); }, 2500);
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== store.js ===== */
try {
(function () {
const VW = 360, VH = 440, NV = 3;
const FOCUS = [180, 550, 900];
const BLUE = "#3a8ad6";
const HL = (x, y, rx, ry, o) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${o || .45}"/>`;
const SH = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#000" opacity=".14"/>`;
const ball = (x, y, r, c, d) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - r * .7},${y + r * .55} A${r},${r} 0 0 0 ${x + r * .95},${y - r * .1} A${r * 1.1},${r * 1.1} 0 0 1 ${x - r * .7},${y + r * .55}Z" fill="${d}" opacity=".55"/>${HL(x - r * .35, y - r * .4, r * .3, r * .2, .5)}`;
const P = {
bread: `${SH(20, 27, 17, 2.5)}<path d="M3,25 Q1,11 13,8 Q20,4 28,8 Q39,11 37,25Z" fill="#b8742f"/><path d="M5,19 Q6,9 15,8.5 Q20,6 27,9 Q35,10 35,19 Q20,13 5,19Z" fill="#d89a52"/>
      <path d="M12,10 l3,7 M19,8.5 l3,7 M26,9.5 l3,7" stroke="#f0c98a" stroke-width="2.2" stroke-linecap="round"/>${HL(14, 11, 5, 1.6, .35)}`,
pita: `${SH(20, 27, 17, 2.5)}<ellipse cx="20" cy="23" rx="17" ry="5" fill="#d8ac6c"/><ellipse cx="20" cy="19.5" rx="17" ry="5" fill="#e6bf82"/><ellipse cx="20" cy="16" rx="17" ry="5.5" fill="#f1d39d"/>
      <circle cx="12" cy="15.5" r="1.1" fill="#c99456"/><circle cx="22" cy="17" r="1.4" fill="#c99456"/><circle cx="28" cy="14.5" r="1" fill="#c99456"/>${HL(16, 13.5, 6, 1.5, .4)}`,
milk: `${SH(20, 29.5, 8, 1.5)}<rect x="17" y="0" width="6" height="3" rx="1" fill="${BLUE}"/><path d="M17.5,3 L22.5,3 L22.5,7 Q27,9 27,13 L27,28 Q27,30 25,30 L15,30 Q13,30 13,28 L13,13 Q13,9 17.5,7Z" fill="#fbfdff" stroke="#c9dcec" stroke-width=".8"/>
      <rect x="13.4" y="15" width="13.2" height="9" fill="${BLUE}"/><text x="20" y="22" text-anchor="middle" font-size="6.2" font-weight="700" fill="#fff" font-family="Arial, sans-serif">חלב</text>
      <rect x="23.5" y="11" width="2" height="16" rx="1" fill="#000" opacity=".06"/><path d="M15.5,10 L15.5,14 M15.5,25 L15.5,27.5" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>`,
cheese: `${SH(20, 26.5, 17, 2)}<path d="M4,25 L36,25 L36,13 L10,8Z" fill="#ffd35a"/><path d="M4,25 L36,25 L36,13 L4,25Z" fill="#efb93a"/>
      <circle cx="15" cy="15" r="2" fill="#e8b23a"/><circle cx="26" cy="19" r="2.5" fill="#d9a12a"/><circle cx="31" cy="15" r="1.4" fill="#e8b23a"/>${HL(16, 11, 5, 1.2, .4)}`,
eggs: `${SH(20, 28.5, 18, 1.6)}<path d="M4,6 L36,6 L34,15 L6,15Z" fill="#d9c7ad"/><rect x="2" y="15" width="36" height="13" rx="2" fill="#c9b49a"/>
      <path d="M2,21.5 L38,21.5" stroke="#b39d82" stroke-width="1"/>
      <ellipse cx="9" cy="14.5" rx="4.2" ry="5" fill="#fff7ea"/><ellipse cx="20" cy="14" rx="4.2" ry="5" fill="#fbeedc"/><ellipse cx="31" cy="14.5" rx="4.2" ry="5" fill="#fff7ea"/>
      ${HL(7.6, 12.4, 1.2, 1.7, .9)}${HL(18.6, 11.9, 1.2, 1.7, .9)}${HL(29.6, 12.4, 1.2, 1.7, .9)}
      <circle cx="9" cy="25" r="1.4" fill="#b39d82"/><circle cx="20" cy="25" r="1.4" fill="#b39d82"/><circle cx="31" cy="25" r="1.4" fill="#b39d82"/>`,
tomatoes: `${SH(20, 27, 16, 2)}${ball(11, 20, 7, "#e5483d", "#a8261d")}${ball(27, 20, 7, "#ef5a4a", "#a8261d")}${ball(19, 13, 6.5, "#e04237", "#a8261d")}
      <path d="M19,6.5 l-3,-1 M19,6.5 l3,-1 M19,6.5 l0,-2.5 M11,13 l-2.5,-1 M11,13 l2.5,-1 M27,13 l-2.5,-1 M27,13 l2.5,-1" stroke="#3f8f4c" stroke-width="1.6" stroke-linecap="round"/>`,
cucumbers: `${SH(20, 27.5, 17, 2)}<path d="M4,15 Q4,11 9,11 L32,9 Q36,9 36,12.5 Q36,16 32,16 L9,18 Q4,18 4,15Z" fill="#2f7d3c"/>
      <path d="M6,23 Q6,19 11,19 L33,19 Q37,19 37,22.5 Q37,26 33,26 L11,27 Q6,27 6,23Z" fill="#3a8f47"/>
      <path d="M9,13 L32,11.5 M11,21.5 L33,21" stroke="#5fb06b" stroke-width="1" stroke-linecap="round"/>
      ${[[8, 14], [11, 12.5], [13, 15.5], [16, 13], [19, 15], [21, 12], [24, 14.2], [27, 11.6], [29, 13.8], [32, 12], [10, 24], [13, 21], [15, 25], [18, 22.5], [21, 24.5], [23, 21], [26, 23.8], [29, 21.2], [31, 24], [34, 22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".45" fill="#e6f5e8"/>`).join("")}`,
apples: `${SH(20, 27, 16, 2)}${ball(11, 20, 7, "#9ccc4a", "#5d8f22")}${ball(27, 20, 7, "#8cc23e", "#5d8f22")}${ball(19, 13, 6.8, "#a6d453", "#5d8f22")}
      <path d="M19,6.5 q0.5,-3 2.5,-4.5" stroke="#7a5233" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M21,4 q4,-2 6,1 q-4,2 -6,-1Z" fill="#3f8f4c"/>`,
bananas: `${SH(22, 27, 15, 2)}<path d="M8,6 Q6,22 22,26 Q32,27 36,20 Q24,24 15,17 Q11,12 11,6Z" fill="#f2c230"/>
      <path d="M11,6 Q11,18 22,21 Q30,22 35,15 Q24,18 17,12 Q14,9 14,6Z" fill="#ffd94f"/>
      <path d="M14,6 Q15,14 23,16 Q30,16 33,10 Q24,13 19,9 Q17,7.5 17,6Z" fill="#ffe680"/>
      <rect x="8" y="3" width="9" height="4" rx="1.5" fill="#6d4a2b"/><circle cx="36" cy="20" r="1" fill="#5a3d24"/><circle cx="35" cy="15" r="1" fill="#5a3d24"/><circle cx="33" cy="10" r="1" fill="#5a3d24"/>`,
lemons: `${SH(20, 27, 16, 2)}${ball(12, 20, 6.5, "#f7dc3c", "#c9a40e")}${ball(27, 20, 6.5, "#fbe14a", "#c9a40e")}${ball(19.5, 13, 6, "#f7dc3c", "#c9a40e")}`,
oranges: `${SH(20, 27, 16, 2)}${ball(11, 20, 7, "#f5932b", "#c25f0a")}${ball(27, 20, 7, "#fa9d35", "#c25f0a")}${ball(19, 13, 6.8, "#f5932b", "#c25f0a")}<circle cx="19" cy="7" r=".9" fill="#5d8f22"/>`,
peppers: `${SH(20, 27, 16, 2)}<path d="M5,14 Q5,8 11,9 Q17,8 17,14 Q17,25 11,26 Q5,25 5,14Z" fill="#e23b2e"/><path d="M22,14 Q22,8 28,9 Q34,8 34,14 Q34,25 28,26 Q22,25 22,14Z" fill="#f3c62c"/>
      <path d="M11,9 l0,-4 M28,9 l0,-4" stroke="#3f8f4c" stroke-width="2.2" stroke-linecap="round"/>${HL(8.5, 13, 1.5, 3, .45)}${HL(25.5, 13, 1.5, 3, .5)}`,
potatoes: `${SH(20, 27, 16, 2)}<ellipse cx="12" cy="20" rx="8" ry="6" fill="#c89a62"/><ellipse cx="27" cy="20.5" rx="8" ry="5.5" fill="#bf8e55"/><ellipse cx="19" cy="13.5" rx="7.5" ry="5.5" fill="#d1a56d"/>
      <circle cx="10" cy="19" r=".8" fill="#8d6538"/><circle cx="29" cy="21" r=".8" fill="#8d6538"/><circle cx="21" cy="12" r=".8" fill="#8d6538"/>${HL(16, 11.5, 3, 1.3, .3)}`,
yogurt: `${SH(20, 28.5, 16, 1.5)}${[6, 17, 28].map((x, i) => `<path d="M${x},10 L${x + 8},10 L${x + 7},28 L${x + 1},28Z" fill="#fff" stroke="#dde6ee" stroke-width=".6"/><rect x="${x - .5}" y="8" width="9" height="3" rx="1" fill="${["#e8413a", "#b57be0", "#3a8ad6"][i]}"/><rect x="${x + 1.5}" y="16" width="5" height="5" rx="1" fill="${["#ffb3ae", "#dcc4f2", "#b9d8f5"][i]}"/>`).join("")}`,
water: `${SH(20, 29.5, 14, 1.5)}${[9, 24].map(x => `<path d="M${x},2 L${x + 4},2 L${x + 4},6 Q${x + 8},8 ${x + 8},12 L${x + 8},29 L${x - 4},29 L${x - 4},12 Q${x - 4},8 ${x},6Z" fill="#cfe9fb" opacity=".95"/><rect x="${x - .5}" y="0" width="5" height="2.5" rx="1" fill="#3a8ad6"/><rect x="${x - 4}" y="16" width="12" height="6" fill="#3a8ad6"/>${HL(x - 1.5, 13, .9, 3, .8)}`).join("")}`,
soda: `${SH(20, 29.5, 14, 1.5)}${[9, 24].map(x => `<path d="M${x},2 L${x + 4},2 L${x + 4},6 Q${x + 8},8 ${x + 8},12 L${x + 8},29 L${x - 4},29 L${x - 4},12 Q${x - 4},8 ${x},6Z" fill="#6b2a1c"/><rect x="${x - .5}" y="0" width="5" height="2.5" rx="1" fill="#e8413a"/><rect x="${x - 4}" y="15" width="12" height="7" fill="#e8413a"/>${HL(x - 1.5, 12, .9, 3, .5)}`).join("")}`,
juice: `${SH(20, 29.5, 14, 1.5)}${[8, 22].map(x => `<path d="M${x},6 L${x + 5},1 L${x + 10},6Z" fill="#ffe0b8"/><rect x="${x}" y="6" width="10" height="23" fill="#fff3e2" stroke="#f3d2a8" stroke-width=".6"/>${ball(x + 5, 17, 3.6, "#f5932b", "#c25f0a")}`).join("")}`,
snack: `${SH(20, 29, 15, 1.5)}${[5, 21].map((x, i) => `<path d="M${x},4 L${x + 14},4 L${x + 15},28 L${x - 1},28Z" fill="${i ? "#e8413a" : "#f3c62c"}"/><path d="M${x},4 L${x + 14},4 L${x + 14},6 L${x},6Z" fill="#000" opacity=".15"/><circle cx="${x + 7}" cy="16" r="4" fill="#fff" opacity=".85"/>${HL(x + 3, 10, 1.2, 4, .4)}`).join("")}`,
cookies: `${SH(20, 29, 17, 1.5)}<rect x="3" y="8" width="34" height="20" rx="1.5" fill="#3a5fa8"/><rect x="3" y="8" width="34" height="5" fill="#2c4a86"/><circle cx="14" cy="19" r="5" fill="#c98a4b"/><circle cx="26" cy="20" r="4.5" fill="#b9773a"/><circle cx="13" cy="18" r=".8" fill="#5a3518"/><circle cx="26" cy="19" r=".8" fill="#5a3518"/>`,
cans: `${SH(20, 29, 17, 1.5)}${[4, 15.5, 27].map((x, i) => `<rect x="${x}" y="10" width="9" height="19" rx="1.5" fill="#c9d1da"/><rect x="${x}" y="13" width="9" height="13" fill="${["#e8413a", "#3f8f5a", "#f3c62c"][i]}"/><rect x="${x + 1.5}" y="13" width="1.5" height="13" fill="#fff" opacity=".35"/>`).join("")}`,
rice: `${SH(20, 29, 16, 1.5)}${[4, 21].map(x => `<path d="M${x + 1},5 L${x + 14},5 L${x + 15},28 L${x},28Z" fill="#f4efe2" stroke="#d9d0bb" stroke-width=".6"/><rect x="${x + 2}" y="12" width="11" height="8" rx="1" fill="#3f8f5a"/>`).join("")}`,
bag: `${SH(20, 29, 15, 1.5)}<path d="M8,10 L32,10 L35,28 L5,28Z" fill="#fff" stroke="#d7e3ee"/><path d="M13,10 q0,-8 7,-8 q7,0 7,8" stroke="#d7e3ee" stroke-width="2" fill="none"/>
      <text x="20" y="23" text-anchor="middle" font-size="7" font-weight="700" fill="${BLUE}" font-family="Arial, sans-serif">שקית</text>`
};
function prodSVG(kind, w) {
return `<svg viewBox="0 0 40 30" width="${w}" height="${Math.round(w * .75)}" overflow="visible">${P[kind] || P.bag}</svg>`;
}
const inner = (kind, x, y, w) => `<svg x="${x}" y="${y}" width="${w}" height="${w * .75}" viewBox="0 0 40 30" overflow="visible">${P[kind]}</svg>`;
const SPOTS = [];
[["bananas", "apples", "lemons", "oranges"], ["tomatoes", "cucumbers", "peppers", "potatoes"]].forEach((row, r) => {
row.forEach((k, i) => SPOTS.push({ kind: k, view: 0, x: 8 + i * 88, y: 196 + r * 84, w: 80, h: 56, type: "crate", price: ["5.90", "7.90", "6.90", "4.90", "6.90", "5.90", "9.90", "3.90"][r * 4 + i] }));
});
SPOTS.push({ kind: "bread", view: 1, x: 372, y: 182, w: 86, h: 44, type: "rack", price: "8.90" });
SPOTS.push({ kind: "bread", view: 1, x: 372, y: 244, w: 86, h: 44, type: "rack", price: "8.90" });
SPOTS.push({ kind: "pita", view: 1, x: 372, y: 306, w: 86, h: 44, type: "rack", price: "6.50" });
const FRIDGE = [["milk", "yogurt", "cheese", "eggs"], ["water", "juice", "cheese", "eggs"], ["soda", "soda", "water", "yogurt"]];
FRIDGE.forEach((col, c) => col.forEach((k, r) => SPOTS.push({ kind: k, view: 2, x: 742 + c * 108, y: 96 + r * 72, w: 96, h: 56, type: "fridge", price: { milk: "6.90", yogurt: "4.50", cheese: "12.90", eggs: "13.90", water: "3.90", juice: "9.90", soda: "7.50" }[k] })));
function spotHTML(s, i) {
const n = s.type === "crate" ? 5 : s.type === "rack" ? 2 : 2;
let units = "";
if (s.type === "crate") {
units = inner(s.kind, 2, 6, 38) + inner(s.kind, 40, 6, 38) + inner(s.kind, 21, -4, 38) + inner(s.kind, -2, 16, 40) + inner(s.kind, 38, 16, 40);
} else {
const w = s.type === "rack" ? 42 : 46;
for (let k = 0; k < n; k++) units += inner(s.kind, 2 + k * (s.w - w - 4) / (n - 1 || 1), s.h - w * .75 - 6, w);
}
const crateFront = s.type === "crate" ? `<rect x="-3" y="${s.h - 22}" width="${s.w + 6}" height="22" rx="2" fill="url(#mkWood)"/><path d="M-3,${s.h - 12} L${s.w + 3},${s.h - 12}" stroke="#8a5a2e" stroke-width="1.2" opacity=".7"/>` : "";
const tag = `<g transform="translate(${s.w / 2 - 15},${s.h + (s.type === "fridge" ? 2 : 3)})"><rect width="30" height="11" rx="1.5" fill="#fff" stroke="#e1d6c4" stroke-width=".6"/><rect width="30" height="3" fill="#f3c62c"/><text x="15" y="10" text-anchor="middle" font-size="6.6" font-weight="700" fill="#2b2f3a" font-family="Arial, sans-serif">₪${s.price}</text></g>`;
return `<g class="mk-spot" data-i="${i}" data-kind="${s.kind}" transform="translate(${s.x},${s.y})">
      <rect class="mk-hit" x="-4" y="-6" width="${s.w + 8}" height="${s.h + 18}" fill="transparent"/>
      <g class="mk-units">${units}</g>${crateFront}${tag}</g>`;
}
function decorShelf(x, y, w, kinds) {
let s = `<rect x="${x}" y="${y + 34}" width="${w}" height="6" fill="url(#mkMetal)"/><rect x="${x}" y="${y + 40}" width="${w}" height="3" fill="#9aa3ad"/>`;
const step = w / kinds.length;
kinds.forEach((k, i) => { s += inner(k, x + i * step + 2, y + 2, Math.min(step - 4, 46)); });
return s;
}
function worldSVG() {
let floor = "";
for (let x = -540; x < 1620; x += 60) floor += `<path d="M${540 + (x - 540) * .55},392 L${x},440" stroke="#cdbb9b" stroke-width="1.2"/>`;
[404, 420].forEach(y => floor += `<path d="M0,${y} L1080,${y}" stroke="#cdbb9b" stroke-width="1"/>`);
let lamps = "";
for (let x = 40; x < 1080; x += 180) lamps += `<rect x="${x}" y="10" width="100" height="9" rx="4" fill="#fffef6"/><rect x="${x - 10}" y="19" width="120" height="16" fill="url(#mkGlow)"/>`;
const v0 = decorShelf(10, 64, 340, ["rice", "rice", "cans", "cookies", "cans", "rice", "cookies"]) + decorShelf(10, 120, 340, ["cookies", "snack", "cans", "snack", "cookies", "cans", "snack"]) +
`<path d="M0,250 L360,250 L360,392 L0,392Z" fill="url(#mkWood)" opacity=".35"/>
       <rect x="0" y="252" width="360" height="8" fill="#8a5a2e" opacity=".6"/><rect x="0" y="336" width="360" height="8" fill="#8a5a2e" opacity=".6"/>`;
const v1 = decorShelf(470, 50, 240, ["snack", "snack", "cookies", "snack", "snack"]) + decorShelf(470, 104, 240, ["soda", "water", "juice", "soda", "water"]) +
decorShelf(470, 158, 240, ["cans", "rice", "cookies", "cans", "rice"]) +
`<rect x="366" y="170" width="98" height="226" rx="3" fill="none" stroke="#8d969f" stroke-width="4"/>
       ${[226, 288, 350].map(y => `<rect x="366" y="${y}" width="98" height="5" fill="url(#mkMetal)"/>`).join("")}`;
let v2 = `<rect x="730" y="58" width="338" height="340" rx="8" fill="#e9eef3"/><rect x="736" y="64" width="326" height="22" rx="4" fill="#2f6fb2"/>
      <text x="899" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" font-family="Arial, sans-serif">❄</text>`;
for (let c = 0; c < 3; c++) {
const x = 738 + c * 108;
v2 += `<rect x="${x}" y="90" width="104" height="300" fill="url(#mkCold)"/>`;
for (let r = 0; r < 4; r++) v2 += `<rect x="${x}" y="${150 + r * 72}" width="104" height="4" fill="#c4ced8"/>`;
}
return `<svg class="mk-world-svg" viewBox="0 0 1080 440" width="1080" height="440">
      <defs>
        <linearGradient id="mkWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe4cf"/><stop offset="1" stop-color="#e2d3b8"/></linearGradient>
        <linearGradient id="mkFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4d6bc"/><stop offset="1" stop-color="#d6c4a3"/></linearGradient>
        <linearGradient id="mkWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c99a63"/><stop offset="1" stop-color="#a87442"/></linearGradient>
        <linearGradient id="mkMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9dee3"/><stop offset="1" stop-color="#aeb6be"/></linearGradient>
        <linearGradient id="mkCold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4fbff"/><stop offset="1" stop-color="#d9ebf6"/></linearGradient>
        <linearGradient id="mkGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe8" stop-opacity=".7"/><stop offset="1" stop-color="#fffbe8" stop-opacity="0"/></linearGradient>
        <linearGradient id="mkCounter" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98a58"/><stop offset="1" stop-color="#8f6236"/></linearGradient>
      </defs>
      <rect width="1080" height="44" fill="#f3ede2"/><rect y="44" width="1080" height="348" fill="url(#mkWall)"/>
      ${lamps}
      <rect y="392" width="1080" height="48" fill="url(#mkFloor)"/>${floor}<rect y="386" width="1080" height="7" fill="#c7b391"/>
      ${v0}${v1}${v2}
      ${SPOTS.map(spotHTML).join("")}
    </svg>`;
}
function overlaySVG() {
let glass = "";
for (let c = 0; c < 3; c++) {
const x = 738 + c * 108;
glass += `<rect x="${x}" y="90" width="104" height="300" fill="#dff1ff" opacity=".12"/>
        <path d="M${x + 14},90 L${x + 40},90 L${x + 4},170 L${x},170 L${x},120Z" fill="#fff" opacity=".28"/>
        <path d="M${x + 60},90 L${x + 70},90 L${x + 20},200 L${x + 10},200Z" fill="#fff" opacity=".16"/>
        <rect x="${x - 2}" y="88" width="108" height="304" rx="3" fill="none" stroke="#b7c0c9" stroke-width="5"/>
        <rect x="${x + 92}" y="200" width="5" height="60" rx="2.5" fill="#8d969f"/>`;
}
return `<svg class="mk-over" viewBox="0 0 1080 440" width="1080" height="440">
      ${glass}
      <!-- прилавок -->
      <rect x="470" y="266" width="250" height="12" rx="3" fill="#e9e1d2"/>
      <rect x="474" y="278" width="246" height="112" fill="url(#mkCounter)"/>
      <rect x="474" y="278" width="246" height="7" fill="#000" opacity=".15"/>
      ${[0, 1, 2].map(i => `<rect x="${486 + i * 80}" y="296" width="66" height="80" rx="3" fill="#000" opacity=".07"/>`).join("")}
      <!-- касса -->
      <rect x="642" y="226" width="64" height="40" rx="5" fill="#3b4352"/><rect x="648" y="231" width="52" height="14" rx="2" fill="#a8e0b6"/>
      <text x="674" y="242" text-anchor="middle" font-size="10" font-weight="700" fill="#2c6b3f" font-family="Arial, sans-serif">₪</text>
      ${[0, 1, 2, 3].map(i => `<rect x="${650 + i * 12}" y="251" width="9" height="5" rx="1.5" fill="#d7dde4"/>`).join("")}
      <rect x="612" y="246" width="20" height="20" rx="3" fill="#2b2f3a"/><rect x="615" y="249" width="14" height="7" rx="1" fill="#7fb2e5"/>
    </svg>`;
}
function facadeSVG() {
return `<svg viewBox="0 0 360 440" width="360" height="440">
      <rect width="360" height="440" fill="#bfe0f5"/><rect y="70" width="360" height="330" fill="#e8dcc4"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M0,${110 + i * 38} L360,${110 + i * 38}" stroke="#d7c8ab" stroke-width="2"/>`).join("")}
      <rect x="30" y="86" width="300" height="52" rx="6" fill="#2f7d4b"/><rect x="30" y="86" width="300" height="10" rx="5" fill="#fff" opacity=".12"/>
      <text x="180" y="125" text-anchor="middle" font-size="32" font-weight="700" fill="#fff" font-family="Arial, 'DejaVu Sans', sans-serif">מכולת</text>
      <rect x="20" y="160" width="80" height="120" rx="4" fill="#9fc8e4"/><rect x="260" y="160" width="80" height="120" rx="4" fill="#9fc8e4"/>
      ${inner("soda", 30, 220, 30)}${inner("snack", 62, 222, 30)}${inner("bread", 270, 222, 32)}${inner("juice", 302, 222, 30)}
      <rect x="112" y="158" width="136" height="242" fill="#efe4cf"/>
      <rect x="112" y="158" width="136" height="14" fill="#f8f3ea"/><rect x="140" y="162" width="80" height="5" rx="2" fill="#fffef6"/>
      <rect x="112" y="200" width="136" height="4" fill="#aeb6be"/><rect x="112" y="250" width="136" height="4" fill="#aeb6be"/>
      ${inner("snack", 116, 176, 30)}${inner("cookies", 148, 178, 30)}${inner("snack", 182, 176, 30)}${inner("cans", 214, 178, 30)}
      ${inner("soda", 116, 226, 30)}${inner("water", 148, 226, 30)}${inner("juice", 182, 226, 30)}${inner("soda", 214, 226, 30)}
      <rect x="150" y="290" width="60" height="70" rx="3" fill="#a87442"/><rect x="146" y="286" width="68" height="6" fill="#e9e1d2"/>
      <rect x="112" y="360" width="136" height="40" fill="#d9c9ab"/>
      <rect class="mk-door-l" x="116" y="162" width="64" height="238" fill="#a9d0ea" stroke="#7d8b99" stroke-width="3"/>
      <rect class="mk-door-r" x="180" y="162" width="64" height="238" fill="#a9d0ea" stroke="#7d8b99" stroke-width="3"/>
      <rect y="400" width="360" height="40" fill="#b9b1a3"/>
      <rect x="40" y="356" width="56" height="44" rx="3" fill="#a87442"/>${inner("apples", 40, 334, 28)}${inner("oranges", 66, 334, 28)}
    </svg>`;
}
const SELLER = { head: "round", skin: 2, eyes: "round", mouth: "grin", hair: "short", hairColor: 0, top: "shirt", topColor: 4, bottom: "jeans", bottomColor: 0,
gender: "m", body: "base", beard: "short", payot: "none", headwear: "kippa", kippaColor: 0 };
function createStore(view, opts) {
opts = opts || {};
let dead = false, cur = 1;
const root = document.createElement("div");
root.className = "hs-stage mk-stage";
root.innerHTML = `<div class="mk-world"></div><div class="mk-basket" hidden><span>🧺</span><b>0</b></div>`;
view.appendChild(root);
const world = root.querySelector(".mk-world");
world.innerHTML = worldSVG();
const seller = document.createElement("div");
seller.className = "mk-seller";
let sv = "";
try { if (window.HirbisAvatar) sv = HirbisAvatar.svg(HirbisAvatar.sanitize(Object.assign(HirbisAvatar.defaults("m"), SELLER)), { pose: "stand" }); } catch (e) {}
seller.innerHTML = sv || (window.friendFigureSVG ? friendFigureSVG("m") : "");
world.appendChild(seller);
world.insertAdjacentHTML("beforeend", overlaySVG());
const goods = document.createElement("div"); goods.className = "mk-goods"; world.appendChild(goods);
const basket = root.querySelector(".mk-basket");
const meA = document.createElement("div"); meA.className = "mk-anchor me"; root.appendChild(meA);
const frA = document.createElement("div"); frA.className = "mk-anchor fr"; root.appendChild(frA);
const who = { seller, me: meA, friend: frA };
const intro = document.createElement("div");
intro.className = "mk-intro"; intro.innerHTML = facadeSVG();
root.appendChild(intro);
const introMs = 1600;
if (window.cutDoorHole) window.cutDoorHole(intro);
setTimeout(() => intro.classList.add("open"), 150);
setTimeout(() => intro.classList.add("walk"), 550);
setTimeout(() => { intro.remove(); seller.classList.add("wave"); setTimeout(() => seller.classList.remove("wave"), 1800); }, introMs);
let bubble = null, anchor = null, top = false;
let sc = 1;
function fit() {
const w = view.clientWidth, h = view.clientHeight;
sc = Math.max(w / VW, Math.min(h / VH, w / VW * 1.3));
const fx = FOCUS[cur];
const x = Math.min(0, Math.max(w - 1080 * sc, -fx * sc + w / 2));
const y = h >= VH * sc ? h - VH * sc : (h - VH * sc) / 2;
world.style.transform = `translate(${x}px, ${y}px) scale(${sc})`;
const isc = Math.max(w / VW, Math.min(h / VH, w / VW * 1.3));
intro.style.transform = `translate(${(w - VW * isc) / 2}px, ${h - VH * isc}px) scale(${isc})`;
placeBubble();
}
function look(i) {
i = Math.max(0, Math.min(NV - 1, i));
if (i === cur) return cur;
cur = i;
root.classList.remove("mk-step"); void root.offsetWidth; root.classList.add("mk-step");
fit();
return cur;
}
fit();
window.addEventListener("resize", fit);
let ro = null;
if (window.ResizeObserver) { ro = new ResizeObserver(fit); ro.observe(view); }
const api = { onPick: null };
world.addEventListener("click", (e) => {
const g = e.target.closest(".mk-spot");
if (!g || dead) return;
e.stopPropagation();
if (api.onPick) api.onPick(g.dataset.kind, g);
});
let sx = null;
root.addEventListener("pointerdown", e => { sx = e.clientX; });
root.addEventListener("pointerup", e => {
if (sx === null) return;
const dx = e.clientX - sx; sx = null;
if (Math.abs(dx) > 60 && api.onSwipe) api.onSwipe(dx < 0 ? 1 : -1);
});
function shake(g) { g.classList.remove("mk-no"); void g.getBBox(); g.classList.add("mk-no"); }
let taken = 0;
function pick(g) {
const units = [...g.querySelectorAll(".mk-units > svg")].filter(u => !u.classList.contains("gone"));
const u = units[units.length - 1];
const r = (u || g).getBoundingClientRect(), vr = root.getBoundingClientRect();
const fly = document.createElement("div");
fly.className = "mk-fly";
fly.innerHTML = prodSVG(g.dataset.kind, r.width);
fly.style.left = (r.left - vr.left) + "px"; fly.style.top = (r.top - vr.top) + "px";
root.appendChild(fly);
if (u) u.classList.add("gone");
basket.hidden = false;
const br = basket.getBoundingClientRect();
fly.animate([
{ transform: "translate(0,0) scale(1)", opacity: 1 },
{ transform: `translate(${(br.left - r.left) * .5}px, ${(br.top - r.top) * .5 - 60}px) scale(1.1)`, opacity: 1, offset: .5 },
{ transform: `translate(${br.left - r.left}px, ${br.top - r.top}px) scale(.35)`, opacity: .2 }
], { duration: 750, easing: "ease-in-out" }).onfinish = () => {
fly.remove(); taken++;
basket.querySelector("b").textContent = taken;
basket.classList.remove("bump"); void basket.offsetWidth; basket.classList.add("bump");
};
}
function food(kind) {
const n = goods.children.length;
const el = document.createElement("div");
el.className = "mk-good";
el.style.left = (488 + (n % 5) * 30) + "px"; el.style.top = (n >= 5 ? 222 : 238) + "px";
el.style.setProperty("--ix", (575 - (488 + (n % 5) * 30)) + "px");
el.innerHTML = prodSVG(kind, 34);
goods.appendChild(el);
el.animate([{ transform: "translate(-80px, 160px) scale(.6)", opacity: 0 }, { transform: "translate(-30px, -50px) scale(1.05)", opacity: 1, offset: .6 }, { transform: "none" }],
{ duration: 700, easing: "ease-out", fill: "both" });
if (kind !== "bag") { taken = Math.max(0, taken - 1); basket.querySelector("b").textContent = taken; if (!taken) basket.hidden = true; }
seller.classList.remove("mk-scan"); void seller.offsetWidth; seller.classList.add("mk-scan");
}
function wrap(img, cb) {
[...goods.children].forEach((t, k) => { t.getAnimations().forEach(a => a.cancel()); t.style.transitionDelay = (k * 70) + "ms"; t.classList.add("in"); });
setTimeout(() => {
const b = document.createElement("img");
b.className = "mk-bagfull"; b.src = "assets/" + img + ".png"; b.alt = "";
goods.appendChild(b);
}, 900);
setTimeout(() => goods.classList.add("give"), 2200);
setTimeout(() => { if (cb) cb(); }, 3600);
}
function placeBubble() {
if (!bubble || !anchor) return;
const vr = view.getBoundingClientRect(), ar = anchor.getBoundingClientRect();
const cx = ar.left - vr.left + ar.width / 2, bw = bubble.offsetWidth, vw = view.clientWidth;
const left = Math.min(Math.max(cx - bw / 2, 8), vw - 8 - bw);
bubble.style.left = left + "px";
bubble.style.setProperty("--tx", Math.min(Math.max(cx - left, 18), bw - 18) + "px");
if (top) { bubble.style.top = "46px"; bubble.style.bottom = "auto"; }
else bubble.style.bottom = Math.max(view.clientHeight - (ar.top - vr.top) + 10, 0) + "px";
}
function hide() {
if (!bubble) return;
const b = bubble; bubble = null; anchor = null;
b.classList.remove("show"); seller.classList.remove("talk");
setTimeout(() => b.remove(), 300);
}
function say(speaker, html) {
hide();
if (dead) return null;
const b = document.createElement("div");
b.className = "hs-st-bubble " + speaker;
b.innerHTML = html;
root.appendChild(b);
bubble = b; anchor = who[speaker] || who.friend; top = speaker === "seller";
if (speaker === "seller") { if (cur !== 1) look(1); seller.classList.add("talk"); }
placeBubble();
requestAnimationFrame(() => b.classList.add("show"));
return b;
}
function destroy() {
dead = true;
window.removeEventListener("resize", fit);
if (ro) ro.disconnect();
root.remove();
}
return Object.assign(api, { say, hide, destroy, fit, root, food, wrap, look, pick, shake, introMs, current: () => cur, views: NV });
}
window.createStore = createStore;
window.storeProdSVG = prodSVG;
window.goodSVG = prodSVG;
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== places.js ===== */
try {
(function () {
const VW = 360, VH = 440, NV = 3, W = 1080;
const FOCUS = [180, 540, 900];
const ink = "#2b2f3a";
const HL = (x, y, rx, ry, o) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${o || .4}"/>`;
const SHD = (x, y, rx, ry, o) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#000" opacity="${o || .12}"/>`;
function planks(y0, y1, c1, c2) {
let s = `<rect x="0" y="${y0}" width="${W}" height="${y1 - y0}" fill="${c1}"/>`;
for (let y = y0 + 12; y < y1; y += 14) s += `<path d="M0,${y} L${W},${y}" stroke="${c2}" stroke-width="1.2" opacity=".6"/>`;
for (let i = 0; i < 40; i++) { const y = y0 + 6 + (i % 4) * 14, x = (i * 97) % W; s += `<path d="M${x},${y - 6} L${x},${y + 6}" stroke="${c2}" stroke-width="1" opacity=".5"/>`; }
return s;
}
const doorway = (x) => `<rect x="${x - 10}" y="60" width="20" height="332" fill="#000" opacity=".06"/><rect x="${x - 3}" y="60" width="6" height="332" fill="#fff" opacity=".5"/>`;
const ART = {
bed: { vb: [190, 120], svg: () => `${SHD(95, 116, 92, 5)}
      <rect x="4" y="10" width="20" height="104" rx="5" fill="#8a5a36"/><rect x="166" y="46" width="20" height="68" rx="5" fill="#8a5a36"/>
      <rect x="18" y="56" width="154" height="36" rx="6" fill="#f4f6fa"/>
      <path d="M60,52 L172,52 L172,92 L60,92Z" fill="#5aa9f0"/><path d="M60,52 Q116,44 172,52 L172,62 Q116,56 60,62Z" fill="#7fc0f5"/>
      ${[80, 104, 128, 152].map(x => `<circle cx="${x}" cy="76" r="3" fill="#fff" opacity=".55"/>`).join("")}
      <rect x="26" y="40" width="40" height="22" rx="10" fill="#fff"/><rect x="28" y="42" width="36" height="6" rx="3" fill="#e9eef5"/>
      <rect x="18" y="90" width="154" height="16" rx="4" fill="#a87442"/><rect x="24" y="104" width="10" height="12" fill="#6b4426"/><rect x="156" y="104" width="10" height="12" fill="#6b4426"/>` },
window: { vb: [120, 120], svg: () => `
      <rect x="0" y="0" width="120" height="112" rx="4" fill="#fff"/>
      <rect x="8" y="8" width="104" height="96" fill="#9fd3f5"/><circle cx="88" cy="30" r="12" fill="#ffd54f"/>
      <path d="M8,84 Q30,66 52,80 Q74,62 112,78 L112,104 L8,104Z" fill="#c9e8b0"/>
      <rect x="20" y="58" width="14" height="30" fill="#e9dcc6"/><rect x="40" y="48" width="18" height="40" fill="#f2e6d0"/><rect x="64" y="62" width="14" height="26" fill="#e9dcc6"/>
      <rect x="57" y="8" width="6" height="96" fill="#fff"/><rect x="8" y="53" width="104" height="5" fill="#fff"/>
      <path d="M-6,-2 L22,-2 Q14,56 26,114 L-6,114Z" fill="#e8913a" opacity=".9"/><path d="M126,-2 L98,-2 Q106,56 94,114 L126,114Z" fill="#e8913a" opacity=".9"/>
      <rect x="-10" y="-6" width="140" height="6" rx="3" fill="#8a5a36"/><rect x="-4" y="110" width="128" height="8" rx="2" fill="#f4f0e8"/>` },
table: { vb: [150, 80], svg: () => `${SHD(75, 77, 70, 4)}
      <rect x="0" y="10" width="150" height="12" rx="3" fill="#b98a58"/><rect x="0" y="8" width="150" height="5" rx="2" fill="#d2a571"/>
      <rect x="12" y="22" width="9" height="56" fill="#8a5a36"/><rect x="129" y="22" width="9" height="56" fill="#8a5a36"/>
      <rect x="30" y="-4" width="26" height="14" rx="3" fill="#fff"/><path d="M33,-4 L53,-4" stroke="#e9eef5" stroke-width="3"/>
      <path d="M96,10 L98,-14 Q104,-20 110,-14 L112,10Z" fill="#7fc0f5" opacity=".7"/><path d="M104,-16 Q99,-30 92,-28 M104,-16 Q110,-32 117,-27" stroke="#3f8f4c" stroke-width="2" fill="none"/>
      <circle cx="92" cy="-28" r="4" fill="#ff8a35"/><circle cx="117" cy="-27" r="4" fill="#e8413a"/>` },
fridge: { vb: [92, 230], svg: () => `${SHD(46, 228, 44, 4)}
      <rect x="0" y="0" width="92" height="226" rx="10" fill="#eef2f6"/><rect x="0" y="0" width="92" height="226" rx="10" fill="none" stroke="#c8d0d8" stroke-width="3"/>
      <path d="M2,84 L90,84" stroke="#c8d0d8" stroke-width="3"/><rect x="74" y="24" width="7" height="44" rx="3.5" fill="#aeb6be"/><rect x="74" y="98" width="7" height="60" rx="3.5" fill="#aeb6be"/>
      <rect x="14" y="16" width="26" height="20" rx="2" fill="#fff" transform="rotate(-6 27 26)"/><circle cx="27" cy="18" r="3" fill="#e8413a"/>
      <rect x="18" y="104" width="16" height="16" rx="3" fill="#ffd54f"/><rect x="40" y="120" width="14" height="14" rx="7" fill="#5aa9f0"/>
      ${HL(18, 60, 6, 24, .5)}` },
balcony: { vb: [112, 300], svg: () => `
      <rect x="0" y="0" width="112" height="300" rx="3" fill="#fff"/><rect x="8" y="8" width="96" height="292" fill="#a9dcf7"/>
      <circle cx="80" cy="44" r="14" fill="#ffd54f" opacity=".9"/>
      <path d="M8,150 Q40,128 70,146 Q90,134 104,144 L104,170 L8,170Z" fill="#9cd08a"/>
      <rect x="8" y="196" width="96" height="6" fill="#5b6470"/>${[16, 32, 48, 64, 80, 96].map(x => `<rect x="${x}" y="200" width="3" height="58" fill="#5b6470"/>`).join("")}
      <rect x="8" y="256" width="96" height="44" fill="#d9c9ab"/>
      <rect x="20" y="222" width="22" height="34" rx="3" fill="#c96f39"/><path d="M31,222 Q16,196 24,186 M31,222 Q34,190 44,184 M31,222 Q48,206 52,196" stroke="#3f8f4c" stroke-width="4" fill="none" stroke-linecap="round"/>
      <rect x="54" y="8" width="4" height="292" fill="#fff"/><rect x="40" y="140" width="5" height="26" rx="2.5" fill="#aeb6be"/>
      ${HL(30, 70, 8, 40, .45)}${HL(84, 110, 6, 30, .35)}` },
key: { vb: [60, 40], svg: () => `<circle cx="14" cy="20" r="12" fill="#f2b632"/><circle cx="14" cy="20" r="5" fill="#fff"/>
      <rect x="24" y="16" width="32" height="8" rx="3" fill="#f2b632"/><rect x="44" y="24" width="6" height="9" fill="#f2b632"/><rect x="34" y="24" width="5" height="7" fill="#f2b632"/>${HL(10, 13, 4, 2, .6)}` },
wardrobe: { vb: [120, 240], svg: () => `${SHD(60, 238, 58, 4)}<rect x="0" y="0" width="120" height="236" rx="4" fill="#c99a63"/>
      <rect x="6" y="8" width="52" height="220" rx="2" fill="#d6ab76"/><rect x="62" y="8" width="52" height="220" rx="2" fill="#d6ab76"/>
      <rect x="48" y="100" width="5" height="26" rx="2.5" fill="#7a5230"/><rect x="67" y="100" width="5" height="26" rx="2.5" fill="#7a5230"/>
      <rect x="-4" y="-4" width="128" height="8" rx="3" fill="#a87442"/>` },
lamp: { vb: [70, 120], svg: () => `${SHD(35, 118, 32, 3)}<rect x="0" y="62" width="70" height="56" rx="4" fill="#a87442"/><rect x="6" y="74" width="58" height="16" rx="2" fill="#c99a63"/><circle cx="35" cy="82" r="2.5" fill="#6b4426"/>
      <rect x="32" y="22" width="6" height="40" fill="#5b6470"/><path d="M14,26 L56,26 L46,0 L24,0Z" fill="#ffe08a"/><path d="M24,0 L46,0 L48,6 L22,6Z" fill="#fff" opacity=".4"/>` },
sofa: { vb: [150, 90], svg: () => `${SHD(75, 88, 72, 4)}<rect x="10" y="10" width="130" height="44" rx="12" fill="#7fae5a"/>
      <rect x="0" y="40" width="150" height="40" rx="10" fill="#6c9a4a"/><rect x="0" y="30" width="24" height="50" rx="10" fill="#7fae5a"/><rect x="126" y="30" width="24" height="50" rx="10" fill="#7fae5a"/>
      <rect x="28" y="34" width="44" height="18" rx="7" fill="#8fbe6a"/><rect x="78" y="34" width="44" height="18" rx="7" fill="#8fbe6a"/>
      <rect x="12" y="78" width="8" height="10" fill="#5b3a22"/><rect x="130" y="78" width="8" height="10" fill="#5b3a22"/><rect x="52" y="24" width="24" height="20" rx="5" fill="#ffd54f" transform="rotate(-10 64 34)"/>` },
tv: { vb: [110, 110], svg: () => `<rect x="0" y="0" width="110" height="66" rx="5" fill="#2b2f3a"/><rect x="5" y="5" width="100" height="56" rx="2" fill="#4a6c8c"/>
      <path d="M5,48 Q35,30 60,44 Q80,34 105,42 L105,61 L5,61Z" fill="#5f8fb4"/>${HL(28, 20, 16, 5, .25)}
      <rect x="0" y="80" width="110" height="30" rx="3" fill="#a87442"/><rect x="50" y="66" width="10" height="14" fill="#2b2f3a"/>` },
stove: { vb: [86, 100], svg: () => `<rect x="0" y="0" width="86" height="100" rx="4" fill="#e3e8ee"/><rect x="0" y="0" width="86" height="16" rx="4" fill="#3b4352"/>
      ${[14, 32, 54, 72].map(x => `<circle cx="${x}" cy="8" r="4" fill="#c8d0d8"/>`).join("")}<rect x="8" y="28" width="70" height="56" rx="4" fill="#3b4352"/><rect x="14" y="34" width="58" height="10" rx="2" fill="#5b6470"/>
      <rect x="20" y="-18" width="40" height="18" rx="4" fill="#5b6470"/><rect x="16" y="-20" width="48" height="5" rx="2" fill="#7b8592"/>` },
sink: { vb: [90, 60], svg: () => `<rect x="0" y="18" width="90" height="42" rx="3" fill="#cfd8e0"/><rect x="10" y="22" width="70" height="20" rx="8" fill="#aeb9c4"/>
      <path d="M45,20 L45,2 Q45,-6 54,-6 L60,-6" stroke="#8d969f" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="34" y="12" width="22" height="6" rx="3" fill="#8d969f"/>` },
kchair: { vb: [60, 100], svg: () => `${SHD(30, 98, 26, 3)}<rect x="8" y="0" width="44" height="52" rx="6" fill="#c99a63"/><rect x="14" y="6" width="32" height="40" rx="4" fill="#d6ab76"/>
      <rect x="0" y="50" width="60" height="12" rx="3" fill="#b98a58"/><rect x="4" y="62" width="7" height="36" fill="#8a5a36"/><rect x="49" y="62" width="7" height="36" fill="#8a5a36"/>` },
plant: { vb: [60, 110], svg: () => `${SHD(30, 108, 24, 3)}<path d="M14,70 L46,70 L42,106 L18,106Z" fill="#c96f39"/><rect x="12" y="66" width="36" height="8" rx="2" fill="#dc8550"/>
      <path d="M30,68 Q6,40 12,18 Q24,40 30,68 Q34,30 48,8 Q46,44 30,68 Q52,52 58,34 Q54,60 30,68" fill="#4f9d5d"/>` },
};
const GIFTS = {
"gift-key": () => `<svg viewBox="0 0 120 120" width="100%" height="100%">
      <ellipse cx="60" cy="110" rx="40" ry="6" fill="#000" opacity=".1"/>
      <path d="M78,20 L104,20 L104,52 L78,52Z" fill="#fff" stroke="#e1d6c4" stroke-width="2" transform="rotate(12 91 36)"/>
      <text x="91" y="41" text-anchor="middle" font-size="11" font-weight="700" fill="#3a8ad6" font-family="Arial" transform="rotate(12 91 36)">דירה</text>
      <path d="M70,40 Q78,34 84,30" stroke="#c9a06a" stroke-width="2" fill="none"/>
      <circle cx="40" cy="60" r="26" fill="#f2b632"/><circle cx="40" cy="60" r="11" fill="#fff"/><circle cx="40" cy="60" r="26" fill="none" stroke="#d99a1e" stroke-width="3"/>
      <rect x="62" y="52" width="48" height="16" rx="5" fill="#f2b632"/><rect x="94" y="66" width="10" height="16" rx="2" fill="#f2b632"/><rect x="78" y="66" width="8" height="12" rx="2" fill="#f2b632"/>
      ${HL(30, 46, 9, 4, .6)}</svg>`,
};
window.placeGift = (img) => (GIFTS[img] ? GIFTS[img]() : "");
let holeN = 0;
window.cutDoorHole = function (intro) {
try {
const svg = intro.querySelector("svg"), l = svg && svg.querySelector(".mk-door-l"), r = svg && svg.querySelector(".mk-door-r");
if (!l || !r) return;
const a = l.getBBox(), b = r.getBBox();
const x = Math.min(a.x, b.x), y = Math.min(a.y, b.y), w = Math.max(a.x + a.width, b.x + b.width) - x, h = Math.max(a.y + a.height, b.y + b.height) - y;
const NS = "http://www.w3.org/2000/svg", id = "plHole" + (++holeN);
const defs = document.createElementNS(NS, "defs");
defs.innerHTML = `<mask id="${id}" maskUnits="userSpaceOnUse" x="-500" y="-500" width="1400" height="1500"><rect x="-500" y="-500" width="1400" height="1500" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" fill="#000"/></mask>`;
const g = document.createElementNS(NS, "g");
g.setAttribute("mask", `url(#${id})`);
[...svg.childNodes].forEach(n => { if (n !== l && n !== r) g.appendChild(n); });
svg.appendChild(defs); svg.appendChild(g); svg.appendChild(l); svg.appendChild(r);
l.style.setProperty("--dxl", -(a.width - 2) + "px"); r.style.setProperty("--dxr", (b.width - 2) + "px");
} catch (e) {}
};
const PLACES = {
apartment: {
viewNames: ["Спальня", "Гостиная", "Кухня"],
sky: "#e9e4dc",
basket: "🔎",
hostName: "Хозяин квартиры",
host: { view: 1, x: 470, y: 148, cfg: { head: "round", skin: 1, eyes: "round", mouth: "smile", hair: "short", hairColor: 5, top: "shirt", topColor: 2,
bottom: "jeans", bottomColor: 4, gender: "m", body: "base", beard: "short", payot: "none", headwear: "none" } },
goodsAt: [414, 52],
bg: () => `
        <!-- стены трёх комнат -->
        <rect x="0" y="0" width="360" height="392" fill="#dfe9f4"/><rect x="360" y="0" width="360" height="392" fill="#f4e7d4"/><rect x="720" y="0" width="360" height="392" fill="#e4efdf"/>
        <rect x="0" y="0" width="${W}" height="18" fill="#fff" opacity=".55"/><rect x="0" y="380" width="${W}" height="12" fill="#fff" opacity=".6"/>
        <!-- обои: спальня — точки, гостиная — полоски, кухня — плитка -->
        ${Array.from({ length: 60 }, (_, i) => `<circle cx="${18 + (i % 10) * 36}" cy="${40 + Math.floor(i / 10) * 56}" r="2.2" fill="#c3d4e6"/>`).join("")}
        ${Array.from({ length: 12 }, (_, i) => `<rect x="${372 + i * 30}" y="18" width="10" height="362" fill="#ead9c0" opacity=".7"/>`).join("")}
        ${Array.from({ length: 9 }, (_, c) => Array.from({ length: 3 }, (_, r) => `<rect x="${724 + c * 40}" y="${150 + r * 30}" width="38" height="28" fill="#fff" opacity=".55"/>`).join("")).join("")}
        ${planks(392, 440, "#c99a63", "#a87442")}
        ${doorway(360)}${doorway(720)}
        <!-- спальня: картина и тумбочка -->
        <rect x="150" y="70" width="0" height="0"/>
        <!-- гостиная: картина с Иерусалимом -->
        <rect x="380" y="64" width="84" height="60" rx="3" fill="#a87442"/><rect x="386" y="70" width="72" height="48" fill="#ffe7b0"/>
        <path d="M386,108 L404,92 L416,100 L430,84 L446,98 L458,92 L458,118 L386,118Z" fill="#d9a35a"/><circle cx="430" cy="82" r="7" fill="#f2b632"/>
        <!-- лампа под потолком в гостиной -->
        <path d="M540,0 L540,40" stroke="#5b6470" stroke-width="2"/><path d="M516,40 L564,40 L556,58 L524,58Z" fill="#ffd54f"/>
        <!-- кухня: шкафчики сверху -->
        <rect x="730" y="40" width="210" height="74" rx="3" fill="#7fae5a"/>${[0, 1, 2].map(i => `<rect x="${736 + i * 68}" y="46" width="62" height="62" rx="2" fill="#8fbe6a"/><rect x="${762 + i * 68}" y="96" width="10" height="4" rx="2" fill="#5b6470"/>`).join("")}
        <rect x="730" y="246" width="210" height="10" fill="#e9e1d2"/><rect x="730" y="256" width="210" height="124" fill="#7fae5a"/>
        ${[0, 1, 2].map(i => `<rect x="${736 + i * 68}" y="262" width="62" height="112" rx="2" fill="#8fbe6a"/><rect x="${762 + i * 68}" y="270" width="10" height="4" rx="2" fill="#5b6470"/>`).join("")}`,
spots: [
{ kind: "wardrobe", view: 0, x: 14, y: 152, w: 112, h: 236 },
{ kind: "window", view: 0, x: 196, y: 64, w: 120, h: 120 },
{ kind: "lamp", view: 0, x: 128, y: 300, w: 46, h: 82 },
{ kind: "bed", view: 0, x: 178, y: 272, w: 180, h: 118 },
{ kind: "tv", view: 1, x: 378, y: 240, w: 90, h: 90 },
{ kind: "sofa", view: 1, x: 382, y: 312, w: 130, h: 78 },
{ kind: "balcony", view: 1, x: 604, y: 84, w: 104, h: 300 },
{ kind: "plant", view: 1, x: 556, y: 300, w: 48, h: 88 },
{ kind: "stove", view: 2, x: 806, y: 182, w: 64, h: 74 },
{ kind: "sink", view: 2, x: 742, y: 196, w: 60, h: 40 },
{ kind: "table", view: 2, x: 772, y: 316, w: 140, h: 75 },
{ kind: "kchair", view: 2, x: 742, y: 314, w: 44, h: 74 },
{ kind: "fridge", view: 2, x: 966, y: 160, w: 92, h: 230 },
],
facade: () => `<svg viewBox="0 0 360 440" width="360" height="440">
        <rect width="360" height="440" fill="#e9e4dc"/>${Array.from({ length: 11 }, (_, i) => `<path d="M0,${i * 40} L360,${i * 40}" stroke="#ddd5c8" stroke-width="2"/>`).join("")}
        <rect y="392" width="360" height="48" fill="#b9b1a3"/>
        <rect x="104" y="96" width="152" height="296" rx="4" fill="#6b4426"/>
        <rect class="mk-door-l" x="110" y="102" width="70" height="290" fill="#8a5a36" stroke="#5b3a22" stroke-width="2"/>
        <rect class="mk-door-r" x="180" y="102" width="70" height="290" fill="#8a5a36" stroke="#5b3a22" stroke-width="2"/>
        <rect x="150" y="60" width="60" height="26" rx="4" fill="#fff"/><text x="180" y="79" text-anchor="middle" font-size="17" font-weight="700" fill="#3a8ad6" font-family="Arial">5</text>
        <rect x="272" y="220" width="22" height="34" rx="4" fill="#3b4352"/><circle cx="283" cy="236" r="5" fill="#ffd54f"/>
        <rect x="140" y="392" width="80" height="10" rx="3" fill="#a3402f"/><text x="180" y="400" text-anchor="middle" font-size="7" fill="#fff" font-family="Arial">ברוכים הבאים</text>
        <rect x="20" y="300" width="40" height="92" rx="3" fill="#c96f39"/><path d="M40,300 Q16,250 24,230 M40,300 Q44,240 58,222" stroke="#3f8f4c" stroke-width="6" fill="none" stroke-linecap="round"/>
      </svg>`,
},
};
window.PLACES = PLACES;
window.PLACE_KIT = { ART, GIFTS, PLACES, HL, SHD, planks, doorway, W, ink };
function icon(kind, size) {
const a = ART[kind];
if (!a) return `<span style="font-size:${size * .7}px">⭐</span>`;
const [w, h] = a.vb;
return `<svg viewBox="${-w * .08} ${-h * .12} ${w * 1.16} ${h * 1.2}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid meet" overflow="visible">${a.svg()}</svg>`;
}
window.placeItemIcon = icon;
function spotHTML(s, i) {
const a = ART[s.kind];
if (!a) return "";
const [w, h] = a.vb;
return `<g class="mk-spot pl-spot" data-i="${i}" data-kind="${s.kind}" transform="translate(${s.x},${s.y})">
      <rect class="mk-hit" x="-4" y="-6" width="${s.w + 8}" height="${s.h + 10}" fill="transparent"/>
      <g class="mk-units"><svg width="${s.w}" height="${s.h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" overflow="visible">${a.svg()}</svg></g></g>`;
}
function createPlace(view, opts) {
opts = opts || {};
const P = PLACES[opts.place];
let dead = false, cur = P.host.view;
const root = document.createElement("div");
root.className = "hs-stage mk-stage pl-stage pl-" + opts.place;
root.style.setProperty("--pl-sky", P.sky || "#bfe0f5");
root.innerHTML = `<div class="mk-world"></div><div class="mk-basket" hidden><span>${P.basket || "🧺"}</span><b>0</b></div>`;
view.appendChild(root);
const world = root.querySelector(".mk-world");
const GD = P.walk && P.walk.goto && P.walk.goto.door;
const gdoorHTML = GD ? `<g class="pl-gdoor"><rect x="${GD[0] - 6}" y="${GD[1] - 6}" width="${GD[2] + 12}" height="${GD[3] + 8}" rx="6" fill="#2b2f3a"/>
      <rect class="pl-gd-l" x="${GD[0]}" y="${GD[1]}" width="${GD[2] / 2}" height="${GD[3]}" rx="3" fill="#a9d0ea" stroke="#5b6470" stroke-width="3"/>
      <rect class="pl-gd-r" x="${GD[0] + GD[2] / 2}" y="${GD[1]}" width="${GD[2] / 2}" height="${GD[3]}" rx="3" fill="#a9d0ea" stroke="#5b6470" stroke-width="3"/>
      <rect class="pl-gd-hit" x="${GD[0] - 10}" y="${GD[1] - 10}" width="${GD[2] + 20}" height="${GD[3] + 20}" fill="transparent"/></g>` : "";
world.innerHTML = `<svg class="mk-world-svg" viewBox="0 0 ${W} 440" width="${W}" height="440">${P.bg()}${gdoorHTML}${P.spots.map(spotHTML).join("")}</svg>`;
const host = document.createElement("div");
host.className = "mk-seller pl-host";
host.style.left = P.host.x + "px"; host.style.top = P.host.y + "px";
let sv = "";
const hcfg = (P.host.byGender && P.host.byGender[opts.gender === "f" ? "f" : "m"]) || P.host.cfg;
try { if (window.HirbisAvatar) sv = HirbisAvatar.svg(HirbisAvatar.sanitize(Object.assign(HirbisAvatar.defaults(hcfg.gender), hcfg)), { pose: "stand" }); } catch (e) {}
host.innerHTML = sv;
world.appendChild(host);
if (P.front) world.insertAdjacentHTML("beforeend", `<svg class="mk-over" viewBox="0 0 ${W} 440" width="${W}" height="440">${P.front()}</svg>`);
const goods = document.createElement("div"); goods.className = "mk-goods"; world.appendChild(goods);
goods.style.transformOrigin = `${P.host.x + 60}px ${P.host.y + 120}px`;
const basket = root.querySelector(".mk-basket");
const meA = document.createElement("div"); meA.className = "mk-anchor me"; root.appendChild(meA);
const frA = document.createElement("div"); frA.className = "mk-anchor fr"; root.appendChild(frA);
const who = { seller: host, me: meA, friend: frA };
let ride = null, npcEl = null;
let walk = null, fam = null;
const intro = document.createElement("div");
let introMs = 400;
if (P.facade) {
intro.className = "mk-intro"; intro.innerHTML = P.facade();
root.appendChild(intro);
introMs = 1600;
if (window.cutDoorHole) window.cutDoorHole(intro);
setTimeout(() => intro.classList.add("open"), 150);
setTimeout(() => intro.classList.add("walk"), 550);
setTimeout(() => { intro.remove(); host.classList.add("wave"); setTimeout(() => host.classList.remove("wave"), 1800); }, introMs);
}
if (P.host.hidden) host.style.display = "none";
let bubble = null, anchor = null, top = false, sc = 1;
function fit() {
const w = view.clientWidth, h = view.clientHeight;
sc = Math.max(w / VW, Math.min(h / VH, w / VW * 1.3));
const focus = walk ? walk.x : FOCUS[cur];
const x = Math.min(0, Math.max(w - W * sc, -focus * sc + w / 2));
const y = h >= VH * sc ? h - VH * sc : (h - VH * sc) / 2;
world.style.transition = walk ? "none" : "";
world.style.transform = `translate(${x}px, ${y}px) scale(${sc})`;
const isc = Math.max(w / VW, Math.min(h / VH, w / VW * 1.3));
intro.style.transform = `translate(${(w - VW * isc) / 2}px, ${h - VH * isc}px) scale(${isc})`;
if (ride) ride.style.transform = `translate(${(w - VW * isc) / 2}px, ${(h - VH * isc) / 2}px) scale(${isc})`;
if (fam) { const fs = Math.min(w / VW, h / VH); fam.style.transform = `translate(${(w - VW * fs) / 2}px, ${Math.max(0, (h - VH * fs) / 2 + 30)}px) scale(${fs})`; }
placeBubble();
}
function look(i) {
i = Math.max(0, Math.min(NV - 1, i));
if (i === cur) return cur;
cur = i;
root.classList.remove("mk-step"); void root.offsetWidth; root.classList.add("mk-step");
fit();
return cur;
}
fit();
window.addEventListener("resize", fit);
let ro = null;
if (window.ResizeObserver) { ro = new ResizeObserver(fit); ro.observe(view); }
const api = { onPick: null };
world.addEventListener("click", (e) => {
if (walk && walk.goto) {
if (dead || !e.target.closest(".pl-gdoor")) return;
e.stopPropagation();
if (inGoto()) goGo(); else if (window.showToast) showToast("Подойди к двери — джойстиком внизу 🕹️");
return;
}
const g = e.target.closest(".mk-spot");
if (!g || dead) return;
e.stopPropagation();
if (walk) {
if (g.classList.contains("pl-taken")) return;
if (!isNear(g)) { if (window.showToast) showToast("Подойди ближе — джойстиком внизу 🕹️"); return; }
if (walk.carry) { if (window.showToast) showToast("Сначала отнеси на стол то, что в руках 🙂"); return; }
}
if (api.onPick) api.onPick(g.dataset.kind, g);
});
let sx = null;
root.addEventListener("pointerdown", e => { sx = e.clientX; });
root.addEventListener("pointerup", e => {
if (sx === null) return;
const dx = e.clientX - sx; sx = null;
if (Math.abs(dx) > 60 && api.onSwipe && !walk) api.onSwipe(dx < 0 ? 1 : -1);
});
function shake(g) { g.classList.remove("mk-no"); void g.getBBox(); g.classList.add("mk-no"); }
let found = 0;
function pick(g) {
if (ride && g.closest(".pl-ride")) { ridePick(g); return; }
if (walk) { walkPick(g); return; }
const s = P.spots[+g.dataset.i];
g.insertAdjacentHTML("beforeend", `<g class="pl-check" transform="translate(${s.w - 6},${-2})"><circle r="15" fill="#3cae5c" stroke="#fff" stroke-width="3"/><path d="M-7,0 L-2,5 L8,-6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`);
g.classList.add("pl-got");
flyToBasket(g, g.dataset.kind);
}
function flyToBasket(g, kind) {
const r = g.getBoundingClientRect(), vr = root.getBoundingClientRect();
const size = Math.min(70, Math.max(40, r.width * .5));
const fly = document.createElement("div");
fly.className = "mk-fly";
fly.innerHTML = icon(kind, size);
fly.style.left = (r.left - vr.left + r.width / 2 - size / 2) + "px"; fly.style.top = (r.top - vr.top + r.height / 2 - size / 2) + "px";
root.appendChild(fly);
basket.hidden = false;
const br = basket.getBoundingClientRect(), fr = fly.getBoundingClientRect();
fly.animate([
{ transform: "translate(0,0) scale(1)", opacity: 1 },
{ transform: `translate(${(br.left - fr.left) * .5}px, ${(br.top - fr.top) * .5 - 60}px) scale(1.1)`, opacity: 1, offset: .5 },
{ transform: `translate(${br.left - fr.left}px, ${br.top - fr.top}px) scale(.35)`, opacity: .2 }
], { duration: 800, easing: "ease-in-out" }).onfinish = () => {
fly.remove(); found++;
basket.querySelector("b").textContent = found;
basket.classList.remove("bump"); void basket.offsetWidth; basket.classList.add("bump");
};
}
let board = null;
function food(kind) {
const [gx, gy] = P.goodsAt;
if (!board) {
board = document.createElement("div");
board.className = "pl-board";
board.style.left = gx + "px"; board.style.top = gy + "px";
board.innerHTML = `<b>${P.boardTitle || "Найдено"}</b><div class="pl-board-row"></div>`;
goods.appendChild(board);
}
const el = document.createElement("div");
el.className = "mk-good pl-good";
el.innerHTML = icon(kind, 34);
board.querySelector(".pl-board-row").appendChild(el);
el.animate([{ transform: "translate(0, 120px) scale(.4)", opacity: 0 }, { transform: "translate(0, -14px) scale(1.15)", opacity: 1, offset: .6 }, { transform: "none" }],
{ duration: 700, easing: "ease-out", fill: "both" });
host.classList.remove("mk-scan"); void host.offsetWidth; host.classList.add("mk-scan");
}
function wrap(img, cb) {
stopRide(true); stopWalk();
if (fam) { fam.remove(); fam = null; fit(); }
if (cur !== P.host.view) look(P.host.view);
if (board) board.classList.add("pl-board-out");
setTimeout(() => {
const b = document.createElement("div");
b.className = "pl-gift";
b.style.left = (P.host.x + 10) + "px"; b.style.top = (P.host.y + 96) + "px";
b.innerHTML = GIFTS[img] ? GIFTS[img]() : `<img src="assets/${img}.png" alt="" style="width:100%;height:100%;object-fit:contain">`;
goods.appendChild(b);
}, 900);
setTimeout(() => goods.classList.add("give"), 2200);
setTimeout(() => { if (cb) cb(); }, 3600);
}
function placeBubble() {
if (!bubble || !anchor) return;
const vr = view.getBoundingClientRect(), ar = anchor.getBoundingClientRect();
const cx = ar.left - vr.left + ar.width / 2, bw = bubble.offsetWidth, vw = view.clientWidth;
const left = Math.min(Math.max(cx - bw / 2, 8), vw - 8 - bw);
bubble.style.left = left + "px";
bubble.style.setProperty("--tx", Math.min(Math.max(cx - left, 18), bw - 18) + "px");
if (top) { bubble.style.top = "46px"; bubble.style.bottom = "auto"; }
else if (fam && anchor.classList && anchor.classList.contains("pl-fam-m")) bubble.style.bottom = "14px";
else bubble.style.bottom = Math.max(view.clientHeight - (ar.top - vr.top) + 10, 0) + "px";
}
function hide() {
if (!bubble) return;
const b = bubble; bubble = null; anchor = null;
b.classList.remove("show"); host.classList.remove("talk"); root.querySelectorAll(".pl-fam-m.talk").forEach(x => x.classList.remove("talk"));
setTimeout(() => b.remove(), 300);
}
function say(speaker, html) {
hide();
if (dead) return null;
const b = document.createElement("div");
b.className = "hs-st-bubble " + speaker;
b.innerHTML = html;
root.appendChild(b);
bubble = b; anchor = who[speaker] || who.friend; top = speaker === "seller" || (speaker === "npc" && !!ride);
if (speaker === "seller" && !walk && !fam) { if (cur !== P.host.view) look(P.host.view); host.classList.add("talk"); }
if (walk) top = true;
if (who[speaker] && who[speaker].classList && who[speaker].classList.contains("pl-fam-m")) { who[speaker].classList.add("talk"); top = false; b.classList.add("fam"); }
placeBubble();
requestAnimationFrame(() => b.classList.add("show"));
return b;
}
function startWalk(o) {
if (!P.walk || walk) return;
o = o || {};
const me = document.createElement("div");
me.className = "pl-me";
let sv = "";
try {
const prof = opts.profile || {};
const g = prof.gender === "f" ? "f" : "m";
sv = HirbisAvatar.svg(HirbisAvatar.sanitize(Object.assign(HirbisAvatar.defaults(g), prof.avatar || {}, { gender: g })), { pose: "stand" });
} catch (e) {}
me.innerHTML = `<div class="pl-me-body">${sv}</div><div class="pl-carry"></div><div class="pl-here">Ты</div>`;
world.appendChild(me);
const pad = document.createElement("div");
pad.className = "pl-joy";
pad.innerHTML = `<div class="pl-joy-knob"></div><span class="pl-joy-l">◀</span><span class="pl-joy-r">▶</span>`;
root.appendChild(pad);
const act = document.createElement("button");
act.className = "pl-act"; act.hidden = true;
root.appendChild(act);
walk = { x: P.walk.start, vx: 0, me, pad, act, carry: null, placed: [], last: 0, raf: 0, onPlaced: null,
goto: P.walk.goto || null, onGo: o.onGo || null };
me.style.left = (walk.x - 60) + "px";
const knob = pad.querySelector(".pl-joy-knob");
let sx = null;
const move = (e) => { if (sx === null) return; const dx = Math.max(-46, Math.min(46, e.clientX - sx)); knob.style.transform = `translateX(${dx}px)`; walk.vx = dx / 46 * 230; };
const end = () => { sx = null; knob.style.transform = ""; walk.vx = 0; };
pad.addEventListener("pointerdown", (e) => { e.stopPropagation(); sx = e.clientX - (e.offsetX - pad.clientWidth / 2) * 0; sx = pad.getBoundingClientRect().left + pad.clientWidth / 2; pad.setPointerCapture(e.pointerId); move(e); });
pad.addEventListener("pointermove", move);
pad.addEventListener("pointerup", end); pad.addEventListener("pointercancel", end);
walk.key = (e) => { if (e.key === "ArrowLeft") walk.vx = e.type === "keydown" ? -230 : 0; if (e.key === "ArrowRight") walk.vx = e.type === "keydown" ? 230 : 0; };
window.addEventListener("keydown", walk.key); window.addEventListener("keyup", walk.key);
act.onclick = (e) => { e.stopPropagation(); if (walk.goto) { if (inGoto()) goGo(); return; } const g = nearSpot(); if (g && api.onPick) api.onPick(g.dataset.kind, g); };
const step = (t) => {
if (!walk || dead) return;
const dt = walk.last ? Math.min(.05, (t - walk.last) / 1000) : 0; walk.last = t;
if (walk.vx) {
walk.x = Math.max(40, Math.min(W - 40, walk.x + walk.vx * dt));
me.style.left = (walk.x - 60) + "px";
me.classList.toggle("left", walk.vx < 0);
me.classList.add("walking");
fit();
} else me.classList.remove("walking");
updateNear();
walk.raf = requestAnimationFrame(step);
};
walk.raf = requestAnimationFrame(step);
fit();
}
function spotCenter(g) { const s = P.spots[+g.dataset.i]; return s.x + s.w / 2; }
function isNear(g) { const s = P.spots[+g.dataset.i]; return Math.abs(walk.x - spotCenter(g)) < s.w / 2 + 46; }
function nearSpot() {
let best = null, bd = 1e9;
world.querySelectorAll(".mk-spot:not(.pl-taken)").forEach(g => { if (isNear(g)) { const d = Math.abs(walk.x - spotCenter(g)); if (d < bd) { bd = d; best = g; } } });
return best;
}
function inGoto() { return walk && walk.goto && walk.x > walk.goto.x1 && walk.x < walk.goto.x2; }
function goGo() {
if (!walk || walk.going) return;
walk.going = true;
const gd = world.querySelector(".pl-gdoor"); if (gd) gd.classList.add("open");
if (window.playSound) try { playSound("pop"); } catch (e) {}
const me = walk.me, cb = walk.onGo, G = walk.goto;
walk.vx = 0; walk.pad.remove(); walk.act.remove();
walk.x = G.door[0] + G.door[2] / 2; me.classList.remove("left"); me.classList.add("walking");
me.style.transition = "left .5s ease"; me.style.left = (walk.x - 60) + "px";
setTimeout(() => { if (!dead) me.classList.add("pl-enter"); }, 550);
setTimeout(() => { if (dead) return; stopWalk(); if (cb) cb(); }, 1500);
}
function updateNear() {
if (walk.goto) {
if (walk.going) return;
const ok = inGoto();
const gd = world.querySelector(".pl-gdoor"); if (gd) gd.classList.toggle("pl-near", ok);
walk.act.hidden = !ok; walk.act.textContent = walk.goto.label || "🚪 Войти";
return;
}
const n = nearSpot();
world.querySelectorAll(".mk-spot.pl-near").forEach(g => { if (g !== n) g.classList.remove("pl-near"); });
if (n) n.classList.add("pl-near");
const T = P.walk.table;
const atTable = walk.x > T.x1 && walk.x < T.x2;
if (walk.carry && atTable) placeCarry();
if (walk.carry) { walk.act.hidden = true; }
else if (n) { walk.act.hidden = false; walk.act.textContent = "✋ Взять"; }
else walk.act.hidden = true;
}
function walkPick(g) {
const k = g.dataset.kind;
g.classList.add("pl-taken");
walk.carry = k;
walk.me.querySelector(".pl-carry").innerHTML = icon(k, 58);
walk.me.classList.add("carrying");
}
function placeCarry() {
const k = walk.carry, sl = P.walk.table.slots[k];
walk.carry = null;
walk.me.querySelector(".pl-carry").innerHTML = "";
walk.me.classList.remove("carrying");
if (sl) {
const a = ART[k];
world.querySelector(".mk-world-svg").insertAdjacentHTML("beforeend", `<g class="pl-placed"><svg x="${sl[0]}" y="${sl[1]}" width="${sl[2]}" height="${sl[3]}" viewBox="0 0 ${a.vb[0]} ${a.vb[1]}" overflow="visible">${a.svg()}</svg></g>`);
}
walk.placed.push(k);
if (window.playSound) try { playSound("pop"); } catch (e) {}
if (walk.onPlaced) walk.onPlaced(k, walk.placed.length);
}
function stopWalk() {
if (!walk) return;
cancelAnimationFrame(walk.raf);
window.removeEventListener("keydown", walk.key); window.removeEventListener("keyup", walk.key);
walk.pad.remove(); walk.act.remove();
walk.me.classList.remove("walking");
walk = null;
}
function showFamily(members, onTap, sceneKey) {
stopWalk();
const S = sceneKey ? P[sceneKey] : P.family;
members = members || (S && S.members) || [];
fam = document.createElement("div");
fam.className = "pl-fam" + (sceneKey ? " pl-scene-" + sceneKey : "");
const T = P.walk ? P.walk.table : null;
const onTable = T ? Object.keys(T.slots) : [];
const slotsX = [6, 76, 146, 216, 286];
fam.innerHTML = `<svg class="pl-fam-bg" viewBox="0 0 360 440" width="360" height="440">${S ? S.bg() : ""}</svg>`;
members.forEach((m, i) => {
const el = document.createElement("div");
el.className = "pl-fam-m"; el.dataset.id = m.id;
el.style.left = (m.x != null ? m.x : (slotsX[i] || 0)) + "px"; el.style.top = (m.y != null ? m.y : sceneKey ? (m.kid ? 150 : 128) : (m.kid ? 204 : 186)) + "px";
if (m.w) { el.style.width = m.w + "px"; el.style.height = (m.h || m.w * 2) + "px"; }
let sv = "";
const mc = m.cfg || (P.familyLooks && P.familyLooks[m.id]) || {};
try { sv = HirbisAvatar.svg(HirbisAvatar.sanitize(Object.assign(HirbisAvatar.defaults(mc.gender || "m"), mc)), { pose: m.pose || "stand" }); } catch (e) {}
el.innerHTML = `${sv}<span class="pl-fam-name">${m.name}</span>`;
el.onclick = (e) => { e.stopPropagation(); if (onTap) onTap(m.id, el); };
fam.appendChild(el);
who[m.id] = el;
if (m.host) who.seller = el;
});
fam.insertAdjacentHTML("beforeend", `<svg class="pl-fam-front" viewBox="0 0 360 440" width="360" height="440">${S ? S.front(onTable) : ""}</svg>`);
root.insertBefore(fam, basket);
fit();
}
function famShake(el) { el.classList.remove("pl-no"); void el.offsetWidth; el.classList.add("pl-no"); }
function famHappy(el) { el.classList.remove("pl-yes"); void el.offsetWidth; el.classList.add("pl-yes"); }
function startRide() {
if (!P.ride || ride) return;
if (fam) { fam.remove(); fam = null; }
ride = document.createElement("div");
ride.className = "pl-ride";
const strip = P.ride.pano();
ride.innerHTML = `<div class="pl-pano-win"><div class="pl-pano">
          <svg viewBox="0 0 900 260" width="900" height="260">${strip}</svg><svg viewBox="0 0 900 260" width="900" height="260">${strip}</svg>
        </div></div>
        <svg class="pl-interior" viewBox="0 0 360 440" width="360" height="440">${P.ride.interior()}</svg>`;
if (P.ride.npc) {
npcEl = document.createElement("div");
npcEl.className = "pl-npc";
npcEl.style.left = P.ride.npc.x + "px"; npcEl.style.top = P.ride.npc.y + "px";
try { npcEl.innerHTML = HirbisAvatar.svg(HirbisAvatar.sanitize(Object.assign(HirbisAvatar.defaults(P.ride.npc.cfg.gender), P.ride.npc.cfg)), { pose: "stand" }); } catch (e) {}
ride.appendChild(npcEl);
ride.insertAdjacentHTML("beforeend", `<svg class="pl-interior pl-front" viewBox="0 0 360 440" width="360" height="440">${P.ride.front ? P.ride.front() : ""}</svg>`);
who.npc = npcEl;
}
root.insertBefore(ride, basket);
ride.querySelectorAll(".pl-pano [data-kind]").forEach(g => g.classList.add("pl-ride-spot"));
ride.addEventListener("click", (e) => {
const g = e.target.closest(".pl-ride-spot");
if (!g || dead) return;
e.stopPropagation();
if (api.onPick) api.onPick(g.dataset.kind, g);
});
fit();
}
function stopRide(remove) {
if (!ride) return;
ride.querySelector(".pl-pano").classList.add("pl-stop");
if (remove) { ride.remove(); ride = null; who.npc = null; fit(); }
}
function ridePick(g) {
const k = g.dataset.kind;
ride.querySelectorAll(`.pl-pano [data-kind="${k}"]`).forEach(x => {
x.classList.add("pl-got");
const bb = x.getBBox();
x.insertAdjacentHTML("beforeend", `<g class="pl-check" transform="translate(${bb.x + bb.width - 8},${bb.y + 6})"><circle r="14" fill="#3cae5c" stroke="#fff" stroke-width="3"/><path d="M-7,0 L-2,5 L8,-6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`);
});
flyToBasket(g, k);
}
function destroy() {
dead = true; stopWalk();
window.removeEventListener("resize", fit);
if (ro) ro.disconnect();
root.remove();
}
return Object.assign(api, { say, hide, destroy, fit, root, food, wrap, look, pick, shake, introMs, startRide, stopRide,
startWalk, stopWalk, showFamily, famShake, famHappy, hasWalk: !!P.walk,
onPlaced: (fn) => { if (walk) walk.onPlaced = fn; }, carrying: () => walk && walk.carry,
_walkTo: (x) => { if (walk) { walk.x = x; walk.me.style.left = (x - 60) + "px"; fit(); } },
hasRide: !!P.ride, npcName: P.ride && P.ride.npc ? P.ride.npc.name : null,
current: () => cur, views: NV, viewNames: P.viewNames, itemIcon: icon,
hostName: typeof P.hostName === "function" ? P.hostName(opts.gender) : P.hostName });
}
window.createPlace = createPlace;
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== places-a1.js ===== */
try {
(function () {
if (!window.PLACE_KIT) return;
const { ART, GIFTS, PLACES, HL, SHD, planks, doorway, W } = window.PLACE_KIT;
const rr = (x, y, w, h, r, f, extra) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${extra || ""}/>`;
const txt = (x, y, s, size, f, w) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${w || 700}" fill="${f}" font-family="Arial, sans-serif">${s}</text>`;
const crate = (w, h) => `${rr(-3, h - 22, w + 6, 22, 2, "#a87442")}<path d="M-3,${h - 12} L${w + 3},${h - 12}" stroke="#8a5a2e" stroke-width="1.2" opacity=".7"/>`;
const balls = (w, h, r, c, d, n) => { let s = ""; const per = Math.floor(w / (r * 2)); for (let i = 0; i < n; i++) { const x = r + (i % per) * r * 2 + (Math.floor(i / per) % 2) * r, y = h - 22 - r * .6 - Math.floor(i / per) * r * 1.4; s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .3}" fill="#fff" opacity=".35"/>${d ? `<circle cx="${x + r * .4}" cy="${y + r * .3}" r="${r * .45}" fill="${d}" opacity=".35"/>` : ""}`; } return s; };
const frame = (inner) => `${rr(0, 0, 110, 110, 6, "#fff", 'stroke="#c8d0d8" stroke-width="4"')}${inner}`;
const sky = (c1, c2) => `<defs><linearGradient id="plSky${c1.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="${W}" height="440" fill="url(#plSky${c1.slice(1)})"/>`;
const doors = (x, y, w, h, fill, stroke) => `<rect class="mk-door-l" x="${x}" y="${y}" width="${w / 2}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/><rect class="mk-door-r" x="${x + w / 2}" y="${y}" width="${w / 2}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const glassDoors = (x, y, w, h) => doors(x, y, w, h, "#a9d0ea", "#7d8b99");
Object.assign(ART, {
light: { vb: [46, 240], svg: () => `${rr(19, 96, 8, 144, 3, "#5b6470")}${rr(0, 0, 46, 100, 9, "#2b2f3a")}
      <circle cx="23" cy="20" r="11" fill="#e8413a"/><circle cx="23" cy="50" r="11" fill="#5b4a1e"/><circle cx="23" cy="80" r="11" fill="#2a4a32"/>${HL(19, 16, 4, 3, .6)}${rr(10, 236, 26, 6, 2, "#3b4352")}` },
shop: { vb: [170, 200], svg: () => `${rr(0, 30, 170, 170, 3, "#f3e3c3")}${rr(0, 0, 170, 40, 4, "#3a8ad6")}${txt(85, 28, "חנות", 22, "#fff")}
      ${Array.from({ length: 7 }, (_, i) => `<path d="M${i * 25},40 L${i * 25 + 12.5},58 L${i * 25 + 25},40Z" fill="${i % 2 ? "#fff" : "#e8413a"}"/>`).join("")}
      ${rr(12, 70, 90, 80, 3, "#bfe0f5", 'stroke="#8d969f" stroke-width="3"')}${rr(112, 70, 46, 130, 2, "#8a5a36")}<circle cx="148" cy="138" r="3" fill="#f2b632"/>
      <circle cx="35" cy="128" r="9" fill="#e8913a"/><circle cx="55" cy="130" r="8" fill="#9ccc4a"/>${rr(68, 112, 22, 28, 3, "#e8413a")}` },
streetlamp: { vb: [36, 230], svg: () => `${rr(15, 20, 6, 210, 3, "#5b6470")}<path d="M18,22 Q18,4 34,6" stroke="#5b6470" stroke-width="5" fill="none"/>${rr(24, 4, 14, 10, 3, "#ffe08a")}${rr(8, 224, 20, 6, 2, "#3b4352")}` },
car: { vb: [120, 64], svg: () => `${SHD(60, 62, 56, 4)}<path d="M6,40 Q6,24 24,24 L34,8 Q38,4 46,4 L80,4 Q88,4 92,10 L102,24 Q116,26 116,40 L116,48 L6,48Z" fill="#5aa9f0"/>
      <path d="M40,10 L56,10 L56,24 L32,24Z M62,10 L84,10 L94,24 L62,24Z" fill="#dff1ff"/><circle cx="30" cy="50" r="11" fill="#2b2f3a"/><circle cx="92" cy="50" r="11" fill="#2b2f3a"/><circle cx="30" cy="50" r="4" fill="#aeb6be"/><circle cx="92" cy="50" r="4" fill="#aeb6be"/>` },
taxi: { vb: [140, 78], svg: () => `${SHD(70, 76, 66, 4)}<path d="M6,50 Q6,32 26,32 L38,12 Q42,6 52,6 L92,6 Q102,6 106,14 L118,32 Q134,34 134,50 L134,60 L6,60Z" fill="#ffd23a"/>
      ${rr(56, 0, 30, 10, 3, "#2b2f3a")}${txt(71, 8, "TAXI", 7, "#ffd23a")}<path d="M44,14 L64,14 L64,32 L36,32Z M70,14 L96,14 L108,32 L70,32Z" fill="#dff1ff"/>
      ${Array.from({ length: 8 }, (_, i) => rr(10 + i * 15, 42, 7, 7, 0, i % 2 ? "#2b2f3a" : "#ffd23a")).join("")}<circle cx="34" cy="62" r="13" fill="#2b2f3a"/><circle cx="108" cy="62" r="13" fill="#2b2f3a"/><circle cx="34" cy="62" r="5" fill="#aeb6be"/><circle cx="108" cy="62" r="5" fill="#aeb6be"/>` },
bus: { vb: [190, 136], svg: () => `${SHD(95, 134, 92, 5)}${rr(0, 6, 190, 112, 14, "#3cae5c")}${rr(0, 6, 190, 18, 10, "#2e9d50")}
      ${[0, 1, 2, 3].map(i => rr(12 + i * 38, 30, 32, 36, 4, "#dff1ff")).join("")}${rr(162, 30, 24, 78, 3, "#bfe0f5", 'stroke="#2b2f3a" stroke-width="2"')}
      ${rr(10, 84, 140, 6, 3, "#fff", 'opacity=".6"')}${rr(70, 10, 56, 12, 3, "#2b2f3a")}${txt(98, 20, "5 מרכז", 10, "#ffd23a")}
      <circle cx="38" cy="120" r="14" fill="#2b2f3a"/><circle cx="150" cy="120" r="14" fill="#2b2f3a"/><circle cx="38" cy="120" r="5" fill="#aeb6be"/><circle cx="150" cy="120" r="5" fill="#aeb6be"/>${HL(30, 40, 6, 3, .5)}` },
stop: { vb: [40, 230], svg: () => `${rr(17, 40, 6, 190, 3, "#5b6470")}<circle cx="20" cy="22" r="20" fill="#3a8ad6"/><circle cx="20" cy="22" r="15" fill="#fff"/>${txt(20, 28, "🚌", 16, "#3a8ad6")}${rr(4, 60, 32, 44, 3, "#fff", 'stroke="#c8d0d8"')}${txt(20, 78, "5", 13, "#3cae5c")}${txt(20, 96, "18", 11, "#e8913a")}` },
park: { vb: [150, 230], svg: () => `<ellipse cx="75" cy="218" rx="74" ry="12" fill="#8fce6a"/>
      ${[[30, 120, 34], [104, 100, 42], [70, 70, 36]].map(([x, y, r]) => `${rr(x - 5, y, 10, 220 - y, 3, "#8a5a36")}<circle cx="${x}" cy="${y}" r="${r}" fill="#4f9d5d"/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .5}" fill="#6dbb6a"/>`).join("")}
      ${rr(30, 190, 90, 8, 3, "#a87442")}${rr(36, 198, 6, 16, 1, "#5b3a22")}${rr(108, 198, 6, 16, 1, "#5b3a22")}${rr(30, 176, 90, 6, 3, "#a87442")}
      ${rr(54, 0, 44, 24, 4, "#fff", 'stroke="#3cae5c" stroke-width="3"')}${txt(76, 17, "פארק", 11, "#3cae5c")}` },
bench: { vb: [100, 60], svg: () => `${rr(0, 20, 100, 9, 3, "#a87442")}${rr(0, 4, 100, 8, 3, "#a87442")}${rr(8, 29, 7, 30, 1, "#5b6470")}${rr(85, 29, 7, 30, 1, "#5b6470")}` },
ticket: { vb: [80, 52], svg: () => `${rr(0, 0, 80, 52, 7, "#3a8ad6")}${rr(0, 34, 80, 10, 0, "#2f6fb2")}${txt(28, 24, "רב-קו", 14, "#fff")}<circle cx="64" cy="18" r="9" fill="#ffd23a"/>${HL(16, 8, 10, 3, .35)}` },
soup: { vb: [110, 120], svg: () => `${SHD(55, 118, 50, 4)}<path d="M8,44 L102,44 L96,108 Q94,116 84,116 L26,116 Q16,116 14,108Z" fill="#c9cfd6"/>${rr(2, 38, 106, 10, 5, "#aeb6be")}
      <ellipse cx="55" cy="44" rx="46" ry="7" fill="#f2b632"/>${rr(-6, 54, 18, 8, 4, "#8d969f")}${rr(98, 54, 18, 8, 4, "#8d969f")}
      <path d="M70,40 L92,-4" stroke="#8a5a36" stroke-width="6" stroke-linecap="round"/>
      <path d="M30,30 Q24,18 32,8 M48,30 Q42,16 50,4 M66,24 Q62,14 68,6" stroke="#c7ced8" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>${HL(26, 76, 6, 20, .4)}` },
salt: { vb: [40, 64], svg: () => `${SHD(20, 63, 16, 2)}<path d="M6,20 L34,20 L32,62 L8,62Z" fill="#f4f6fa" stroke="#c8d0d8" stroke-width="2"/>${rr(4, 8, 32, 14, 6, "#aeb6be")}
      ${[12, 20, 28].map(x => `<circle cx="${x}" cy="14" r="1.6" fill="#5b6470"/>`).join("")}${txt(20, 48, "מלח", 9, "#3a8ad6")}` },
kettle: { vb: [70, 64], svg: () => `${SHD(32, 63, 28, 2)}<path d="M8,60 Q4,24 32,22 Q60,24 56,60Z" fill="#e8413a"/><path d="M54,40 Q68,34 70,22" stroke="#e8413a" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M18,22 Q32,0 46,22" stroke="#2b2f3a" stroke-width="5" fill="none"/>${HL(20, 38, 5, 10, .4)}` },
candles: { vb: [70, 100], svg: () => `${SHD(35, 98, 30, 3)}${[14, 50].map(x => `${rr(x - 8, 82, 22, 14, 3, "#d9b25a")}${rr(x - 4, 34, 14, 50, 3, "#fffaf0")}<path d="M${x + 3},34 L${x + 3},28" stroke="#2b2f3a" stroke-width="1.5"/>
      <path d="M${x + 3},6 Q${x + 11},20 ${x + 3},28 Q${x - 5},20 ${x + 3},6Z" fill="#ffb02e"/><path d="M${x + 3},14 Q${x + 7},22 ${x + 3},27 Q${x - 1},22 ${x + 3},14Z" fill="#ffe86a"/>`).join("")}` },
challah: { vb: [110, 60], svg: () => {
let s = `<ellipse cx="55" cy="56" rx="52" ry="4" fill="#000" opacity=".12"/>
    <defs><linearGradient id="chG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8a24f"/><stop offset=".55" stop-color="#c97a2c"/><stop offset="1" stop-color="#9a5a1e"/></linearGradient></defs>
    <path d="M8,42 Q10,30 24,30 L86,30 Q100,30 102,42 Q98,52 84,53 L26,53 Q12,52 8,42Z" fill="#a8641f"/>`;
const n = 5;
for (let i = 0; i < n; i++) {
const cx = 17 + i * 19, h = 1 - Math.abs(i - 2) * .17;
const cy = 42 - 14 * h;
s += `<ellipse cx="${cx - 3}" cy="${cy}" rx="${10.5 * h}" ry="${15 * h}" fill="url(#chG)" transform="rotate(-38 ${cx - 3} ${cy})"/>`;
s += `<ellipse cx="${cx + 3}" cy="${cy + 3}" rx="${10.5 * h}" ry="${15 * h}" fill="url(#chG)" transform="rotate(38 ${cx + 3} ${cy + 3})"/>`;
s += `<path d="M${cx - 8},${cy - 6 * h} Q${cx - 3},${cy - 12 * h} ${cx + 1},${cy - 8 * h}" stroke="#ffd79a" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>`;
}
[[14, 24], [22, 30], [33, 22], [41, 28], [52, 20], [60, 27], [70, 22], [78, 29], [89, 24], [95, 31], [28, 34], [65, 33]].forEach(([x, y]) => s += `<ellipse cx="${x}" cy="${y}" rx="1.6" ry="1" fill="#fff6dc" transform="rotate(${(x * 7) % 60 - 30} ${x} ${y})"/>`);
return s;
} },
wine: { vb: [50, 110], svg: () => `${SHD(25, 108, 20, 3)}${rr(19, 0, 12, 30, 3, "#5a1e2e")}<path d="M19,28 Q4,40 6,56 L6,104 Q6,108 10,108 L40,108 Q44,108 44,104 L44,56 Q46,40 31,28Z" fill="#7a2638"/>
      ${rr(10, 60, 30, 30, 3, "#f4e9d0")}${txt(25, 80, "יין", 11, "#7a2638")}${HL(14, 50, 3, 12, .35)}` },
flowers: { vb: [56, 100], svg: () => `<ellipse cx="28" cy="98" rx="18" ry="3" fill="#000" opacity=".12"/>
  <path d="M28,62 Q14,40 12,22 M28,62 Q28,36 30,12 M28,62 Q40,42 46,24" stroke="#3f8f4c" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M28,64 Q8,52 6,40 Q20,46 28,60Z M28,64 Q48,54 52,42 Q38,46 28,60Z" fill="#4f9d5d"/>
  ${[[12, 22, "#e8413a", "#ff7a6e"], [30, 12, "#ffc21a", "#ffe07a"], [46, 24, "#f06aa6", "#ffa6cf"]].map(([x, y, c, l]) => `<path d="M${x - 8},${y} Q${x - 9},${y - 12} ${x - 4},${y - 15} L${x},${y - 9} L${x + 4},${y - 15} Q${x + 9},${y - 12} ${x + 8},${y} Q${x},${y + 8} ${x - 8},${y}Z" fill="${c}"/><path d="M${x - 4},${y - 12} Q${x - 4},${y - 2} ${x - 1},${y + 2}" stroke="${l}" stroke-width="2" fill="none" stroke-linecap="round"/>`).join("")}
  <path d="M16,62 L40,62 Q42,62 41,66 L38,96 Q38,98 36,98 L20,98 Q18,98 18,96 L15,66 Q14,62 16,62Z" fill="#bfe3f7" opacity=".85"/><path d="M17,74 L39,74 L37,96 L19,96Z" fill="#8cc8ec" opacity=".7"/><path d="M20,66 L22,92" stroke="#fff" stroke-width="2" opacity=".7"/>` },
books: { vb: [120, 230], svg: () => `${rr(0, 0, 120, 230, 3, "#a87442")}${[0, 1, 2, 3].map(r => `${rr(6, 6 + r * 56, 108, 50, 1, "#7a5230")}${[0, 1, 2, 3, 4, 5, 6].map(i => rr(10 + i * 14, 14 + r * 56 + (i % 3) * 3, 11, 40 - (i % 3) * 3, 1, ["#e8413a", "#3a8ad6", "#f2b632", "#3cae5c", "#b57be0", "#ff8a35", "#fff"][(i + r) % 7])).join("")}`).join("")}` },
cake: { vb: [80, 60], svg: () => `${SHD(40, 58, 36, 3)}${rr(6, 22, 68, 34, 6, "#f7c6d9")}${rr(6, 22, 68, 10, 5, "#fff")}<path d="M6,32 Q16,40 26,32 Q36,40 46,32 Q56,40 66,32 L74,32" stroke="#fff" stroke-width="4" fill="none"/>
      ${[20, 40, 60].map(x => `<circle cx="${x}" cy="18" r="5" fill="#e8413a"/>`).join("")}` },
croissant: { vb: [80, 46], svg: () => `${SHD(40, 44, 36, 3)}<path d="M4,34 Q8,10 40,8 Q72,10 76,34 Q66,40 58,32 Q50,42 40,34 Q30,42 22,32 Q14,40 4,34Z" fill="#e0a24a"/>
      ${[22, 40, 58].map(x => `<path d="M${x},12 Q${x - 4},24 ${x},34" stroke="#b9772a" stroke-width="2" fill="none"/>`).join("")}${HL(34, 16, 10, 3, .35)}` },
muffin: { vb: [54, 56], svg: () => `${SHD(27, 54, 22, 2)}<path d="M8,26 L46,26 L42,54 L12,54Z" fill="#5aa9f0"/>${[16, 24, 32, 40].map(x => `<path d="M${x},28 L${x - 1},52" stroke="#3a8ad6" stroke-width="1.5"/>`).join("")}
      <path d="M4,28 Q4,4 27,4 Q50,4 50,28Z" fill="#8a5a36"/>${[[16, 14], [30, 10], [38, 20], [22, 22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#3b2a20"/>`).join("")}` },
sandwich: { vb: [86, 46], svg: () => `${SHD(43, 44, 40, 3)}<path d="M4,30 L82,30 L76,40 L10,40Z" fill="#e6bf82"/><path d="M4,26 Q20,20 40,26 Q60,20 82,26 L82,31 L4,31Z" fill="#7fae5a"/>
      ${rr(6, 20, 74, 6, 2, "#e8413a")}${rr(6, 14, 74, 6, 2, "#ffd54f")}<path d="M4,14 Q43,-4 82,14Z" fill="#e6bf82"/>` },
cappuccino: { vb: [62, 56], svg: () => `${SHD(28, 55, 26, 2)}<ellipse cx="28" cy="50" rx="27" ry="5" fill="#f4f6fa" stroke="#c8d0d8"/>
      <path d="M6,16 L50,16 L46,44 Q44,50 38,50 L18,50 Q12,50 10,44Z" fill="#fff" stroke="#c8d0d8" stroke-width="2"/><path d="M50,22 Q62,22 60,32 Q58,40 47,38" stroke="#c8d0d8" stroke-width="4" fill="none"/>
      <ellipse cx="28" cy="17" rx="21" ry="5" fill="#c58b55"/><path d="M22,16 Q28,12 34,16 Q28,22 22,16Z" fill="#fff4e4"/>
      <path d="M20,10 Q16,4 20,-2 M32,10 Q28,2 32,-4" stroke="#c7ced8" stroke-width="2.5" fill="none" stroke-linecap="round"/>` },
juice: { vb: [44, 66], svg: () => `${SHD(22, 65, 18, 2)}<path d="M4,6 L40,6 L36,64 L8,64Z" fill="#ffb02e" opacity=".9"/><path d="M4,6 L40,6 L39,16 L5,16Z" fill="#ffd27a"/>
      <path d="M26,-8 L22,30" stroke="#e8413a" stroke-width="3"/><circle cx="38" cy="8" r="9" fill="#ff9f2e"/><circle cx="38" cy="8" r="6" fill="#ffd27a"/>${HL(12, 34, 3, 14, .4)}` },
shakshuka: { vb: [110, 80], svg: () => frame2(`<ellipse cx="55" cy="44" rx="40" ry="26" fill="#2b2f3a"/><ellipse cx="55" cy="42" rx="34" ry="21" fill="#d9442f"/>
      ${[[40, 36], [66, 34], [54, 50]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="7" fill="#fff"/><circle cx="${x}" cy="${y}" r="4" fill="#ffc21a"/>`).join("")}
      <path d="M12,44 L-4,40" stroke="#2b2f3a" stroke-width="6" stroke-linecap="round"/>${[[30, 50], [74, 48], [48, 28]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#3f8f4c"/>`).join("")}`, "שקשוקה") },
omelet: { vb: [110, 80], svg: () => frame2(`<ellipse cx="55" cy="44" rx="40" ry="20" fill="#fff" stroke="#c8d0d8" stroke-width="2"/>
      <path d="M24,44 Q30,26 55,26 Q80,26 86,44 Q70,54 55,50 Q40,54 24,44Z" fill="#ffd54f"/>${[[40, 38], [60, 34], [70, 42]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#3f8f4c"/>`).join("")}${HL(46, 32, 10, 3, .5)}`, "חביתה") },
salad: { vb: [110, 80], svg: () => frame2(`<ellipse cx="55" cy="46" rx="38" ry="18" fill="#fff" stroke="#c8d0d8" stroke-width="2"/>
      ${[[38, 40, "#e8413a"], [50, 36, "#7fae5a"], [62, 42, "#e8413a"], [72, 38, "#7fae5a"], [44, 48, "#7fae5a"], [58, 48, "#ffd54f"]].map(([x, y, c]) => rr(x - 5, y - 5, 10, 10, 2, c)).join("")}`, "סלט") },
pancakes: { vb: [110, 80], svg: () => frame2(`<ellipse cx="55" cy="52" rx="38" ry="12" fill="#fff" stroke="#c8d0d8" stroke-width="2"/>
      ${[0, 1, 2].map(i => `<ellipse cx="55" cy="${48 - i * 8}" rx="28" ry="8" fill="#d99a4e"/>`).join("")}<path d="M38,30 Q55,22 72,30 L70,40 Q60,34 50,42 Z" fill="#8a4a1e" opacity=".8"/>`, "פנקייק") },
icecream: { vb: [44, 80], svg: () => `<path d="M10,32 L34,32 L22,78Z" fill="#e0a24a"/><path d="M12,36 L30,58 M32,36 L16,60" stroke="#b9772a" stroke-width="1.5"/>
      <circle cx="22" cy="24" r="14" fill="#f7c6d9"/><circle cx="14" cy="16" r="10" fill="#fff4e4"/><circle cx="30" cy="14" r="9" fill="#8a5a36"/>${HL(18, 12, 4, 2, .6)}` },
grapes: { vb: [80, 56], svg: () => `${balls(80, 56, 6, "#8a4fb5", "#5a2e80", 18)}${crate(80, 56)}` },
watermelon: { vb: [110, 70], svg: () => `${SHD(55, 68, 52, 3)}<ellipse cx="38" cy="40" rx="34" ry="26" fill="#3f8f4c"/>${[18, 30, 42, 54].map(x => `<path d="M${x},16 Q${x - 4},40 ${x},64" stroke="#2c6b3a" stroke-width="3" fill="none"/>`).join("")}
      <path d="M58,62 L106,62 Q104,22 82,22 Q60,22 58,62Z" fill="#3f8f4c"/><path d="M62,62 L102,62 Q100,28 82,28 Q64,28 62,62Z" fill="#ff5a5f"/>${[[72, 50], [82, 40], [92, 50], [80, 54]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.6" ry="2.4" fill="#2b2f3a"/>`).join("")}` },
pomegranate: { vb: [80, 56], svg: () => `${balls(80, 56, 11, "#c0283a", "#7a1424", 5)}${crate(80, 56)}` },
oranges: { vb: [80, 56], svg: () => `${balls(80, 56, 10, "#ff9f2e", "#c25f0a", 6)}${crate(80, 56)}` },
lemons: { vb: [80, 56], svg: () => `${balls(80, 56, 9, "#f7dc3c", "#c9a40e", 7)}${crate(80, 56)}` },
carrot: { vb: [80, 56], svg: () => `${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${8 + i * 14},${4 + (i % 2) * 4}) rotate(${-10 + i * 5})"><path d="M0,8 L12,8 L6,40Z" fill="#ff8a1e"/><path d="M6,8 L2,-4 M6,8 L6,-6 M6,8 L10,-4" stroke="#3f8f4c" stroke-width="2.5" stroke-linecap="round"/></g>`).join("")}${crate(80, 56)}` },
pepper: { vb: [80, 56], svg: () => `${[0, 1, 2].map(i => `<g transform="translate(${6 + i * 24},${8 + (i % 2) * 4})"><path d="M2,10 Q0,2 10,2 Q20,2 18,10 Q20,30 10,34 Q0,30 2,10Z" fill="#e23b2e"/><path d="M10,2 L10,-4" stroke="#3f8f4c" stroke-width="3"/>${HL(6, 12, 2, 6, .45)}</g>`).join("")}${crate(80, 56)}` },
tomatoes: { vb: [80, 56], svg: () => `${balls(80, 56, 9, "#e5483d", "#a8261d", 7)}${crate(80, 56)}` },
cucumbers: { vb: [80, 56], svg: () => `${[0, 1, 2, 3].map(i => rr(4 + (i % 2) * 6, 6 + i * 7, 66, 9, 4.5, i % 2 ? "#2f7d3c" : "#3a8f47")).join("")}${crate(80, 56)}` },
potatoes: { vb: [80, 56], svg: () => `${balls(80, 56, 10, "#c99a62", "#8d6538", 6)}${crate(80, 56)}` },
strawberries: { vb: [70, 50], svg: () => `${rr(0, 22, 70, 28, 4, "#fff", 'stroke="#c8d0d8" stroke-width="2"')}${[[12, 18], [26, 14], [40, 18], [54, 14], [20, 26], [46, 26]].map(([x, y]) => `<path d="M${x - 7},${y} Q${x},${y + 16} ${x + 7},${y} Q${x},${y - 4} ${x - 7},${y}Z" fill="#e8413a"/><path d="M${x - 4},${y - 1} L${x},${y - 5} L${x + 4},${y - 1}" stroke="#3f8f4c" stroke-width="2" fill="none"/>`).join("")}` },
head: { vb: [110, 110], svg: () => frame(`<circle cx="55" cy="52" r="30" fill="#f2c7a3"/><path d="M25,46 Q28,18 55,18 Q82,18 85,46 Q70,30 55,32 Q40,30 25,46Z" fill="#5a3a24"/>
      <circle cx="45" cy="54" r="3" fill="#2b2f3a"/><circle cx="65" cy="54" r="3" fill="#2b2f3a"/><path d="M46,68 Q55,74 64,68" stroke="#2b2f3a" stroke-width="2.5" fill="none" stroke-linecap="round"/>${txt(55, 102, "רֹאשׁ", 12, "#3a8ad6")}`) },
ear: { vb: [110, 110], svg: () => frame(`<path d="M42,22 Q76,18 78,50 Q78,72 60,76 Q56,92 44,88 Q36,84 42,72 Q52,66 52,52 Q52,40 44,40 Q36,40 36,48 L26,46 Q26,24 42,22Z" fill="#f2c7a3" stroke="#d99d72" stroke-width="2"/>
      <path d="M46,30 Q66,30 66,50" stroke="#d99d72" stroke-width="3" fill="none"/>${txt(55, 102, "אוֹזֶן", 12, "#3a8ad6")}`) },
eye: { vb: [110, 110], svg: () => frame(`<path d="M16,52 Q55,16 94,52 Q55,88 16,52Z" fill="#fff" stroke="#2b2f3a" stroke-width="3"/><circle cx="55" cy="52" r="16" fill="#6a9ed8"/><circle cx="55" cy="52" r="7" fill="#2b2f3a"/><circle cx="60" cy="47" r="3" fill="#fff"/>${txt(55, 102, "עַיִן", 12, "#3a8ad6")}`) },
nose: { vb: [110, 110], svg: () => frame(`<path d="M52,20 Q50,50 38,64 Q36,74 48,74 Q55,80 62,74 Q74,74 72,64 Q60,50 58,20Z" fill="#f2c7a3" stroke="#d99d72" stroke-width="2"/><circle cx="47" cy="70" r="3" fill="#b97a52"/><circle cx="63" cy="70" r="3" fill="#b97a52"/>${txt(55, 102, "אַף", 12, "#3a8ad6")}`) },
throat: { vb: [110, 110], svg: () => frame(`<circle cx="55" cy="30" r="18" fill="#f2c7a3"/>${rr(44, 44, 22, 30, 6, "#f2c7a3")}<path d="M22,90 Q24,70 55,72 Q86,70 88,90Z" fill="#5aa9f0"/>
      <ellipse cx="55" cy="58" rx="9" ry="7" fill="#e8413a" opacity=".6"/>${[[40, 54], [70, 54]].map(([x, y]) => `<path d="M${x},${y} l-6,-4 M${x},${y} l-7,2" stroke="#e8413a" stroke-width="2"/>`).join("")}${txt(55, 102, "גָּרוֹן", 12, "#3a8ad6")}`) },
belly: { vb: [110, 110], svg: () => frame(`<path d="M28,16 Q55,10 82,16 Q92,50 80,86 L30,86 Q18,50 28,16Z" fill="#f2c7a3" stroke="#d99d72" stroke-width="2"/><circle cx="55" cy="58" r="3" fill="#b97a52"/>
      <path d="M40,30 Q55,36 70,30" stroke="#d99d72" stroke-width="2" fill="none"/>${txt(55, 102, "בֶּטֶן", 12, "#3a8ad6")}`) },
back: { vb: [110, 110], svg: () => frame(`<path d="M24,18 Q55,8 86,18 Q92,52 82,86 L28,86 Q18,52 24,18Z" fill="#f2c7a3" stroke="#d99d72" stroke-width="2"/>
      ${[20, 30, 40, 50, 60, 70].map(y => `<circle cx="55" cy="${y + 4}" r="3" fill="#d99d72"/>`).join("")}<path d="M36,30 Q46,40 40,56 M74,30 Q64,40 70,56" stroke="#d99d72" stroke-width="2" fill="none"/>${txt(55, 102, "גַּב", 12, "#3a8ad6")}`) },
hand: { vb: [110, 110], svg: () => frame(`<path d="M40,88 L40,48 Q40,40 46,40 Q50,40 50,48 L50,22 Q50,16 55,16 Q60,16 60,22 L60,44 L62,26 Q62,20 67,20 Q72,20 72,26 L72,50 L74,36 Q75,30 80,31 Q84,32 84,38 L82,66 Q80,86 64,90 Z" fill="#f2c7a3" stroke="#d99d72" stroke-width="2"/>${txt(55, 102, "יָד", 12, "#3a8ad6")}`) },
leg: { vb: [110, 110], svg: () => frame(`${rr(40, 10, 24, 64, 10, "#5aa9f0")}${rr(42, 60, 20, 22, 6, "#f2c7a3")}<path d="M40,80 L76,80 Q84,80 84,88 L40,88Z" fill="#2b2f3a"/>${txt(55, 102, "רֶגֶל", 12, "#3a8ad6")}`) },
prescription: { vb: [60, 76], svg: () => `${rr(0, 0, 60, 76, 4, "#fff", 'stroke="#c8d0d8" stroke-width="2"')}${rr(0, 0, 60, 14, 3, "#3cae5c")}${txt(30, 11, "מרשם", 9, "#fff")}
      ${[24, 34, 44, 54].map((y, i) => `<path d="M8,${y} L${[52, 40, 48, 30][i]},${y}" stroke="#c8d0d8" stroke-width="3" stroke-linecap="round"/>`).join("")}<path d="M34,66 Q40,58 46,66 T56,64" stroke="#3a8ad6" stroke-width="2" fill="none"/>` },
desk: { vb: [200, 90], svg: () => `${SHD(100, 88, 96, 4)}${rr(0, 0, 200, 14, 3, "#e9e1d2")}${rr(4, 14, 70, 74, 2, "#c99a63")}${rr(10, 22, 58, 20, 2, "#d6ab76")}${rr(10, 48, 58, 20, 2, "#d6ab76")}
      ${rr(34, 30, 10, 3, 1, "#7a5230")}${rr(34, 56, 10, 3, 1, "#7a5230")}${rr(186, 14, 10, 74, 2, "#a87442")}` },
computer: { vb: [90, 80], svg: () => `${rr(0, 0, 90, 56, 5, "#2b2f3a")}${rr(5, 5, 80, 46, 2, "#5aa9f0")}${rr(12, 12, 30, 6, 2, "#fff", 'opacity=".7"')}${rr(12, 22, 50, 4, 2, "#fff", 'opacity=".5"')}${rr(12, 30, 40, 4, 2, "#fff", 'opacity=".5"')}
      ${rr(38, 56, 14, 12, 0, "#5b6470")}${rr(24, 66, 42, 6, 3, "#3b4352")}${rr(70, 70, 22, 8, 3, "#c8d0d8")}` },
chair: { vb: [64, 104], svg: () => `${SHD(32, 102, 26, 3)}${rr(8, 0, 48, 56, 12, "#3b4352")}${rr(2, 52, 60, 14, 6, "#2b2f3a")}${rr(29, 66, 6, 26, 2, "#8d969f")}
      <path d="M10,98 L54,98 M32,92 L12,100 M32,92 L52,100" stroke="#5b6470" stroke-width="4" stroke-linecap="round"/>` },
printer: { vb: [100, 80], svg: () => `${SHD(50, 78, 46, 3)}${rr(18, 0, 64, 20, 2, "#fff", 'stroke="#c8d0d8"')}${rr(0, 16, 100, 46, 8, "#d7dde4")}${rr(0, 52, 100, 26, 6, "#aeb6be")}
      ${rr(20, 60, 60, 16, 2, "#fff")}<circle cx="86" cy="28" r="4" fill="#3cae5c"/>${rr(10, 26, 40, 6, 3, "#5b6470")}` },
phone: { vb: [60, 44], svg: () => `${SHD(30, 43, 26, 2)}${rr(4, 16, 52, 28, 6, "#2b2f3a")}<path d="M2,16 Q2,2 14,4 L46,4 Q58,2 58,16 L48,18 L46,10 L14,10 L12,18Z" fill="#3b4352"/>
      ${[0, 1, 2].map(r => [0, 1, 2].map(c => rr(18 + c * 9, 22 + r * 6, 6, 4, 1, "#c8d0d8")).join("")).join("")}` },
clock: { vb: [56, 56], svg: () => `<circle cx="28" cy="28" r="26" fill="#fff" stroke="#3b4352" stroke-width="4"/><path d="M28,28 L28,12 M28,28 L40,32" stroke="#2b2f3a" stroke-width="3" stroke-linecap="round"/>${[0, 3, 6, 9].map(i => `<circle cx="${28 + Math.sin(i * Math.PI / 6) * 19}" cy="${28 - Math.cos(i * Math.PI / 6) * 19}" r="2" fill="#2b2f3a"/>`).join("")}` },
cooler: { vb: [50, 150], svg: () => `${SHD(25, 148, 22, 3)}<path d="M8,10 Q8,0 25,0 Q42,0 42,10 L42,44 L8,44Z" fill="#9fd3f5" opacity=".9"/>${rr(4, 44, 42, 104, 4, "#e9eef3", 'stroke="#c8d0d8" stroke-width="2"')}${rr(14, 60, 8, 8, 2, "#3a8ad6")}${rr(28, 60, 8, 8, 2, "#e8413a")}${rr(12, 80, 26, 4, 2, "#aeb6be")}` },
badge: { vb: [56, 80], svg: () => `<path d="M28,0 L28,14" stroke="#3a8ad6" stroke-width="4"/>${rr(0, 12, 56, 68, 6, "#fff", 'stroke="#3a8ad6" stroke-width="3"')}${rr(0, 12, 56, 16, 5, "#3a8ad6")}
      <circle cx="28" cy="44" r="11" fill="#f2c7a3"/><path d="M17,40 Q20,30 28,30 Q36,30 39,40Z" fill="#5a3a24"/>${rr(10, 62, 36, 5, 2, "#c8d0d8")}${rr(14, 70, 28, 4, 2, "#c8d0d8")}` },
plant: ART.plant,
lamp2: { vb: [40, 60], svg: () => `${rr(14, 54, 16, 6, 2, "#3b4352")}<path d="M22,56 L22,24 L34,10" stroke="#3b4352" stroke-width="3" fill="none"/><path d="M26,2 L42,8 L36,22 L22,14Z" fill="#ffd54f"/>` },
envelope: { vb: [80, 52], svg: () => `${SHD(40, 51, 36, 2)}${rr(0, 0, 80, 50, 3, "#fff", 'stroke="#c8d0d8" stroke-width="2"')}<path d="M2,2 L40,30 L78,2" stroke="#c8d0d8" stroke-width="2" fill="none"/>
      ${rr(58, 6, 16, 18, 1, "#e8413a")}<path d="M10,38 L36,38 M10,44 L30,44" stroke="#8d969f" stroke-width="2"/>` },
stamp: { vb: [60, 70], svg: () => `${rr(0, 0, 60, 70, 2, "#fff", 'stroke="#c8d0d8" stroke-dasharray="3 2" stroke-width="2"')}${rr(6, 6, 48, 58, 1, "#3a8ad6")}
      <path d="M30,16 L36,30 L50,30 L38,40 L42,54 L30,46 L18,54 L22,40 L10,30 L24,30Z" fill="#ffd23a"/>${txt(30, 62, "₪5", 8, "#fff")}` },
parcel: { vb: [80, 70], svg: () => `${SHD(40, 68, 36, 3)}${rr(0, 10, 80, 58, 3, "#c99a63")}<path d="M0,10 L14,0 L94,0 L80,10Z" fill="#d6ab76" transform="translate(-7 0)"/>${rr(34, 10, 12, 58, 0, "#e9d6b4")}${rr(50, 30, 24, 16, 2, "#fff")}` },
mailbox: { vb: [50, 120], svg: () => `${rr(22, 50, 6, 70, 2, "#5b6470")}${rr(0, 0, 50, 56, 8, "#e8413a")}${rr(8, 14, 34, 6, 3, "#2b2f3a")}${txt(25, 42, "דואר", 10, "#fff")}` },
form: { vb: [70, 90], svg: () => `${rr(0, 0, 70, 90, 3, "#fff", 'stroke="#c8d0d8" stroke-width="2"')}${rr(0, 0, 70, 14, 2, "#3a8ad6")}${txt(35, 11, "טופס", 9, "#fff")}
      ${[24, 36, 48, 60].map(y => `${rr(8, y, 14, 7, 1, "none", 'stroke="#8d969f"')}<path d="M26,${y + 5} L62,${y + 5}" stroke="#c8d0d8" stroke-width="2.5"/>`).join("")}<path d="M10,80 Q20,72 28,80 T46,78" stroke="#3a8ad6" stroke-width="2" fill="none"/>` },
pen: { vb: [80, 18], svg: () => `${rr(10, 4, 60, 10, 4, "#3a8ad6")}<path d="M70,4 L80,9 L70,14Z" fill="#e9e1d2"/><path d="M78,9 L80,9" stroke="#2b2f3a" stroke-width="2"/>${rr(0, 4, 12, 10, 3, "#2b2f3a")}${rr(16, 2, 26, 3, 1.5, "#aeb6be")}` },
passport: { vb: [60, 80], svg: () => `${rr(0, 0, 60, 80, 5, "#1f3d7a")}<circle cx="30" cy="32" r="14" fill="none" stroke="#f2c75a" stroke-width="2.5"/><path d="M30,20 L35,36 L22,26 L38,26 L25,36Z" fill="#f2c75a"/>
      ${txt(30, 62, "דרכון", 10, "#f2c75a")}${txt(30, 72, "PASSPORT", 6, "#f2c75a")}` },
calculator: { vb: [56, 70], svg: () => `${rr(0, 0, 56, 70, 6, "#3b4352")}${rr(6, 6, 44, 16, 2, "#a8e0b6")}${[0, 1, 2].map(r => [0, 1, 2].map(c => rr(7 + c * 15, 28 + r * 13, 12, 10, 2, "#d7dde4")).join("")).join("")}` },
card: { vb: [80, 52], svg: () => `${rr(0, 0, 80, 52, 7, "#3cae5c")}${rr(8, 16, 16, 12, 2, "#f2c75a")}${txt(52, 42, "•••• 2026", 9, "#fff")}${HL(20, 8, 14, 3, .35)}` },
});
function frame2(inner, name) { return `${rr(0, 0, 110, 80, 6, "#fffaf0", 'stroke="#c9a06a" stroke-width="3"')}${inner}${txt(55, 76, name, 10, "#8a5a36")}`; }
const g120 = (inner) => `<svg viewBox="0 0 120 120" width="100%" height="100%"><ellipse cx="60" cy="110" rx="42" ry="6" fill="#000" opacity=".1"/>${inner}</svg>`;
const asIcon = (k, x, y, w, h) => { const a = ART[k]; return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${a.vb[0]} ${a.vb[1]}">${a.svg()}</svg>`; };
Object.assign(GIFTS, {
"gift-ticket": () => g120(`<g transform="rotate(-8 60 60)">${asIcon("ticket", 10, 30, 100, 65)}</g>`),
"gift-challah": () => g120(`${rr(10, 70, 100, 30, 15, "#fff", 'stroke="#e1d6c4" stroke-width="2"')}${asIcon("challah", 8, 36, 104, 58)}`),
"gift-coffee": () => g120(`${asIcon("cappuccino", 14, 22, 92, 84)}`),
"gift-watermelon": () => g120(`${asIcon("watermelon", 6, 30, 108, 70)}`),
"gift-pills": () => g120(`${rr(22, 30, 76, 70, 6, "#fff", 'stroke="#c8d0d8" stroke-width="3"')}${rr(22, 30, 76, 18, 5, "#3cae5c")}${txt(60, 44, "תרופה", 12, "#fff")}
      ${[[40, 66], [60, 66], [80, 66], [50, 84], [70, 84]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="5" fill="#f7c6d9" transform="rotate(30 ${x} ${y})"/>`).join("")}`),
"gift-badge": () => g120(`${asIcon("badge", 30, 10, 60, 92)}`),
"gift-card": () => g120(`<g transform="rotate(-10 60 60)">${asIcon("card", 10, 32, 100, 65)}</g>`),
});
const M = (o) => Object.assign({ head: "round", skin: 1, eyes: "round", mouth: "smile", body: "base", gender: "m", beard: "none", payot: "none", headwear: "none", bottom: "jeans", bottomColor: 0 }, o);
const F = (o) => Object.assign({ head: "oval", skin: 1, eyes: "lashes", mouth: "smile", body: "slim", gender: "f", beard: "none", payot: "none", headwear: "none", bottom: "jeans", bottomColor: 0 }, o);
const street = (c1, c2) => `${sky(c1, c2)}
    ${Array.from({ length: 9 }, (_, i) => `${rr(i * 124 - 10, 150 - (i % 3) * 40, 110, 240, 4, ["#e9dcc6", "#f2e6d0", "#dccbb0"][i % 3])}${Array.from({ length: 6 }, (_, k) => rr(i * 124 + 6 + (k % 3) * 32, 166 - (i % 3) * 40 + Math.floor(k / 3) * 44, 22, 28, 2, "#9fc8e4")).join("")}`).join("")}
    ${rr(0, 340, W, 52, 0, "#d9d2c5")}${Array.from({ length: 27 }, (_, i) => `<path d="M${i * 40},340 L${i * 40},392" stroke="#c9c0b0" stroke-width="2"/>`).join("")}
    ${rr(0, 392, W, 48, 0, "#7b8592")}${Array.from({ length: 14 }, (_, i) => rr(20 + i * 80, 414, 40, 5, 2, "#fff")).join("")}`;
const room = (wall, floor1, floor2) => `${rr(0, 0, W, 392, 0, wall)}${rr(0, 0, W, 16, 0, "#fff", 'opacity=".5"')}${rr(0, 380, W, 12, 0, "#fff", 'opacity=".55"')}${planks(392, 440, floor1, floor2)}`;
const tiles = (y0, c1, c2) => `${rr(0, y0, W, 440 - y0, 0, c1)}${Array.from({ length: 28 }, (_, i) => `<path d="M${i * 40},${y0} L${i * 40 - 20},440" stroke="${c2}" stroke-width="1.5"/>`).join("")}<path d="M0,${y0 + 22} L${W},${y0 + 22}" stroke="${c2}" stroke-width="1.5"/>`;
const facadeBase = (bg, inner) => `<svg viewBox="0 0 360 440" width="360" height="440">${rr(0, 0, 360, 440, 0, bg)}${inner}</svg>`;
Object.assign(PLACES, {
bus: {
viewNames: ["Улица", "Остановка", "Парк"], sky: "#bfe3f7", basket: "🔎", hostName: "Водитель",
host: { view: 0, x: 378, y: 148, hidden: true, cfg: M({ hair: "short", hairColor: 0, top: "shirt", topColor: 0, bottomColor: 2, beard: "stubble", skin: 2 }) },
goodsAt: [520, 40],
walk: { start: 150, goto: { x1: 600, x2: 720, door: [626, 240, 64, 142], label: "🚪 Войти в автобус" } },
bg: () => `${street("#9fd3f5", "#e6f4fc")}<circle cx="980" cy="60" r="28" fill="#ffd54f"/>
        ${rr(470, 150, 8, 240, 2, "#5b6470")}${rr(440, 120, 68, 44, 6, "#3cae5c")}${txt(474, 140, "תחנה", 13, "#fff")}${txt(474, 157, "5 · 18", 11, "#ffd23a")}
        ${rr(380, 300, 80, 10, 3, "#8a5a36")}${rr(384, 310, 6, 30, 2, "#5b6470")}${rr(450, 310, 6, 30, 2, "#5b6470")}${rr(370, 230, 4, 110, 2, "#9aa4ae")}${rr(370, 228, 140, 6, 2, "#9aa4ae")}
        <ellipse cx="790" cy="396" rx="200" ry="10" fill="#000" opacity=".15"/>
        ${rr(590, 196, 400, 194, 22, "#3cae5c")}${rr(590, 196, 400, 26, 16, "#2e9d50")}${rr(596, 216, 30, 110, 8, "#bfe0f5")}
        ${[0, 1, 2, 3, 4].map(i => rr(712 + i * 54, 234, 46, 64, 6, "#dff1ff")).join("")}
        ${rr(640, 202, 110, 16, 4, "#2b2f3a")}${txt(695, 214, "5 מרכז", 12, "#ffd23a")}
        ${rr(700, 326, 290, 6, 3, "#fff", 'opacity=".55"')}<circle cx="602" cy="360" r="9" fill="#fff4b0"/>
        ${[668, 900].map(x => `<circle cx="${x}" cy="392" r="26" fill="#2b2f3a"/><circle cx="${x}" cy="392" r="11" fill="#9aa4ae"/>`).join("")}`,
spots: [
{ kind: "light", view: 0, x: 44, y: 150, w: 40, h: 216 },
{ kind: "shop", view: 0, x: 104, y: 150, w: 160, h: 196 },
{ kind: "streetlamp", view: 0, x: 280, y: 130, w: 30, h: 220 },
{ kind: "car", view: 0, x: 150, y: 360, w: 120, h: 62 },
{ kind: "park", view: 2, x: 752, y: 150, w: 150, h: 232 },
{ kind: "bench", view: 2, x: 912, y: 300, w: 100, h: 56 },
{ kind: "taxi", view: 2, x: 892, y: 352, w: 140, h: 76 },
],
ride: {
pano: () => {
const put = (k, x, y, w, h) => { const a = ART[k]; return `<g data-kind="${k}"><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${a.vb[0]} ${a.vb[1]}" overflow="visible">${a.svg()}</svg><rect x="${x - 6}" y="${y - 6}" width="${w + 12}" height="${h + 12}" fill="transparent"/></g>`; };
const houses = Array.from({ length: 8 }, (_, i) => `${rr(i * 116 - 6, 40 + (i % 3) * 18, 104, 170, 4, ["#e9dcc6", "#f2e6d0", "#dccbb0"][i % 3])}${Array.from({ length: 4 }, (_, k) => rr(i * 116 + 8 + (k % 2) * 46, 60 + (i % 3) * 18 + Math.floor(k / 2) * 46, 32, 30, 2, "#9fc8e4")).join("")}`).join("");
return `<rect width="900" height="260" fill="#bfe3f7"/><circle cx="760" cy="34" r="18" fill="#ffd54f"/>${houses}
            ${rr(0, 196, 900, 20, 0, "#d9d2c5")}${rr(0, 216, 900, 44, 0, "#7b8592")}${Array.from({ length: 12 }, (_, i) => rr(10 + i * 76, 236, 36, 4, 2, "#fff")).join("")}
            ${[180, 520, 860].map(x => `${rr(x - 3, 120, 6, 80, 2, "#8a5a36")}<circle cx="${x}" cy="112" r="26" fill="#4f9d5d"/>`).join("")}
            ${put("light", 40, 84, 28, 132)}${put("car", 96, 186, 92, 50)}${put("shop", 210, 70, 120, 140)}${put("streetlamp", 346, 70, 22, 140)}
            ${put("taxi", 390, 178, 110, 62)}${put("park", 510, 54, 120, 160)}${put("bench", 640, 170, 70, 40)}${put("bus", 720, 140, 150, 106)}`;
},
interior: () => `<path fill-rule="evenodd" d="M0,0 H360 V440 H0Z M18,50 H342 V310 H18Z" fill="#e3e9ef"/>
          <rect x="15" y="47" width="330" height="266" rx="6" fill="none" stroke="#8d969f" stroke-width="7"/><rect x="176" y="47" width="8" height="266" fill="#8d969f"/>
          ${rr(0, 16, 360, 7, 3, "#aeb6be")}${[60, 140, 220, 300].map(x => `<path d="M${x},23 L${x},34" stroke="#aeb6be" stroke-width="3"/><circle cx="${x}" cy="40" r="7" fill="none" stroke="#5b6470" stroke-width="3"/>`).join("")}
          ${rr(0, 313, 360, 22, 0, "#c8d0d8")}${rr(344, 0, 9, 440, 4, "#f2b632")}${rr(336, 190, 24, 18, 4, "#e8413a")}
          <text x="348" y="223" text-anchor="middle" font-size="8" font-weight="700" fill="#e8413a" font-family="Arial">עצירה</text>
          ${rr(4, 330, 200, 110, 22, "#3a8ad6")}${rr(14, 340, 180, 20, 10, "#5aa9f0")}${rr(204, 360, 132, 80, 18, "#2f6fb2")}`,
npc: { name: "Пассажирка", x: 214, y: 196, cfg: F({ hair: "bob", hairColor: 5, top: "blouse", topColor: 4, bottom: "longskirt", bottomColor: 1, skin: 1 }) },
front: () => `${rr(214, 380, 146, 60, 16, "#3a8ad6")}${rr(222, 388, 130, 16, 8, "#5aa9f0")}`,
},
cabin: {
members: [{ id: "driver", name: "Водитель", host: true, pose: "sit", x: 14, y: 84, w: 140, h: 280,
cfg: M({ hair: "short", hairColor: 0, top: "shirt", topColor: 0, bottomColor: 2, beard: "stubble", skin: 2 }) }],
bg: () => `${rr(0, 0, 360, 440, 0, "#e3e9ef")}${rr(0, 0, 360, 168, 0, "#bfe3f7")}
          ${rr(0, 108, 360, 60, 0, "#7b8592")}${[0, 1, 2, 3].map(i => rr(20 + i * 100, 136, 50, 5, 2, "#fff")).join("")}
          ${rr(200, 40, 70, 70, 4, "#e9dcc6")}${rr(280, 20, 80, 90, 4, "#dccbb0")}${rr(0, 50, 90, 60, 4, "#f2e6d0")}<circle cx="140" cy="70" r="22" fill="#4f9d5d"/>${rr(137, 80, 6, 30, 2, "#8a5a36")}
          ${rr(0, 0, 360, 14, 0, "#5b6470")}${rr(0, 160, 360, 14, 0, "#5b6470")}${rr(176, 0, 8, 170, 0, "#5b6470")}
          ${rr(14, 18, 150, 22, 5, "#2b2f3a")}${txt(89, 34, "5 מרכז", 14, "#ffd23a")}
          ${rr(0, 300, 360, 140, 0, "#9aa4ae")}${rr(0, 296, 360, 8, 0, "#c8d0d8")}`,
front: () => `${rr(0, 268, 214, 130, 12, "#3b4352")}${rr(10, 276, 194, 14, 7, "#4d5666")}${rr(24, 300, 60, 26, 4, "#2b2f3a")}${txt(54, 318, "5", 14, "#7bf28a")}${rr(100, 304, 22, 18, 3, "#e8413a")}${rr(130, 304, 22, 18, 3, "#3cae5c")}
          <path d="M150,262 L150,290" stroke="#2b2f3a" stroke-width="10"/><circle cx="150" cy="240" r="44" fill="none" stroke="#2b2f3a" stroke-width="10" transform="rotate(-12 150 240)"/><circle cx="150" cy="240" r="10" fill="#2b2f3a"/>
          ${rr(262, 196, 46, 64, 8, "#f2b632")}${rr(270, 206, 30, 22, 3, "#2b2f3a")}${txt(285, 222, "₪", 13, "#7bf28a")}${rr(270, 236, 30, 12, 3, "#fff")}${rr(281, 260, 8, 50, 2, "#5b6470")}
          ${txt(285, 284, "רב־קו", 9, "#2b2f3a")}${rr(330, 0, 10, 440, 4, "#f2b632")}`,
},
facade: null,
_oldFacade: () => facadeBase("#bfe3f7", `${rr(0, 380, 360, 60, 0, "#7b8592")}${rr(30, 40, 300, 360, 30, "#3cae5c")}${rr(54, 64, 252, 120, 12, "#dff1ff")}${rr(110, 46, 140, 14, 4, "#2b2f3a")}${txt(180, 57, "5 מרכז", 11, "#ffd23a")}
        ${glassDoors(126, 200, 108, 180)}<circle cx="72" cy="330" r="14" fill="#fff4b0"/><circle cx="288" cy="330" r="14" fill="#fff4b0"/>${rr(60, 380, 50, 20, 6, "#2b2f3a")}${rr(250, 380, 50, 20, 6, "#2b2f3a")}`),
},
shabbat: {
viewNames: ["Кухня", "Столовая", "Гостиная"], sky: "#2c3e66", basket: "🕯️",
hostName: (g) => g === "f" ? "Ирит, мама Цили" : "Рина, мама Давида",
host: { view: 2, x: 742, y: 148, cfg: F({ hair: "bob", hairColor: 1, headwear: "tichel", top: "blouse", topColor: 6, bottom: "longskirt", bottomColor: 2, skin: 1 }),
byGender: { f: F({ hair: "long", hairColor: 3, top: "blouse", topColor: 1, bottom: "skirt", bottomColor: 2, skin: 1 }) } },
goodsAt: [380, 40],
walk: { start: 860, table: { x1: 380, x2: 700, slots: { candles: [394, 228, 44, 74], wine: [456, 246, 28, 56], challah: [500, 264, 84, 38], soup: [598, 244, 64, 50], salt: [670, 258, 22, 42] } } },
bg: () => `${room("#f4e2c8", "#b98a58", "#9a6e42")}
        ${rr(10, 180, 330, 12, 2, "#e9e1d2")}${rr(10, 192, 330, 190, 2, "#c99a63")}${[0, 1, 2, 3].map(i => rr(18 + i * 82, 200, 74, 176, 2, "#d6ab76")).join("")}
        ${rr(40, 150, 120, 30, 3, "#3b4352")}${[60, 100, 140].map(x => `<circle cx="${x}" cy="160" r="9" fill="#5b6470"/>`).join("")}
        ${rr(196, 26, 136, 96, 4, "#2c3e66", 'stroke="#fff" stroke-width="5"')}<circle cx="300" cy="54" r="12" fill="#fff4b0"/>${[[216, 46], [236, 96], [276, 80], [320, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join("")}${rr(261, 26, 5, 96, 0, "#fff")}
        ${rr(196, 166, 92, 14, 3, "#c99a63")}
        ${doorway(360)}${doorway(720)}
        ${rr(470, 56, 100, 70, 4, "#a87442")}${rr(476, 62, 88, 58, 2, "#fff4d6")}${txt(520, 100, "שבת שלום", 13, "#3a8ad6")}
        <path d="M540,0 L540,150" stroke="#5b6470" stroke-width="2"/><path d="M512,150 L568,150 L558,172 L522,172Z" fill="#ffd54f"/><ellipse cx="540" cy="176" rx="40" ry="10" fill="#fff4b0" opacity=".35"/>
        ${[400, 640].map(x => `${rr(x, 236, 46, 70, 8, "#8a5a36")}${rr(x + 4, 240, 38, 40, 6, "#a87442")}`).join("")}
        ${rr(376, 296, 328, 12, 3, "#fff")}${rr(384, 308, 312, 76, 3, "#8a5a36")}<path d="M378,300 L702,300 L694,334 L386,334Z" fill="#fff" opacity=".95"/>
        <path d="M386,334 Q420,342 454,334 Q488,342 522,334 Q556,342 590,334 Q624,342 658,334 Q676,340 694,334" stroke="#d9cfa8" stroke-width="2" fill="none"/>
        ${[420, 500, 580, 660].map(x => `<ellipse cx="${x}" cy="300" rx="16" ry="4.5" fill="#fff" stroke="#c8d0d8"/>`).join("")}
        ${rr(872, 300, 186, 10, 2, "#7a5230")}${rr(876, 310, 178, 72, 2, "#a87442")}${[0, 1].map(i => rr(884 + i * 88, 318, 80, 56, 2, "#8a5a36")).join("")}
        ${rr(900, 120, 120, 90, 4, "#a87442")}${rr(906, 126, 108, 78, 2, "#2c3e66")}<circle cx="990" cy="150" r="10" fill="#fff4b0"/>${[[920, 140], [950, 180], [1000, 190]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join("")}`,
spots: [
{ kind: "soup", view: 0, x: 64, y: 84, w: 92, h: 70 },
{ kind: "challah", view: 0, x: 198, y: 130, w: 86, h: 40 },
{ kind: "salt", view: 0, x: 296, y: 136, w: 30, h: 44 },
{ kind: "kettle", view: 0, x: 40, y: 340, w: 0, h: 0 },
{ kind: "candles", view: 2, x: 884, y: 228, w: 50, h: 76 },
{ kind: "wine", view: 2, x: 946, y: 246, w: 30, h: 56 },
{ kind: "flowers", view: 2, x: 990, y: 232, w: 40, h: 72 },
].filter(x => x.w),
familyLooks: {
avi: M({ hair: "short", hairColor: 1, beard: "short", headwear: "kippa", kippaColor: 0, top: "shirt", topColor: 2, skin: 1 }),
rina: F({ hair: "bob", hairColor: 1, headwear: "tichel", top: "blouse", topColor: 6, bottom: "longskirt", bottomColor: 2, skin: 1 }),
tova: F({ hair: "bob", hairColor: 5, top: "blouse", topColor: 5, bottom: "longskirt", bottomColor: 1, skin: 1 }),
shlomo: M({ hair: "short", hairColor: 5, beard: "short", headwear: "kippa", kippaColor: 1, top: "shirt", topColor: 2, skin: 1 }),
shira: F({ hair: "long", hairColor: 0, top: "tee", topColor: 3, bottom: "jeans", bottomColor: 0, skin: 1 }),
yossi: M({ hair: "short", hairColor: 0, beard: "stubble", top: "shirt", topColor: 0, skin: 2 }),
irit: F({ hair: "long", hairColor: 3, top: "blouse", topColor: 1, bottom: "skirt", bottomColor: 2, skin: 1 }),
batya: F({ hair: "bob", hairColor: 5, top: "blouse", topColor: 4, bottom: "longskirt", bottomColor: 1, skin: 2 }),
moti: M({ hair: "side", hairColor: 5, beard: "short", top: "shirt", topColor: 2, skin: 2 }),
daniel: M({ hair: "curly", hairColor: 2, top: "tee", topColor: 1, skin: 1 }),
},
family: {
bg: () => `${rr(0, 0, 360, 440, 0, "#f4e2c8")}${rr(20, 40, 110, 80, 4, "#a87442")}${rr(26, 46, 98, 68, 2, "#2c3e66")}<circle cx="100" cy="66" r="10" fill="#fff4b0"/>
          ${rr(220, 44, 110, 72, 4, "#a87442")}${rr(226, 50, 98, 60, 2, "#fff4d6")}${txt(275, 86, "שבת שלום", 13, "#3a8ad6")}
          <path d="M180,0 L180,30" stroke="#5b6470" stroke-width="2"/><path d="M156,30 L204,30 L196,48 L164,48Z" fill="#ffd54f"/><ellipse cx="180" cy="54" rx="60" ry="14" fill="#fff4b0" opacity=".4"/>
          ${[6, 76, 146, 216, 286].map(x => `<rect x="${x + 6}" y="168" width="56" height="100" rx="8" fill="#8a5a36"/><rect x="${x + 12}" y="176" width="44" height="84" rx="5" fill="#a87442"/><rect x="${x + 4}" y="164" width="60" height="10" rx="5" fill="#6b4426"/>`).join("")}`,
front: (on) => {
const put = (k, x, y, w, h) => { if (!on.includes(k) || !ART[k]) return ""; const a = ART[k]; return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${a.vb[0]} ${a.vb[1]}" overflow="visible">${a.svg()}</svg>`; };
return `${rr(-10, 262, 380, 16, 4, "#fff")}<path d="M-10,270 L370,270 L370,440 L-10,440Z" fill="#fff"/>
            <path d="M-10,300 Q30,310 70,300 Q110,310 150,300 Q190,310 230,300 Q270,310 310,300 Q340,308 370,300" stroke="#d9cfa8" stroke-width="2" fill="none"/>
            ${[40, 110, 180, 250, 320].map(x => `<ellipse cx="${x}" cy="290" rx="24" ry="7" fill="#fff" stroke="#c8d0d8"/>`).join("")}
            ${put("candles", 58, 226, 26, 44)}${put("wine", 112, 232, 18, 38)}${put("challah", 140, 240, 80, 34)}${put("soup", 222, 234, 52, 40)}${put("salt", 276, 246, 14, 26)}`;
},
},
facade: () => facadeBase("#2c3e66", `${[[40, 40], [300, 60], [200, 30], [90, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join("")}<circle cx="290" cy="40" r="16" fill="#fff4b0"/>
        ${rr(0, 120, 360, 280, 0, "#e9dcc6")}${rr(0, 392, 360, 48, 0, "#b9b1a3")}${rr(110, 150, 140, 242, 4, "#6b4426")}${doors(116, 156, 128, 236, "#8a5a36", "#5b3a22")}
        ${rr(258, 210, 8, 40, 3, "#c9a227", 'transform="rotate(20 262 230)"')}${rr(20, 170, 70, 80, 4, "#ffe7a1")}${rr(270, 170, 70, 80, 4, "#ffe7a1")}${txt(180, 140, "שַׁבָּת שָׁלוֹם", 14, "#fff4d6")}`),
},
cafe: {
viewNames: ["Витрина", "Бар", "Меню"], sky: "#f6e7d3", basket: "☕", hostName: "Официантка",
host: { view: 1, x: 500, y: 150, cfg: F({ hair: "pony", hairColor: 4, top: "tee", topColor: 3, bottomColor: 2, skin: 0 }) },
goodsAt: [376, 40],
bg: () => `${room("#f6e7d3", "#8a5a36", "#6b4426")}
        ${rr(20, 262, 320, 120, 4, "#c99a63")}${rr(16, 250, 328, 14, 3, "#e9e1d2")}${rr(26, 150, 308, 104, 4, "#dff1ff", 'opacity=".55" stroke="#aeb6be" stroke-width="3"')}${rr(26, 200, 308, 4, 0, "#aeb6be")}
        ${txt(180, 120, "מאפים", 22, "#8a5a36")}
        ${rr(374, 100, 120, 80, 6, "#5b6470")}${rr(384, 112, 100, 30, 4, "#3b4352")}${[400, 440].map(x => rr(x, 148, 20, 20, 3, "#2b2f3a")).join("")}${txt(434, 96, "☕ קפה", 16, "#8a5a36")}
        ${rr(560, 90, 140, 70, 4, "#3b2a20")}${[0, 1, 2].map(i => `<circle cx="${585 + i * 45}" cy="125" r="14" fill="#e0a24a"/>`).join("")}
        ${rr(740, 50, 320, 260, 8, "#2b3a32", 'stroke="#a87442" stroke-width="8"')}${txt(900, 82, "תפריט", 22, "#fff")}
        ${[780, 960].map(x => `${rr(x, 330, 80, 8, 3, "#a87442")}${rr(x + 36, 338, 8, 44, 2, "#5b3a22")}`).join("")}`,
front: () => `${rr(366, 300, 348, 14, 3, "#e9e1d2")}${rr(370, 314, 340, 78, 3, "#8a5a36")}${[0, 1, 2, 3].map(i => rr(380 + i * 82, 324, 70, 58, 3, "#a87442")).join("")}`,
spots: [
{ kind: "croissant", view: 0, x: 44, y: 212, w: 74, h: 40 },
{ kind: "muffin", view: 0, x: 140, y: 204, w: 46, h: 48 },
{ kind: "sandwich", view: 0, x: 210, y: 214, w: 80, h: 40 },
{ kind: "cake", view: 0, x: 120, y: 156, w: 60, h: 42 },
{ kind: "cappuccino", view: 1, x: 382, y: 254, w: 56, h: 50 },
{ kind: "juice", view: 1, x: 664, y: 238, w: 40, h: 64 },
{ kind: "shakshuka", view: 2, x: 770, y: 96, w: 120, h: 88 },
{ kind: "omelet", view: 2, x: 910, y: 96, w: 120, h: 88 },
{ kind: "salad", view: 2, x: 770, y: 200, w: 120, h: 88 },
{ kind: "pancakes", view: 2, x: 910, y: 200, w: 120, h: 88 },
],
facade: () => facadeBase("#bfe3f7", `${rr(0, 120, 360, 280, 0, "#f6e7d3")}${rr(0, 392, 360, 48, 0, "#c9c0b0")}
        ${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 30},96 L${i * 30 + 15},132 L${i * 30 + 30},96Z" fill="${i % 2 ? "#fff" : "#3cae5c"}"/>`).join("")}${rr(0, 70, 360, 30, 0, "#3cae5c")}${txt(180, 93, "קפה", 22, "#fff")}
        ${glassDoors(120, 170, 120, 222)}${rr(16, 170, 90, 120, 4, "#dff1ff", 'stroke="#8a5a36" stroke-width="4"')}${rr(254, 170, 90, 120, 4, "#dff1ff", 'stroke="#8a5a36" stroke-width="4"')}
        ${rr(30, 330, 60, 8, 3, "#a87442")}${rr(56, 338, 8, 54, 2, "#5b3a22")}<circle cx="300" cy="320" r="14" fill="#e8413a"/>`),
},
shuk: {
viewNames: ["Фрукты", "Продавец", "Овощи"], sky: "#fbe3b8", basket: "🧺", hostName: "Продавец",
host: { view: 1, x: 486, y: 132, cfg: M({ hair: "curly", hairColor: 0, top: "tee", topColor: 1, bottomColor: 2, beard: "short", headwear: "kippa", kippaColor: 1, skin: 2 }) },
goodsAt: [376, 40],
bg: () => `${sky("#fbe3b8", "#f6d3a0")}${tiles(392, "#d9cbb0", "#c4b394")}
        ${Array.from({ length: 18 }, (_, i) => `<path d="M${i * 60},40 L${i * 60 + 30},90 L${i * 60 + 60},40Z" fill="${["#e8413a", "#fff", "#3a8ad6", "#fff"][i % 4]}"/>`).join("")}${rr(0, 20, W, 24, 0, "#a87442")}
        ${[10, 730].map(x => `${rr(x, 300, 340, 82, 3, "#a87442")}${rr(x - 4, 296, 348, 10, 3, "#c99a63")}`).join("")}
        ${rr(380, 230, 320, 20, 3, "#c99a63")}${txt(540, 140, "שוק", 30, "#a3402f")}`,
front: () => `${rr(370, 292, 340, 12, 3, "#c99a63")}${rr(374, 304, 332, 88, 3, "#a87442")}${[0, 1, 2, 3].map(i => `<path d="M${380 + i * 82},314 L${446 + i * 82},314" stroke="#8a5a2e" stroke-width="2"/>`).join("")}
        ${rr(560, 252, 70, 40, 4, "#5b6470")}${rr(570, 244, 50, 10, 3, "#aeb6be")}${rr(578, 262, 34, 18, 2, "#a8e0b6")}${txt(595, 276, "15₪", 10, "#2c6b3f")}
        <g transform="translate(400,250)">${ART.strawberries.svg()}</g><g transform="translate(640,250)">${ART.strawberries.svg()}</g>`,
spots: [
{ kind: "grapes", view: 0, x: 26, y: 244, w: 80, h: 56 },
{ kind: "oranges", view: 0, x: 118, y: 244, w: 80, h: 56 },
{ kind: "pomegranate", view: 0, x: 210, y: 244, w: 80, h: 56 },
{ kind: "watermelon", view: 0, x: 60, y: 316, w: 120, h: 72 },
{ kind: "lemons", view: 0, x: 210, y: 326, w: 80, h: 56 },
{ kind: "carrot", view: 2, x: 748, y: 244, w: 80, h: 56 },
{ kind: "pepper", view: 2, x: 840, y: 244, w: 80, h: 56 },
{ kind: "tomatoes", view: 2, x: 932, y: 244, w: 80, h: 56 },
{ kind: "cucumbers", view: 2, x: 780, y: 326, w: 80, h: 56 },
{ kind: "potatoes", view: 2, x: 900, y: 326, w: 80, h: 56 },
],
facade: () => facadeBase("#fbe3b8", `${rr(0, 392, 360, 48, 0, "#d9cbb0")}<path d="M30,392 L30,140 Q180,30 330,140 L330,392 L290,392 L290,160 Q180,80 70,160 L70,392Z" fill="#c99a63"/>
        ${txt(180, 128, "שוק הכרמל", 22, "#a3402f")}${doors(70, 170, 220, 222, "#e8413a", "#a3402f")}
        ${Array.from({ length: 6 }, (_, i) => `<path d="M${70 + i * 36.6},170 L${70 + i * 36.6},392" stroke="#fff" stroke-width="6" opacity=".6"/>`).join("")}`),
},
clinic: {
viewNames: ["Плакат 1", "Врач", "Плакат 2"], sky: "#e3f1f7", basket: "🩺", hostName: "Врач",
host: { view: 1, x: 520, y: 148, cfg: M({ hair: "side", hairColor: 5, top: "shirt", topColor: 2, bottomColor: 4, beard: "short", skin: 0 }) },
goodsAt: [376, 40],
bg: () => `${room("#e9f4f8", "#c8d0d8", "#aeb6be")}${rr(0, 200, W, 6, 0, "#7fc0f5", 'opacity=".5"')}
        ${rr(30, 60, 300, 290, 8, "#fff", 'stroke="#7fc0f5" stroke-width="5"')}${txt(180, 86, "גּוּף הָאָדָם", 16, "#3a8ad6")}
        ${rr(750, 60, 300, 290, 8, "#fff", 'stroke="#7fc0f5" stroke-width="5"')}${txt(900, 86, "גּוּף הָאָדָם", 16, "#3a8ad6")}
        ${doorway(360)}${doorway(720)}
        ${rr(380, 90, 80, 100, 4, "#fff", 'stroke="#c8d0d8" stroke-width="3"')}<path d="M420,110 L420,170 M390,140 L450,140" stroke="#e8413a" stroke-width="14"/>
        ${rr(380, 300, 180, 12, 3, "#e9e1d2")}${rr(384, 312, 172, 70, 2, "#aeb6be")}<path d="M410,300 Q400,270 420,262 Q440,256 446,280" stroke="#3b4352" stroke-width="4" fill="none"/><circle cx="446" cy="284" r="6" fill="#aeb6be"/>
        ${rr(480, 270, 50, 30, 3, "#fff", 'stroke="#c8d0d8"')}`,
spots: [
{ kind: "head", view: 0, x: 60, y: 100, w: 110, h: 110 },
{ kind: "ear", view: 0, x: 190, y: 100, w: 110, h: 110 },
{ kind: "eye", view: 0, x: 60, y: 226, w: 110, h: 110 },
{ kind: "nose", view: 0, x: 190, y: 226, w: 110, h: 110 },
{ kind: "throat", view: 2, x: 768, y: 100, w: 82, h: 82 },
{ kind: "belly", view: 2, x: 856, y: 100, w: 82, h: 82 },
{ kind: "back", view: 2, x: 944, y: 100, w: 82, h: 82 },
{ kind: "hand", view: 2, x: 812, y: 210, w: 82, h: 82 },
{ kind: "leg", view: 2, x: 900, y: 210, w: 82, h: 82 },
],
facade: () => facadeBase("#e3f1f7", `${rr(0, 100, 360, 300, 0, "#fff")}${rr(0, 392, 360, 48, 0, "#c8d0d8")}${rr(60, 50, 240, 50, 8, "#3a8ad6")}${txt(180, 84, "מרפאה", 26, "#fff")}
        ${rr(160, 120, 40, 40, 4, "#fff", 'stroke="#e8413a" stroke-width="3"')}<path d="M180,126 L180,154 M166,140 L194,140" stroke="#e8413a" stroke-width="8"/>${glassDoors(110, 172, 140, 220)}`),
},
office: {
viewNames: ["Твоё место", "Начальник", "Принтер"], sky: "#e6edf5", basket: "💼", hostName: "Начальник",
host: { view: 1, x: 486, y: 148, cfg: M({ hair: "slick", hairColor: 0, top: "shirt", topColor: 0, bottomColor: 2, skin: 1 }) },
goodsAt: [376, 40],
bg: () => `${room("#eef2f6", "#9aa3ad", "#7b8592")}${rr(0, 230, W, 4, 0, "#c8d0d8")}
        ${rr(30, 60, 140, 90, 4, "#bfe0f5", 'stroke="#aeb6be" stroke-width="5"')}${rr(98, 60, 4, 90, 0, "#aeb6be")}
        ${rr(380, 70, 180, 110, 4, "#fff", 'stroke="#aeb6be" stroke-width="5"')}<path d="M400,150 L440,120 L470,135 L520,90" stroke="#3cae5c" stroke-width="5" fill="none"/>${txt(470, 98, "10:00", 14, "#e8413a")}
        ${doorway(360)}${doorway(720)}
        ${rr(750, 300, 140, 82, 3, "#c8d0d8")}${rr(746, 292, 148, 10, 3, "#e9e1d2")}${rr(900, 330, 70, 52, 3, "#a87442")}${rr(896, 322, 78, 10, 3, "#c99a63")}
        ${rr(770, 80, 230, 120, 4, "#fff", 'stroke="#aeb6be" stroke-width="5"')}${txt(885, 150, "Hirbis Tech", 22, "#3a8ad6")}`,
spots: [
{ kind: "plant", view: 0, x: 12, y: 300, w: 44, h: 84 },
{ kind: "desk", view: 0, x: 60, y: 296, w: 200, h: 90 },
{ kind: "computer", view: 0, x: 120, y: 222, w: 90, h: 76 },
{ kind: "lamp2", view: 0, x: 70, y: 240, w: 34, h: 56 },
{ kind: "chair", view: 0, x: 266, y: 284, w: 60, h: 100 },
{ kind: "clock", view: 1, x: 620, y: 70, w: 50, h: 50 },
{ kind: "printer", view: 2, x: 770, y: 222, w: 100, h: 74 },
{ kind: "phone", view: 2, x: 908, y: 288, w: 56, h: 38 },
{ kind: "cooler", view: 2, x: 985, y: 232, w: 46, h: 150 },
],
facade: () => facadeBase("#e6edf5", `${rr(20, 40, 320, 360, 4, "#9fb6cc")}${Array.from({ length: 5 }, (_, r) => Array.from({ length: 4 }, (_, c) => rr(34 + c * 76, 52 + r * 46, 64, 36, 2, "#dff1ff")).join("")).join("")}
        ${rr(0, 392, 360, 48, 0, "#aeb6be")}${rr(100, 250, 160, 142, 4, "#5b6470")}${glassDoors(110, 260, 140, 132)}${rr(110, 226, 140, 22, 4, "#3a8ad6")}${txt(180, 243, "משרד", 15, "#fff")}`),
},
bank: {
viewNames: ["Почта", "Окошко", "Стол"], sky: "#e9eef3", basket: "📋", hostName: "Служащая",
host: { view: 1, x: 486, y: 126, cfg: F({ hair: "bob", hairColor: 0, top: "blouse", topColor: 0, bottom: "skirt", bottomColor: 2, skin: 2 }) },
goodsAt: [376, 40],
bg: () => `${room("#eef0e8", "#c9c0b0", "#b3a890")}
        ${rr(10, 290, 340, 92, 3, "#e8413a")}${rr(6, 282, 348, 12, 3, "#e9e1d2")}${txt(180, 340, "דואר ישראל", 18, "#fff")}${rr(40, 60, 280, 60, 6, "#e8413a")}${txt(180, 100, "📮 דואר", 24, "#fff")}
        ${rr(372, 40, 336, 40, 4, "#2f6fb2")}${txt(540, 68, "🏦 בנק", 22, "#fff")}${rr(380, 90, 320, 170, 4, "#dff1ff", 'opacity=".6" stroke="#aeb6be" stroke-width="4"')}
        ${rr(760, 318, 280, 12, 3, "#e9e1d2")}${rr(766, 330, 268, 52, 2, "#a87442")}`,
front: () => `${rr(370, 260, 340, 14, 3, "#e9e1d2")}${rr(374, 274, 332, 118, 3, "#2f6fb2")}${rr(470, 290, 140, 34, 4, "#fff", 'opacity=".3"')}${txt(540, 314, "קופה 3", 16, "#fff")}`,
spots: [
{ kind: "envelope", view: 0, x: 48, y: 236, w: 70, h: 46 },
{ kind: "stamp", view: 0, x: 128, y: 220, w: 50, h: 62 },
{ kind: "parcel", view: 0, x: 188, y: 220, w: 70, h: 62 },
{ kind: "mailbox", view: 0, x: 266, y: 164, w: 46, h: 116 },
{ kind: "form", view: 2, x: 770, y: 226, w: 70, h: 92 },
{ kind: "calculator", view: 2, x: 856, y: 236, w: 52, h: 66 },
{ kind: "pen", view: 2, x: 846, y: 302, w: 84, h: 18 },
{ kind: "passport", view: 2, x: 946, y: 238, w: 62, h: 80 },
],
facade: () => facadeBase("#e9eef3", `${rr(0, 392, 360, 48, 0, "#c9c0b0")}<path d="M10,120 L180,50 L350,120Z" fill="#e9e1d2"/>${rr(10, 120, 340, 272, 0, "#f4f0e8")}
        ${[30, 290].map(x => rr(x, 140, 40, 252, 4, "#e9e1d2")).join("")}${txt(180, 108, "בנק", 26, "#2f6fb2")}${rr(110, 150, 140, 30, 4, "#2f6fb2")}${txt(180, 171, "בנק · דואר", 14, "#fff")}
        ${glassDoors(110, 200, 140, 192)}`),
},
});
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== art2.js ===== */
try {
(function () {
if (!window.PLACE_KIT) return;
const { ART } = window.PLACE_KIT;
const rr = (x, y, w, h, r, f, extra) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${extra || ""}/>`;
const txt = (x, y, s, size, f) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${f}" font-family="Arial, sans-serif">${s}</text>`;
const sh = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity=".13"/>`;
const frame = (inner) => `${rr(0, 0, 110, 110, 6, "#fff", 'stroke="#c8d0d8" stroke-width="4"')}${inner}`;
const SK = "#f2c7a3", SKD = "#d99d72", SKL = "#f8dcc3";
Object.assign(ART, {
croissant: { vb: [80, 46], svg: () => `<defs><linearGradient id="a2cr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7c46a"/><stop offset=".55" stop-color="#d98a2b"/><stop offset="1" stop-color="#a5581a"/></linearGradient></defs>
      ${sh(40, 42, 34, 4)}
      <path d="M4,34 Q2,26 10,24 Q14,30 20,31Z" fill="url(#a2cr)"/><path d="M76,34 Q78,26 70,24 Q66,30 60,31Z" fill="url(#a2cr)"/>
      <path d="M10,24 Q12,14 22,13 Q26,24 24,33 Q16,33 10,24Z" fill="url(#a2cr)" stroke="#9a5418" stroke-width=".8"/>
      <path d="M70,24 Q68,14 58,13 Q54,24 56,33 Q64,33 70,24Z" fill="url(#a2cr)" stroke="#9a5418" stroke-width=".8"/>
      <path d="M22,13 Q30,5 40,5 Q50,5 58,13 Q56,26 56,34 Q40,38 24,34 Q24,26 22,13Z" fill="url(#a2cr)" stroke="#9a5418" stroke-width=".8"/>
      <path d="M31,9 Q33,22 32,35 M49,9 Q47,22 48,35" stroke="#a5581a" stroke-width="1.2" fill="none" opacity=".7"/>
      <ellipse cx="38" cy="11" rx="9" ry="2.6" fill="#fff" opacity=".45"/><ellipse cx="17" cy="19" rx="3" ry="1.4" fill="#fff" opacity=".4"/><ellipse cx="63" cy="19" rx="3" ry="1.4" fill="#fff" opacity=".35"/>
      ${[[28, 20], [44, 17], [52, 24], [36, 27], [18, 27]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".8" fill="#fff4d6" opacity=".7"/>`).join("")}` },
sandwich: { vb: [86, 46], svg: () => `<defs><linearGradient id="a2sw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9a95a"/><stop offset="1" stop-color="#b8702c"/></linearGradient></defs>
      ${sh(43, 43, 38, 3.5)}
      <path d="M6,30 Q4,40 14,41 L72,41 Q82,40 80,30Z" fill="url(#a2sw)"/>
      <path d="M5,27 Q14,33 22,27 T40,27 T58,27 T76,27 L81,28 L80,31 L6,31Z" fill="#5fae4c"/>
      <path d="M8,24 L30,24 L28,29 L10,29Z" fill="#ffcf3f"/><path d="M30,24 L50,23 L52,28 L32,29Z" fill="#f2a0a0"/>
      ${[[56, 25], [70, 25]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="3.4" fill="#e5484d"/><ellipse cx="${x}" cy="${y - .6}" rx="5.4" ry="1.8" fill="#ff7a6e"/><circle cx="${x - 2}" cy="${y - .6}" r=".7" fill="#ffe08a"/><circle cx="${x + 2}" cy="${y - .4}" r=".7" fill="#ffe08a"/>`).join("")}
      <path d="M6,23 Q4,8 26,6 L62,6 Q82,8 80,23 Q80,25 76,25 L10,25 Q6,25 6,23Z" fill="url(#a2sw)"/>
      ${[[22, 13], [38, 10], [54, 12], [68, 15]].map(([x, y]) => `<path d="M${x - 5},${y + 3} Q${x},${y - 2} ${x + 5},${y + 3}" stroke="#8a4f1c" stroke-width="1.6" fill="none" opacity=".7"/>`).join("")}
      <ellipse cx="34" cy="9" rx="14" ry="2" fill="#fff" opacity=".35"/>
      ${[[18, 10], [30, 8], [46, 9], [60, 10], [72, 14]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1" ry=".6" fill="#fff6dc"/>`).join("")}` },
shakshuka: { vb: [110, 80], svg: () => `<defs><radialGradient id="a2ss" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#e8452f"/><stop offset=".7" stop-color="#c22d1f"/><stop offset="1" stop-color="#8f1d14"/></radialGradient>
      <radialGradient id="a2yk" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffd23a"/><stop offset="1" stop-color="#f29a12"/></radialGradient></defs>
      ${sh(52, 72, 46, 6)}<path d="M92,40 L108,34 Q111,33 110,37 L95,47Z" fill="#2b2f3a"/>
      <ellipse cx="50" cy="42" rx="44" ry="30" fill="#2f3440"/><ellipse cx="50" cy="40" rx="40" ry="26" fill="#3b4150"/><ellipse cx="50" cy="41" rx="36" ry="23" fill="url(#a2ss)"/>
      ${[[26, 32], [70, 30], [36, 56], [64, 54], [48, 26], [80, 44], [20, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#a51f14" opacity=".6"/>`).join("")}
      ${[[34, 38], [62, 36], [50, 52]].map(([x, y]) => `<path d="M${x - 11},${y} Q${x - 10},${y - 9} ${x},${y - 9} Q${x + 12},${y - 8} ${x + 11},${y + 1} Q${x + 9},${y + 8} ${x},${y + 8} Q${x - 10},${y + 7} ${x - 11},${y}Z" fill="#fffaf0"/>
        <circle cx="${x + 1}" cy="${y - 1}" r="5" fill="url(#a2yk)"/><ellipse cx="${x - .5}" cy="${y - 2.8}" rx="1.8" ry="1.1" fill="#fff" opacity=".7"/>`).join("")}
      ${[[22, 40], [46, 30], [76, 38], [58, 60], [40, 62], [74, 52], [28, 52]].map(([x, y], i) => `<path d="M${x},${y} l3,-2 l1,3Z" fill="${i % 2 ? "#3cae5c" : "#2e8b47"}"/>`).join("")}
      <ellipse cx="34" cy="22" rx="14" ry="3" fill="#fff" opacity=".12"/>` },
icecream: { vb: [44, 80], svg: () => `<defs><linearGradient id="a2cn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c98a45"/><stop offset=".5" stop-color="#e7b26b"/><stop offset="1" stop-color="#b57534"/></linearGradient></defs>
      <path d="M8,40 L22,78 L36,40Z" fill="url(#a2cn)"/>
      <clipPath id="a2cc"><path d="M8,40 L22,78 L36,40Z"/></clipPath><g clip-path="url(#a2cc)" stroke="#9a6127" stroke-width="1" opacity=".75">
        ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${2 + i * 7},38 L${22 + i * 7},80"/><path d="M${42 - i * 7},38 L${22 - i * 7},80"/>`).join("")}</g>
      <circle cx="22" cy="24" r="12" fill="#ffd9e4"/><circle cx="22" cy="24" r="12" fill="#ff9bb8" opacity=".55"/>
      <path d="M8,40 Q8,30 16,31 Q22,28 28,31 Q36,30 36,40 Q32,44 28,40 Q26,46 22,42 Q18,46 15,41 Q11,44 8,40Z" fill="#fff6e3"/>
      <path d="M27,41 Q28,48 26,50 Q24,48 25,42Z" fill="#fff6e3"/>
      <ellipse cx="17" cy="18" rx="4" ry="2.4" fill="#fff" opacity=".6"/><ellipse cx="14" cy="34" rx="3" ry="1.4" fill="#fff" opacity=".7"/>
      ${[[18, 14, "#3a8ad6"], [26, 18, "#3cae5c"], [21, 28, "#ffcf3f"], [29, 26, "#e5484d"], [14, 24, "#b57be0"]].map(([x, y, c], i) => `<rect x="${x}" y="${y}" width="3.4" height="1.2" rx=".6" fill="${c}" transform="rotate(${i * 40} ${x} ${y})"/>`).join("")}` },
watermelon: { vb: [110, 70], svg: () => `<defs><linearGradient id="a2wm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4b5c"/><stop offset="1" stop-color="#e02c45"/></linearGradient></defs>
      ${sh(55, 66, 50, 4)}
      <path d="M4,26 A38,38 0 0 0 80,26Z" fill="#2e7d32"/><path d="M8,26 A34,34 0 0 0 76,26Z" fill="#8bd17c"/><path d="M11,26 A31,31 0 0 0 73,26Z" fill="#f4fbe8"/><path d="M14,26 A28,28 0 0 0 70,26Z" fill="url(#a2wm)"/>
      ${[[24, 34], [34, 42], [42, 30], [50, 42], [60, 34], [42, 48], [30, 32]].map(([x, y]) => `<path d="M${x},${y} q1.6,2.6 0,4.4 q-1.6,-1.8 0,-4.4Z" fill="#2b1d16"/>`).join("")}
      <path d="M4,26 L80,26" stroke="#e02c45" stroke-width="1"/><ellipse cx="34" cy="29" rx="14" ry="2" fill="#fff" opacity=".3"/>
      <g transform="translate(82 18) rotate(18)"><path d="M0,0 L26,0 L13,40Z" fill="url(#a2wm)"/><path d="M-1,-3 L27,-3 L26,0 L0,0Z" fill="#8bd17c"/><path d="M-1,-6 L27,-6 L27,-3 L-1,-3Z" fill="#2e7d32"/>
        ${[[8, 8], [17, 9], [12, 18]].map(([x, y]) => `<path d="M${x},${y} q1.4,2.2 0,3.8 q-1.4,-1.6 0,-3.8Z" fill="#2b1d16"/>`).join("")}</g>` },
cake: { vb: [80, 60], svg: () => `<defs><linearGradient id="a2ck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7d79c"/><stop offset="1" stop-color="#d9a25a"/></linearGradient></defs>
      <ellipse cx="40" cy="54" rx="38" ry="5" fill="#fff" stroke="#d6dde6" stroke-width="1.4"/>
      <rect x="10" y="28" width="60" height="24" rx="3" fill="url(#a2ck)"/>
      <rect x="10" y="38" width="60" height="4" fill="#fff6ea"/><rect x="10" y="39.2" width="60" height="1.6" fill="#ff8fab" opacity=".7"/>
      <path d="M8,26 Q8,18 18,18 L62,18 Q72,18 72,26 L72,30 Q68,35 65,30 Q62,37 58,30 Q54,34 50,30 Q46,38 42,30 Q38,34 34,30 Q30,37 26,30 Q22,34 18,30 Q14,36 11,30 Q8,32 8,30Z" fill="#ff8fab"/>
      <ellipse cx="40" cy="20" rx="30" ry="3" fill="#ffb3c6"/><ellipse cx="26" cy="21" rx="8" ry="1.2" fill="#fff" opacity=".6"/>
      ${[[24, 14], [40, 12], [56, 14]].map(([x, y]) => `<path d="M${x - 5},${y} Q${x},${y - 5} ${x + 5},${y} Q${x + 4},${y + 7} ${x},${y + 8} Q${x - 4},${y + 7} ${x - 5},${y}Z" fill="#e5484d"/><path d="M${x - 3},${y - 1} L${x},${y - 4} L${x + 3},${y - 1}" stroke="#3cae5c" stroke-width="2" fill="none" stroke-linecap="round"/>
        <circle cx="${x - 1.5}" cy="${y + 2}" r=".6" fill="#ffe08a"/><circle cx="${x + 1.5}" cy="${y + 4}" r=".6" fill="#ffe08a"/>`).join("")}
      ${[[16, 46], [30, 48], [52, 46], [64, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9" fill="#b5762e" opacity=".6"/>`).join("")}` },
sink: { vb: [90, 60], svg: () => `<defs><linearGradient id="a2sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d98a4"/><stop offset="1" stop-color="#d9e0e7"/></linearGradient>
      <linearGradient id="a2ch" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa4ae"/><stop offset=".5" stop-color="#f4f7fa"/><stop offset="1" stop-color="#8d98a4"/></linearGradient></defs>
      <rect x="0" y="24" width="90" height="36" rx="2" fill="#efe7da"/><rect x="0" y="24" width="90" height="4" fill="#fff" opacity=".6"/>
      <rect x="11" y="31" width="68" height="23" rx="7" fill="#b7c1cb"/><rect x="14" y="33" width="62" height="19" rx="6" fill="url(#a2sk)"/>
      <circle cx="45" cy="45" r="2.4" fill="#5b6470"/><path d="M18,36 Q30,34 44,35" stroke="#fff" stroke-width="1.6" opacity=".7" fill="none"/>
      <rect x="42" y="18" width="6" height="14" rx="2" fill="url(#a2ch)"/><path d="M45,20 Q45,4 58,4 Q66,4 66,14" stroke="url(#a2ch)" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="62" y="13" width="8" height="4" rx="2" fill="#8d98a4"/>
      <rect x="30" y="21" width="9" height="4" rx="2" fill="#4a90d9"/><rect x="51" y="21" width="9" height="4" rx="2" fill="#e5484d"/>
      <path d="M66,18 Q65,24 66,30" stroke="#8fc5f2" stroke-width="1.6" opacity=".7" fill="none"/>` },
ticket: { vb: [80, 52], svg: () => `<defs><linearGradient id="a2rk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f6fbf"/><stop offset=".6" stop-color="#2aa2b8"/><stop offset="1" stop-color="#39b56a"/></linearGradient></defs>
      ${sh(40, 49, 34, 3)}<rect x="2" y="4" width="76" height="44" rx="6" fill="url(#a2rk)"/>
      <path d="M2,34 Q30,22 78,30 L78,42 Q78,48 72,48 L8,48 Q2,48 2,42Z" fill="#fff" opacity=".18"/>
      <rect x="9" y="17" width="13" height="10" rx="2" fill="#f2c94c"/><path d="M9,22 L22,22 M15.5,17 L15.5,27" stroke="#c99a1e" stroke-width=".8"/>
      <path d="M27,18 Q30,22 27,26 M31,16 Q36,22 31,28" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      ${txt(58, 17, "רַב־קַו", 10, "#fff")}
      <g transform="translate(50 24)"><rect x="0" y="0" width="16" height="11" rx="2.5" fill="#fff"/><rect x="2" y="2" width="12" height="4" rx="1" fill="#2aa2b8"/><circle cx="4" cy="11" r="1.6" fill="#1f2a37"/><circle cx="12" cy="11" r="1.6" fill="#1f2a37"/></g>
      <text x="9" y="43" font-size="5.5" fill="#fff" font-family="Arial" opacity=".85">0123 4567 89</text>` },
});
const BAL = {
A: () => `<rect x="0" y="0" width="112" height="300" rx="3" fill="#f4f0e8"/><rect x="8" y="8" width="96" height="190" fill="#a9dcf7"/>
      <circle cx="80" cy="40" r="13" fill="#ffd54f"/><path d="M8,118 Q30,100 52,114 Q74,98 104,112 L104,198 L8,198Z" fill="#cfe9c4"/>
      <rect x="18" y="128" width="16" height="70" fill="#e9dcc6"/><rect x="40" y="110" width="22" height="88" fill="#f2e6d0"/><rect x="70" y="122" width="18" height="76" fill="#dccbb0"/>
      ${[[22, 136], [28, 150], [44, 120], [52, 136], [44, 152], [74, 132], [80, 150]].map(([x, y]) => rr(x, y, 4, 6, 1, "#9fc8e4")).join("")}
      <rect x="54" y="8" width="4" height="190" fill="#e6dfd2"/><rect x="8" y="196" width="96" height="104" fill="#d8cfbf"/>
      <rect x="4" y="194" width="104" height="6" rx="2" fill="#4a5361"/>${[14, 26, 38, 50, 62, 74, 86, 98].map(x => rr(x, 200, 3, 60, 1, "#4a5361")).join("")}<rect x="4" y="258" width="104" height="5" rx="2" fill="#4a5361"/>
      <rect x="76" y="232" width="20" height="26" rx="3" fill="#c96f3b"/><path d="M86,232 Q76,212 80,200 M86,232 Q90,210 98,204 M86,232 Q84,216 88,206" stroke="#3cae5c" stroke-width="5" fill="none" stroke-linecap="round"/>`,
B: () => `<rect x="0" y="0" width="112" height="300" rx="3" fill="#efe6d6"/><path d="M8,60 Q8,8 56,8 Q104,8 104,60 L104,300 L8,300Z" fill="#a9dcf7"/>
      <path d="M8,60 Q8,8 56,8 Q104,8 104,60" stroke="#fff" stroke-width="6" fill="none"/><rect x="53" y="10" width="6" height="290" fill="#fff"/><rect x="8" y="150" width="96" height="5" fill="#fff"/>
      <circle cx="34" cy="50" r="11" fill="#ffd54f"/><path d="M8,170 Q56,150 104,170 L104,300 L8,300Z" fill="#7fb8e0" opacity=".5"/>
      <path d="M4,214 L108,214" stroke="#2b2f3a" stroke-width="4"/>${[12, 28, 44, 60, 76, 92].map(x => `<path d="M${x},214 L${x},268 M${x + 8},214 Q${x + 8},236 ${x + 2},240 Q${x + 8},244 ${x + 8},268" stroke="#2b2f3a" stroke-width="2.4" fill="none"/>`).join("")}<path d="M4,268 L108,268" stroke="#2b2f3a" stroke-width="4"/>
      <path d="M20,214 Q26,196 34,200 Q30,188 40,190 Q46,182 52,192 Q60,188 58,200 Q66,198 66,210" fill="#e5484d" opacity=".85"/><path d="M20,214 Q40,206 66,212" stroke="#3cae5c" stroke-width="3" fill="none"/>`,
C: () => `<rect x="0" y="0" width="112" height="300" rx="3" fill="#e9eef2"/><rect x="6" y="6" width="100" height="294" fill="#bfe3f7"/>
      <path d="M6,170 L106,170 L106,300 L6,300Z" fill="#7fc8e8"/><path d="M6,176 Q30,170 56,176 T106,176" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>
      <path d="M78,170 L80,90" stroke="#8a5a36" stroke-width="5"/>${[-60, -25, 10, 45, 80].map(a => `<path d="M80,90 Q${80 + 26 * Math.cos(a * Math.PI / 180)},${82 + 16 * Math.sin(a * Math.PI / 180)} ${80 + 34 * Math.cos(a * Math.PI / 180)},${96 + 20 * Math.sin(a * Math.PI / 180)}" stroke="#3cae5c" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")}
      <rect x="54" y="6" width="5" height="294" fill="#cfd8e0"/><rect x="6" y="6" width="100" height="294" fill="#fff" opacity=".12"/>
      <rect x="6" y="210" width="100" height="58" fill="#dff1ff" opacity=".55" stroke="#9fb3c4" stroke-width="2"/><rect x="2" y="206" width="108" height="6" rx="2" fill="#9fb3c4"/>
      <path d="M14,30 L40,30 M18,40 L34,40" stroke="#fff" stroke-width="3" opacity=".8"/>`,
};
window.BALCONY_VARIANTS = BAL;
let balV = "A"; try { balV = localStorage.getItem("hirbis_balcony") || "A"; } catch (e) {}
ART.balcony = { vb: [112, 300], svg: () => (BAL[balV] || BAL.A)() };
Object.assign(ART, {
hand: { vb: [110, 110], svg: () => frame(`<defs><linearGradient id="a2hd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8d5b8"/><stop offset=".6" stop-color="#eebc95"/><stop offset="1" stop-color="#d9996f"/></linearGradient>
        <radialGradient id="a2pl" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#f6cfae"/><stop offset="1" stop-color="#e3a77e"/></radialGradient></defs>
      <rect x="44" y="84" width="24" height="18" fill="url(#a2hd)"/>
      <rect x="27.5" y="30" width="11" height="31" rx="5.5" fill="url(#a2hd)" stroke="#c98a60" stroke-width="1.1" transform="rotate(-12 33 45)"/>
      <rect x="39" y="17" width="12.4" height="40" rx="6.2" fill="url(#a2hd)" stroke="#c98a60" stroke-width="1.1" transform="rotate(-4 45 37)"/>
      <rect x="52.4" y="12" width="13" height="44" rx="6.5" fill="url(#a2hd)" stroke="#c98a60" stroke-width="1.1"/>
      <rect x="66" y="17" width="12.4" height="40" rx="6.2" fill="url(#a2hd)" stroke="#c98a60" stroke-width="1.1" transform="rotate(5 72 37)"/>
      <rect x="80" y="40" width="13" height="40" rx="6.5" fill="url(#a2hd)" stroke="#c98a60" stroke-width="1.1" transform="rotate(34 86 68)"/><path d="M93,46 Q96,44 97,47" stroke="#c98a60" stroke-width=".9" fill="none" opacity=".7"/>
      <path d="M30,54 Q30,48 40,48 L78,49 Q84,50 84,58 Q85,72 78,82 Q72,92 56,92 Q40,92 34,82 Q28,70 30,54Z" fill="url(#a2pl)" stroke="#c98a60" stroke-width="1.1"/>
      ${[[31.5, 37], [31, 44], [44.2, 26], [44.6, 35], [58.9, 21], [58.9, 31], [73.6, 26], [73, 35]].map(([x, y]) => `<path d="M${x - 3.4},${y} Q${x},${y + 1.6} ${x + 3.4},${y}" stroke="#c98a60" stroke-width=".9" fill="none" opacity=".75"/>`).join("")}
      <path d="M36,60 Q52,58 70,62" stroke="#c98a60" stroke-width="1" fill="none" opacity=".7"/><path d="M40,68 Q54,64 64,70" stroke="#c98a60" stroke-width="1" fill="none" opacity=".6"/>
      <path d="M70,58 Q60,72 64,90" stroke="#c98a60" stroke-width="1" fill="none" opacity=".6"/>
      ${[[32, 34], [45, 22], [59, 17], [73, 22]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.4" fill="#fff" opacity=".35"/>`).join("")}${txt(55, 106, "יָד", 9, "#3a8ad6")}`) },
back: { vb: [110, 110], svg: () => frame(`<path d="M22,98 Q20,58 30,40 Q38,30 46,28 L46,20 Q46,14 55,14 Q64,14 64,20 L64,28 Q72,30 80,40 Q90,58 88,98Z" fill="${SK}" stroke="${SKD}" stroke-width="2"/>
      <path d="M46,22 Q55,26 64,22" stroke="${SKD}" stroke-width="1.6" fill="none"/><path d="M55,32 L55,94" stroke="${SKD}" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M36,46 Q42,60 50,58 M74,46 Q68,60 60,58" stroke="${SKD}" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="55" cy="74" rx="14" ry="10" fill="#e5484d" opacity=".25"/>${txt(55, 106, "גַּב", 9, "#3a8ad6")}`) },
ear: { vb: [110, 110], svg: () => frame(`<path d="M30,40 Q30,16 56,14 Q82,14 84,42 Q86,66 70,80 L62,96 L40,96 L42,82 Q28,70 30,40Z" fill="${SK}" stroke="${SKD}" stroke-width="2"/>
      <path d="M30,40 Q34,18 58,16 Q80,16 82,34 Q70,24 56,26 Q40,28 30,40Z" fill="#5a3a24"/>
      <path d="M58,40 Q72,38 74,54 Q75,68 64,72 Q60,80 54,76 Q51,72 56,67 Q63,63 62,54 Q61,47 56,47 Q52,47 52,52" fill="${SKL}" stroke="${SKD}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M60,46 Q68,48 67,58" stroke="${SKD}" stroke-width="1.8" fill="none"/><circle cx="40" cy="50" r="2.4" fill="#2b2f3a"/>
      <path d="M84,50 Q92,52 92,58 M88,44 Q98,48 98,60" stroke="#3a8ad6" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>${txt(55, 106, "אוֹזֶן", 9, "#3a8ad6")}`) },
throat: { vb: [110, 110], svg: () => frame(`<path d="M30,10 Q30,4 40,4 L70,4 Q80,4 80,10 L80,30 Q80,44 66,48 L44,48 Q30,44 30,30Z" fill="${SK}" stroke="${SKD}" stroke-width="2"/>
      <path d="M46,30 Q55,36 64,30" stroke="#b5562f" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M44,46 L44,72 Q55,78 66,72 L66,46" fill="${SK}" stroke="${SKD}" stroke-width="2"/>
      <path d="M20,98 Q22,76 44,70 Q55,76 66,70 Q88,76 90,98Z" fill="#3a8ad6"/>
      <ellipse cx="55" cy="58" rx="8" ry="9" fill="#e5484d" opacity=".55"/><ellipse cx="55" cy="58" rx="4" ry="5" fill="#e5484d" opacity=".55"/>
      <path d="M70,54 L80,50 M70,60 L82,60 M70,66 L80,70" stroke="#e5484d" stroke-width="2" stroke-linecap="round"/>${txt(55, 106, "גָּרוֹן", 9, "#3a8ad6")}`) },
leg: { vb: [110, 110], svg: () => frame(`<defs><linearGradient id="a2lg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9996f"/><stop offset=".45" stop-color="#f6cfae"/><stop offset="1" stop-color="#e0a479"/></linearGradient></defs>
      <path d="M38,6 L66,6 L66,16 L38,16Z" fill="#3a6ea8"/><path d="M38,15 L66,15" stroke="#2a5688" stroke-width="2"/>
      <path d="M40,16 Q36,30 40,44 Q43,56 44,66 L44,72 Q42,80 36,82 Q30,86 32,90 Q34,94 44,94 L86,94 Q96,94 95,88 Q94,83 86,82 Q72,80 64,74 L62,66 Q62,52 66,40 Q68,26 64,16Z" fill="url(#a2lg)" stroke="#c98a60" stroke-width="1.2"/>
      <path d="M46,28 Q42,40 46,52" stroke="#c98a60" stroke-width="1" fill="none" opacity=".55"/><ellipse cx="60" cy="72" rx="3.2" ry="2.4" fill="#e3a77e"/>
      <path d="M64,82 Q70,84 74,82" stroke="#c98a60" stroke-width="1" fill="none" opacity=".6"/>
      ${[[89, 88, 4.2], [82.5, 89.5, 3.2], [77, 90.5, 2.8], [72, 91, 2.5], [67.5, 91.5, 2.2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f2c39d" stroke="#c98a60" stroke-width=".8"/>`).join("")}
      <path d="M86.5,85.5 Q89,84.5 91,86" stroke="#fff" stroke-width="1.2" fill="none" opacity=".8"/><ellipse cx="38" cy="90" rx="4" ry="2" fill="#e3a77e" opacity=".7"/>
      <ellipse cx="50" cy="30" rx="3" ry="9" fill="#fff" opacity=".22"/>${txt(55, 106, "רֶגֶל", 9, "#3a8ad6")}`) },
belly: { vb: [110, 110], svg: () => frame(`<defs><radialGradient id="a2bl" cx=".5" cy=".5" r=".62"><stop offset="0" stop-color="#f7d2b2"/><stop offset=".7" stop-color="#eab58c"/><stop offset="1" stop-color="#cf8f63"/></radialGradient></defs>
      <path d="M26,18 Q54,10 84,18 L84,28 Q54,22 26,28Z" fill="#3a8ad6"/><path d="M26,26 Q54,20 84,26" stroke="#2f74bd" stroke-width="2" fill="none"/>
      <path d="M27,26 Q55,20 83,26 Q90,46 86,66 Q84,80 80,88 L30,88 Q26,80 24,66 Q20,46 27,26Z" fill="url(#a2bl)" stroke="#c98a60" stroke-width="1.2"/>
      <path d="M55,30 L55,50" stroke="#d29a70" stroke-width="1.2" opacity=".5"/><path d="M40,40 Q46,44 52,42 M70,40 Q64,44 58,42" stroke="#d29a70" stroke-width="1.1" fill="none" opacity=".45"/>
      <ellipse cx="55" cy="60" rx="2.6" ry="3.6" fill="#b5764c"/><path d="M52.6,58.6 Q55,56.4 57.4,58.6" stroke="#9a5f3a" stroke-width="1" fill="none"/>
      <ellipse cx="44" cy="52" rx="8" ry="12" fill="#fff" opacity=".14"/>
      <path d="M28,84 Q55,90 82,84 L82,96 L28,96Z" fill="#2b3a52"/><path d="M28,85 Q55,91 82,85" stroke="#4a5d7a" stroke-width="2.4" fill="none"/>${txt(55, 106, "בֶּטֶן", 9, "#3a8ad6")}`) },
});
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== art3.js ===== */
try {
(function () {
const rg = (id, stops, cx, cy, r) => `<radialGradient id="${id}" cx="${cx || .35}" cy="${cy || .3}" r="${r || .75}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</radialGradient>`;
const lg = (id, stops, x2, y2) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2 == null ? 1 : x2}" y2="${y2 == null ? 1 : y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;
const shadow = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx * .16}" fill="#000" opacity=".14"/>`;
const SKIN = [[0, "#ffe2bf"], [.55, "#f8bf86"], [1, "#e0955a"]];
const EMO = {
hand: () => `<defs><linearGradient id="emHF" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e39a5e"/><stop offset=".3" stop-color="#fbcf9f"/><stop offset=".6" stop-color="#ffd9ae"/><stop offset="1" stop-color="#d98f54"/></linearGradient><radialGradient id="emHP" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#ffdcb4"/><stop offset=".6" stop-color="#f6bd86"/><stop offset="1" stop-color="#dd955c"/></radialGradient><linearGradient id="emHT" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8a265"/><stop offset=".45" stop-color="#ffd6a8"/><stop offset="1" stop-color="#d98d52"/></linearGradient></defs><ellipse cx="50" cy="98" rx="20" ry="2.4" fill="#000" opacity=".12"/>
   <g transform="rotate(34 70 84)"><path d="M64,86 L64,61 A6.5,6.5 0 0 1 77,61 L77,88Z" fill="url(#emHT)" stroke="#c97f45" stroke-width=".7" stroke-opacity=".55"/><path d="M65.5,72 Q70.5,74 75.5,72" stroke="#c97f45" stroke-width=".8" fill="none" opacity=".6"/><ellipse cx="69.5" cy="61" rx="2" ry="3" fill="#fff" opacity=".45"/></g>
   <g transform="rotate(-9 35 58)"><path d="M30,58 L30.7,30.3 A4.3,4.3 0 0 1 39.3,30.3 L40,58Z" fill="url(#emHF)" stroke="#c97f45" stroke-width=".7" stroke-opacity=".55"/>
    <path d="M32.08672,37.519999999999996 Q35,39.12 37.91328,37.519999999999996" stroke="#c97f45" stroke-width=".8" fill="none" opacity=".6"/><path d="M31.95232,47.120000000000005 Q35,48.720000000000006 38.04768,47.120000000000005" stroke="#c97f45" stroke-width=".8" fill="none" opacity=".6"/>
    <ellipse cx="33.968" cy="30.73" rx="1.892" ry="3.01" fill="#fff" opacity=".45"/></g><g transform="rotate(-3 45.5 56)"><path d="M40,56 L40.7,17.8 A4.8,4.8 0 0 1 50.3,17.8 L51,56Z" fill="url(#emHF)" stroke="#c97f45" stroke-width=".7" stroke-opacity=".55"/>
    <path d="M42.26672,28.479999999999997 Q45.5,30.08 48.73328,28.479999999999997" stroke="#c97f45" stroke-width=".8" fill="none" opacity=".6"/><path d="M42.13232,41.38 Q45.5,42.980000000000004 48.86768,41.38" stroke="#c97f45" stroke-width=".8" fill="none" opacity=".6"/>
    <ellipse cx="44.348" cy="18.28" rx="2.112" ry="3.36" fill="#fff" opacity=".45"/></g><g transform="rotate(0 56.5 56)"><path d="M50.8,56 L51.5,12 A5,5 0 0 1 61.5,12 L62.2,56Z" fill="url(#emHF)" stroke="#c97f45" stroke-width=".7" stroke-opacity=".55"/>
    <path d="M53.13872,24.64 Q56.5,26.240000000000002 59.86128,24.64" stroke="#c97f45" stroke-width=".8" fill="none" opacity=".6"/><path d="M53.00432,39.34 Q56.5,40.940000000000005 59.99568,39.34" stroke="#c97f45" stroke-width=".8" fill="none" opacity=".6"/>
    <ellipse cx="55.3" cy="12.5" rx="2.2" ry="3.5" fill="#fff" opacity=".45"/></g><g transform="rotate(4 67 57)"><path d="M61.5,57 L62.2,16.8 A4.8,4.8 0 0 1 71.8,16.8 L72.5,57Z" fill="url(#emHF)" stroke="#c97f45" stroke-width=".7" stroke-opacity=".55"/>
    <path d="M63.76672,28.2 Q67,29.8 70.23328,28.2" stroke="#c97f45" stroke-width=".8" fill="none" opacity=".6"/><path d="M63.63232,41.7 Q67,43.300000000000004 70.36768000000001,41.7" stroke="#c97f45" stroke-width=".8" fill="none" opacity=".6"/>
    <ellipse cx="65.848" cy="17.28" rx="2.112" ry="3.36" fill="#fff" opacity=".45"/></g>
   <path d="M30,58 Q31,52 37,53 Q42,50 46,52 Q51,49 56,51 Q61,49 66,51 Q72,51 72,56 L72,64 Q76,70 74,80 Q70,90 62,99 L40,99 Q33,90 31,80 Q28,68 30,58Z" fill="url(#emHP)" stroke="#c97f45" stroke-width=".7" stroke-opacity=".5"/>
   <path d="M34,64 Q46,61 58,66" stroke="#c97f45" stroke-width="1" fill="none" opacity=".55"/><path d="M37,71 Q48,67 62,71" stroke="#c97f45" stroke-width="1" fill="none" opacity=".5"/>
   <path d="M66,62 Q58,74 60,92" stroke="#c97f45" stroke-width="1" fill="none" opacity=".5"/><ellipse cx="66" cy="82" rx="6" ry="9" fill="#e9a46c" opacity=".35"/>
   <ellipse cx="45" cy="70" rx="9" ry="6" fill="#fff" opacity=".18"/>`,
leg: () => `<defs>${lg("emLeg", [[0, "#f6b679"], [.4, "#ffe0bc"], [1, "#df935a"]], 1, 0)}</defs>${shadow(46, 98, 34)}
      <path d="M46,8 C56,0 76,4 76,18 C80,32 76,48 72,60 C70,70 72,79 74,85 C76,94 70,98 62,98 L23,98 C13,98 11,90 17,86 C29,82 37,78 41,70 C42,50 40,30 40,20 C40,14 42,10 46,8Z" fill="url(#emLeg)"/>
      ${[[18, 92, 5.6], [26.5, 94, 4.4], [33.5, 95, 3.8], [39.5, 95.6, 3.4], [45, 96, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f9c690"/><ellipse cx="${x - r * .25}" cy="${y - r * .45}" rx="${r * .5}" ry="${r * .35}" fill="#fff" opacity=".6"/>`).join("")}
      <ellipse cx="65" cy="76" rx="3.4" ry="2.6" fill="#e9a46c"/><path d="M46,16 C48,30 48,48 46,66" stroke="#fff" stroke-width="4" opacity=".35" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="14" rx="7" ry="3" fill="#fff" opacity=".35"/>`,
ear: () => `<defs>${rg("emEar", SKIN, .35, .3, .8)}${rg("emEarIn", [[0, "#f3a678"], [1, "#d8804f"]], .5, .4, .7)}</defs>${shadow(54, 97, 20)}
      <path d="M42,12 C68,4 90,22 86,50 C84,64 74,70 70,80 C66,92 52,97 44,90 C38,85 42,78 46,74 C53,67 61,61 59,49 C57,39 47,37 43,45 C41,50 33,50 32,42 C31,28 34,16 42,12Z" fill="url(#emEar)"/>
      <path d="M48,24 C64,20 76,32 74,48 C72,58 66,62 62,70 C59,76 55,78 52,76 C56,68 64,62 64,50 C64,38 56,32 48,34Z" fill="url(#emEarIn)" opacity=".85"/>
      <path d="M44,18 C60,12 78,22 80,40" stroke="#fff" stroke-width="3.4" opacity=".45" fill="none" stroke-linecap="round"/>
      <ellipse cx="49" cy="88" rx="5" ry="3.4" fill="#ffd2a8" opacity=".9"/>`,
sun: () => `<defs>${rg("emSun", [[0, "#fffbd1"], [.45, "#ffd83a"], [1, "#ff9d1e"]], .4, .38, .7)}${lg("emRay", [[0, "#ffd23a"], [1, "#ff8a1e"]], 0, 1)}</defs>
      <circle cx="50" cy="50" r="44" fill="#ffd23a" opacity=".13"/>
      ${Array.from({ length: 12 }, (_, i) => `<path d="M45,22 Q50,4 55,22 Z" fill="url(#emRay)" transform="rotate(${i * 30} 50 50)"/>`).join("")}
      <circle cx="50" cy="50" r="27" fill="url(#emSun)"/><ellipse cx="41" cy="40" rx="9" ry="6" fill="#fff" opacity=".55" transform="rotate(-30 41 40)"/>`,
strawberry: () => `<defs>${rg("emStr", [[0, "#ff8a8a"], [.5, "#ef2b3c"], [1, "#a80d22"]], .35, .3, .8)}${rg("emLeaf", [[0, "#8ee07a"], [1, "#2f8f3a"]], .4, .3, .8)}</defs>${shadow(50, 97, 24)}
      <path d="M50,94 C28,86 14,64 16,44 C18,31 31,27 50,31 C69,27 82,31 84,44 C86,64 72,86 50,94Z" fill="url(#emStr)"/>
      ${[[32, 46], [44, 44], [56, 44], [68, 46], [26, 58], [38, 57], [50, 56], [62, 57], [74, 58], [32, 69], [44, 69], [56, 69], [68, 69], [40, 80], [52, 81], [62, 78]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.6" ry="2.4" fill="#ffe27a"/><ellipse cx="${x}" cy="${y + 1.3}" rx="1.4" ry=".9" fill="#b3112a" opacity=".45"/>`).join("")}
      <path d="M50,34 L36,26 L44,30 L32,20 L46,26 L44,14 L50,25 L56,14 L54,26 L68,20 L56,30 L64,26 Z" fill="url(#emLeaf)"/><path d="M50,26 Q51,16 56,10" stroke="#3f8f3c" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="34" cy="44" rx="6" ry="9" fill="#fff" opacity=".28" transform="rotate(25 34 44)"/>`,
lemon: () => `<defs>${rg("emLem", [[0, "#fff7a8"], [.5, "#ffde2e"], [1, "#d9a608"]], .38, .32, .8)}</defs>${shadow(50, 88, 34)}
      <path d="M10,52 C8,47 13,44 17,44 C24,28 40,22 52,22 C66,22 80,30 85,44 C89,45 93,48 91,53 C89,57 85,57 83,58 C77,72 64,80 50,80 C36,80 22,72 17,60 C13,59 11,57 10,52Z" fill="url(#emLem)" transform="rotate(-14 50 52)"/>
      ${Array.from({ length: 18 }, (_, i) => `<circle cx="${22 + (i * 37) % 58}" cy="${36 + (i * 17) % 36}" r=".9" fill="#c99a06" opacity=".35"/>`).join("")}
      <ellipse cx="38" cy="38" rx="11" ry="5" fill="#fff" opacity=".55" transform="rotate(-25 38 38)"/>
      <path d="M70,24 C78,12 90,12 94,16 C88,24 78,26 70,24Z" fill="#4caf50"/><path d="M70,24 L90,15" stroke="#2f7d32" stroke-width="1.2"/>`,
pomegranate: () => `<defs>${rg("emPom", [[0, "#ff8f8f"], [.45, "#d8213a"], [1, "#7c0d1c"]], .35, .32, .8)}</defs>${shadow(50, 96, 30)}
      <path d="M42,22 L40,12 L45,16 L50,8 L55,16 L60,12 L58,22Z" fill="#9c1426"/><path d="M42,22 L58,22 L57,27 L43,27Z" fill="#b51a2e"/>
      <circle cx="50" cy="58" r="36" fill="url(#emPom)"/><path d="M28,40 Q38,30 52,28" stroke="#fff" stroke-width="5" opacity=".35" fill="none" stroke-linecap="round"/>
      <ellipse cx="34" cy="46" rx="7" ry="10" fill="#fff" opacity=".22" transform="rotate(30 34 46)"/><path d="M78,70 Q70,86 52,90" stroke="#5a0814" stroke-width="3" opacity=".25" fill="none"/>`,
pepper: () => `<defs>${rg("emPep", [[0, "#ff8a6a"], [.45, "#e82c1c"], [1, "#8f1208"]], .35, .3, .8)}${lg("emStem", [[0, "#7fd16a"], [1, "#2e7d32"]], 1, 1)}</defs>${shadow(50, 96, 28)}
      <path d="M26,34 C30,24 44,24 50,28 C56,24 70,24 74,34 C80,46 78,64 72,78 C68,88 60,94 54,90 C51,94 49,94 46,90 C40,94 32,88 28,78 C22,64 20,46 26,34Z" fill="url(#emPep)"/>
      <path d="M50,30 C48,48 49,70 50,90" stroke="#9a150a" stroke-width="2" opacity=".35" fill="none"/>
      <path d="M38,32 C33,46 33,64 38,80" stroke="#fff" stroke-width="5" opacity=".38" fill="none" stroke-linecap="round"/>
      <path d="M40,28 C44,22 56,22 60,28 C56,30 44,30 40,28Z" fill="#2e7d32"/><path d="M50,26 C50,16 54,10 62,8" stroke="url(#emStem)" stroke-width="5" fill="none" stroke-linecap="round"/>`,
grapes: () => `<defs>${rg("emGr", [[0, "#d7a6ff"], [.45, "#8a3fc8"], [1, "#3f1170"]], .35, .3, .8)}${lg("emGL", [[0, "#8ee07a"], [1, "#2f8f3a"]])}</defs>${shadow(50, 97, 22)}
      <path d="M50,20 C50,12 54,8 60,6" stroke="#6b4a2a" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <path d="M54,16 C64,6 82,8 86,16 C78,24 64,24 54,16Z" fill="url(#emGL)"/><path d="M56,16 L84,14" stroke="#2f7d32" stroke-width="1.2"/>
      ${[[38, 30], [50, 28], [62, 30], [32, 42], [44, 41], [56, 41], [68, 42], [38, 53], [50, 53], [62, 53], [44, 65], [56, 65], [50, 77], [44, 87], [56, 86]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7.6" fill="url(#emGr)"/><ellipse cx="${x - 2.4}" cy="${y - 2.6}" rx="2.2" ry="1.5" fill="#fff" opacity=".6"/>`).join("")}`,
};
window.EMO = EMO;
if (!window.PLACE_KIT) return;
const { ART } = window.PLACE_KIT;
const txt = (x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="9" font-weight="700" fill="#3a8ad6" font-family="Arial, sans-serif">${s}</text>`;
const card = (inner, label) => `<rect x="0" y="0" width="110" height="110" rx="10" fill="#fff" opacity=".001"/><g transform="translate(9 0) scale(.92)">${inner}</g>${txt(55, 106, label)}`;
ART.hand = { vb: [110, 110], svg: () => card(EMO.hand(), "יָד") };
ART.leg = { vb: [110, 110], svg: () => card(EMO.leg(), "רֶגֶל") };
ART.ear = { vb: [110, 110], svg: () => card(EMO.ear(), "אוֹזֶן") };
["strawberry", "lemon", "pomegranate", "pepper", "grapes", "sun"].forEach(k => { ART["emo_" + k] = { vb: [100, 100], svg: EMO[k] }; });
const crate = (w, h) => `<rect x="2" y="${h * .5}" width="${w - 4}" height="${h * .5 - 2}" rx="3" fill="#b07a46"/><rect x="2" y="${h * .5}" width="${w - 4}" height="5" fill="#c99a63"/><path d="M8,${h * .78} L${w - 8},${h * .78}" stroke="#8a5a30" stroke-width="2"/>`;
const pile = (k, n, s, w, h) => Array.from({ length: n }, (_, i) => { const x = 6 + (i % Math.ceil(n / 2)) * ((w - 12 - s) / Math.max(1, Math.ceil(n / 2) - 1)), y = i < Math.ceil(n / 2) ? h * .5 - s * .62 : h * .5 - s * .95; return `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 100 100" overflow="visible">${EMO[k]()}</svg>`; }).reverse().join("");
ART.grapes = { vb: [80, 56], svg: () => `${pile("grapes", 4, 30, 80, 56)}${crate(80, 56)}` };
ART.pomegranate = { vb: [80, 56], svg: () => `${pile("pomegranate", 5, 26, 80, 56)}${crate(80, 56)}` };
ART.lemons = { vb: [80, 56], svg: () => `${pile("lemon", 6, 24, 80, 56)}${crate(80, 56)}` };
ART.pepper = { vb: [80, 56], svg: () => `${pile("pepper", 5, 26, 80, 56)}${crate(80, 56)}` };
ART.strawberries = { vb: [70, 50], svg: () => `<rect x="2" y="25" width="66" height="23" rx="4" fill="#fff" stroke="#c8d0d8" stroke-width="2"/>${pile("strawberry", 6, 20, 70, 50)}<rect x="2" y="36" width="66" height="12" rx="4" fill="#fff" stroke="#c8d0d8" stroke-width="2"/>` };
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== icons.js ===== */
try {
(function () {
const C = { ink: "#2b2f3a", blue: "#3a8ad6", sky: "#8fc5f2", green: "#3cae5c", red: "#e5484d", orange: "#ff8a35",
yellow: "#ffcf3f", skin: "#f2c7a3", skinD: "#d99d72", brown: "#8a5a35", gray: "#c7ced8", white: "#fff" };
const SH = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx * .18}" fill="#000" opacity=".12"/>`;
const HL = (x, y, rx, ry, o) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${o || .45}"/>`;
const svg = (inner, vb) => `<svg viewBox="${vb || "0 0 48 48"}" width="100%" height="100%" overflow="visible">${inner}</svg>`;
const hand = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-7,6 Q-9,-4 -6,-10 Q-4,-12 -3,-9 L-3,-14 Q-2,-17 0,-16 Q1,-18 3,-16 Q5,-17 6,-14 L6,-9 Q8,-11 9,-8 Q10,-2 7,6Z" fill="${c || C.skin}"/><path d="M-1,-14 L-1,-7 M2,-14 L2,-7" stroke="${C.skinD}" stroke-width=".9" stroke-linecap="round"/></g>`;
const bubble = (fill, inner) => `${SH(24, 44, 14)}<path d="M8,10 Q8,5 13,5 L35,5 Q40,5 40,10 L40,30 Q40,35 35,35 L22,35 L14,42 L15,35 L13,35 Q8,35 8,30Z" fill="${fill}"/>${HL(16, 11, 5, 2)}${inner}`;
const tile = (txt, fill, fs) => `${SH(24, 44, 15)}<rect x="7" y="7" width="34" height="34" rx="9" fill="${fill}"/><rect x="7" y="7" width="34" height="12" rx="9" fill="#fff" opacity=".18"/>
    <text x="24" y="${fs > 16 ? 32 : 30}" text-anchor="middle" font-size="${fs || 20}" font-weight="800" fill="#fff" font-family="Arial, sans-serif">${txt}</text>`;
const arrow = (rot, fill) => `${SH(24, 44, 14)}<circle cx="24" cy="24" r="17" fill="${fill || C.blue}"/>${HL(18, 15, 6, 3)}
    <g transform="rotate(${rot} 24 24)"><path d="M14,24 L31,24 M25,17 L32,24 L25,31" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const person = (shirt, hair, extra) => `${SH(24, 45, 11)}<rect x="15" y="27" width="18" height="17" rx="7" fill="${shirt}"/><circle cx="24" cy="17" r="9" fill="${C.skin}"/>
    <path d="M15,16 Q15,6 24,6 Q33,6 33,16 Q29,11 24,11 Q19,11 15,16Z" fill="${hair}"/><circle cx="21" cy="17" r="1.1" fill="${C.ink}"/><circle cx="27" cy="17" r="1.1" fill="${C.ink}"/>
    <path d="M21,21 Q24,23 27,21" stroke="${C.ink}" stroke-width="1.1" fill="none" stroke-linecap="round"/>${extra || ""}`;
const dots = (n) => { const pos = [[24, 24], [16, 18], [32, 30], [32, 18], [16, 30], [24, 12], [24, 36], [12, 24], [36, 24], [18, 38], [30, 10], [10, 12], [38, 36]];
return SH(24, 45, 15) + pos.slice(0, n).map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" fill="${i % 2 ? C.orange : C.yellow}"/>${HL(x - 1.6, y - 1.8, 1.6, 1, .6)}`).join(""); };
const sunOld = (cx, cy, r) => `${Array.from({ length: 8 }, (_, i) => `<rect x="${cx - 1.6}" y="${cy - r - 7}" width="3.2" height="5" rx="1.6" fill="${C.yellow}" transform="rotate(${i * 45} ${cx} ${cy})"/>`).join("")}<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.yellow}"/>${HL(cx - r * .35, cy - r * .35, r * .3, r * .2)}`;
const shek = (x, y, size, fill) => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="${size}" font-weight="800" fill="${fill}" font-family="Arial, sans-serif">₪</text>`;
const sun = (cx, cy, r) => window.EMO ? `<svg x="${cx - r * 1.75}" y="${cy - r * 1.75}" width="${r * 3.5}" height="${r * 3.5}" viewBox="0 0 100 100" overflow="visible">${window.EMO.sun()}</svg>` : sunOld(cx, cy, r);
const coin = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f2b632"/><circle cx="${x}" cy="${y}" r="${r * .75}" fill="#ffcf3f"/>${shek(x, y + r * .04, r * 1.05, "#b5810f")}`;
let curSize = 64;
const prod = (kind) => (window.storeProdSVG ? `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center">${window.storeProdSVG(kind, Math.round(curSize * .92))}</div>` : "");
const png = (name) => `<img src="assets/${name}.png" alt="" style="width:100%;height:100%;object-fit:contain">`;
const HEROES = {
david: { shirt: "#1f7fd6", shirtD: "#1766b3", eye: "#5a3214", brow: "#2b2130", ears: true,
back: "",
hair: () => [[16, 12, 4.2], [20, 8, 4.6], [25, 6.5, 4.8], [30, 8.5, 4.4], [33, 13, 3.8], [15, 17, 3.2], [33.5, 18, 3], [22.5, 10, 3.6], [28, 10.5, 3.4]]
.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2b2130"/>`).join("") +
[[18, 9], [25, 6], [31, 10]].map(([x, y]) => `<path d="M${x - 1.6},${y + .6} q.6,-2 2.2,-1.4" stroke="#463949" stroke-width=".7" fill="none" stroke-linecap="round"/>`).join("") },
tzila: { shirt: "#ef9a62", shirtD: "#dc8550", eye: "#5f7d3e", brow: "#633a22", ears: false,
back: `<path d="M14,17 Q13,5 24,5 Q35,5 34,17 L36.5,34 Q31,37.5 24,36.5 Q17,37.5 11.5,34Z" fill="#7a4a2e"/><path d="M13.5,26 Q12.5,31 14.5,34 M34.5,26 Q35.5,31 33.5,34" stroke="#633a22" stroke-width=".8" fill="none" opacity=".6"/>`,
hair: () => `<path d="M14.6,20 Q13.5,6.5 24,6.3 Q34.5,6.5 33.4,20 Q32.5,13 29,11 Q25.5,14.5 19,14.5 Q16,15.5 14.6,20Z" fill="#7a4a2e"/>
        <path d="M18,10.5 Q23,7.8 29,9 M20,12.6 Q24.5,10.5 29.5,11.2" stroke="#93603f" stroke-width=".7" fill="none" stroke-linecap="round" opacity=".9"/>
        <rect x="28.6" y="8.2" width="3.6" height="3.6" rx=".9" fill="#e8874a" transform="rotate(14 30.4 10)"/>
        ${[[21.2, 19.6], [22.3, 20.4], [20.4, 20.6], [26.8, 19.6], [25.7, 20.4], [27.6, 20.6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".32" fill="#c98b6a"/>`).join("")}` }
};
let H = HEROES.david;
const heroId = () => {
if (window.iconHero && HEROES[window.iconHero]) return window.iconHero;
try { if (typeof profile !== "undefined" && profile && profile.gender === "f") return "tzila"; } catch (e) {}
return "david";
};
const arm = (pts) => {
const [a, b, c] = pts;
const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
return `<path d="M${a[0]},${a[1]} L${mid[0]},${mid[1]}" stroke="${H.shirtD}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M${mid[0]},${mid[1]} L${b[0]},${b[1]} L${c[0]},${c[1]}" stroke="${C.skin}" stroke-width="4.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${c[0]}" cy="${c[1]}" r="3.3" fill="${C.skin}"/>`;
};
const davHead = (mouth, eyes) => `${H.ears ? `<circle cx="14.6" cy="18.5" r="2" fill="${C.skin}"/><circle cx="33.4" cy="18.5" r="2" fill="${C.skin}"/>` : ""}<circle cx="24" cy="17" r="9" fill="${C.skin}"/>${H.hair()}
    ${eyes || `<circle cx="20.8" cy="17.5" r="1.45" fill="${H.eye}"/><circle cx="27.2" cy="17.5" r="1.45" fill="${H.eye}"/><circle cx="20.8" cy="17.6" r=".75" fill="${C.ink}"/><circle cx="27.2" cy="17.6" r=".75" fill="${C.ink}"/><circle cx="21.3" cy="17" r=".4" fill="#fff"/><circle cx="27.7" cy="17" r=".4" fill="#fff"/>`}
    <path d="M19.5,15 Q21,14 22.3,14.6 M25.7,14.6 Q27,14 28.5,15" stroke="${H.brow}" stroke-width=".9" fill="none" stroke-linecap="round"/>
    ${mouth || `<path d="M21,21.6 Q24,24 27,21.6" stroke="${C.ink}" stroke-width="1.2" fill="none" stroke-linecap="round"/>`}
    <circle cx="19" cy="20.6" r="1.4" fill="#f4a3a3" opacity=".5"/><circle cx="29" cy="20.6" r="1.4" fill="#f4a3a3" opacity=".5"/>`;
const davBody = () => `<path d="M13,48 L13,35 Q13,28 20,27 L28,27 Q35,28 35,35 L35,48Z" fill="${H.shirt}"/><path d="M20,27 Q24,31 28,27" stroke="${H.shirtD}" stroke-width="1.4" fill="none"/>`;
const david = (arms, mouth, extraBack, extraFront, eyes) => { H = HEROES[heroId()];
return svg(`<clipPath id="dvc"><rect x="-6" y="-6" width="60" height="54" rx="2"/></clipPath><g clip-path="url(#dvc)">${extraBack || ""}${H.back}${davBody()}${arms.map(arm).join("")}${davHead(mouth, eyes)}${extraFront || ""}</g>`); };
const L0 = [15, 31], R0 = [33, 31];
const giftBox = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="${w * .8}" rx="1.5" fill="${C.orange}"/><rect x="${x - 1}" y="${y - 2.4}" width="${w + 2}" height="4" rx="1" fill="#ff9f5a"/><rect x="${x + w / 2 - 1.2}" y="${y - 2.4}" width="2.4" height="${w * .8 + 2.4}" fill="${C.yellow}"/>
    <path d="M${x + w / 2},${y - 2.4} q-5,-5 -6,-1 q0,2 6,1 q5,-5 6,-1 q0,2 -6,1" fill="${C.yellow}"/>`;
const I = {
hello: () => david([[L0, [11, 37], [12, 43]], [R0, [40, 26], [41, 15]]], null, "", `<path d="M44,9 Q47,13 45,18 M37,9 Q35,12 36,15" stroke="${C.blue}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`),
thanks: () => svg(`${SH(24, 44, 14)}<path d="M24,40 C10,30 6,22 10,15 C13,9 21,9 24,16 C27,9 35,9 38,15 C42,22 38,30 24,40Z" fill="${C.red}"/>${HL(16, 16, 4, 2.5)}`),
yes: () => svg(bubble(C.green, `<path d="M16,20 L22,26 L33,14" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)),
no: () => svg(bubble(C.red, `<path d="M17,13 L31,27 M31,13 L17,27" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>`)),
please: () => david([[L0, [14, 40], [19, 41]], [R0, [34, 40], [29, 41]]], null, "", giftBox(17, 37, 14)),
bye: () => david([[L0, [11, 39], [12, 44]], [R0, [40, 26], [41, 15]]], null, `<rect x="-2" y="2" width="14" height="46" fill="#c99a63"/><rect x="-2" y="2" width="14" height="46" fill="none" stroke="#a87442" stroke-width="2"/><circle cx="8" cy="27" r="1.4" fill="${C.yellow}"/>`, `<path d="M44,9 Q47,13 45,18" stroke="${C.blue}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`),
me: () => david([[L0, [11, 39], [13, 44]], [R0, [33, 41], [25, 35]]], null, "", `<path d="M40,8 L42.5,12.5 L47,13 L43.5,16 L44.5,21 L40,18.5 L35.5,21 L36.5,16 L33,13 L37.5,12.5Z" fill="${C.yellow}"/>`),
you: () => svg(`${person(C.green, "#2b2f3a", "")}<path d="M3,30 L12,30 M8.5,26.5 L12,30 L8.5,33.5" stroke="${C.orange}" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
want: () => david([[L0, [11, 39], [12, 44]], [R0, [37, 39], [36, 44]]], null, `<circle cx="38" cy="7" r="8.5" fill="#fff" stroke="${C.gray}" stroke-width="1.2"/><circle cx="32" cy="16" r="1.8" fill="#fff" stroke="${C.gray}" stroke-width="1"/>
      <path d="M38,11.5 C34,9 33,6.5 34.2,5 C35.3,3.6 37.3,4 38,5.8 C38.7,4 40.7,3.6 41.8,5 C43,6.5 42,9 38,11.5Z" fill="${C.red}"/>`, "", `<circle cx="21.4" cy="16.8" r="1.25" fill="${C.ink}"/><circle cx="27.8" cy="16.8" r="1.25" fill="${C.ink}"/>`),
what: () => svg(bubble(C.blue, `<text x="24" y="29" text-anchor="middle" font-size="22" font-weight="800" fill="#fff" font-family="Arial, sans-serif">?</text>`)),
this: () => david([[L0, [11, 39], [12, 44]], [R0, [38, 30], [44, 28]]], null, "", `<rect x="37" y="33" width="11" height="11" rx="2" fill="${C.orange}"/><rect x="37" y="33" width="11" height="3.5" rx="1.5" fill="#ffad70"/><path d="M46,25 L47,22" stroke="${C.orange}" stroke-width="1.4" stroke-linecap="round"/>`),
hungry: () => david([[L0, [14, 41], [22, 40]], [R0, [34, 41], [27, 41]]], `<ellipse cx="24" cy="22.2" rx="2" ry="2.4" fill="${C.ink}"/>`, "", `<path d="M17,45 q2,-2 4,0 t4,0 t4,0" stroke="${C.orange}" stroke-width="1.5" fill="none" stroke-linecap="round"/><text x="41" y="12" font-size="9" font-weight="800" fill="${C.orange}" font-family="Arial">?!</text>`),
very: () => svg(`${SH(24, 44, 14)}<path d="M24,4 L29,17 L43,17 L32,26 L36,40 L24,32 L12,40 L16,26 L5,17 L19,17Z" fill="${C.yellow}"/>${HL(19, 15, 4, 2.4)}<text x="24" y="30" text-anchor="middle" font-size="12" font-weight="900" fill="${C.orange}" font-family="Arial, sans-serif">!!</text>`),
eat: () => david([[L0, [11, 39], [12, 44]], [R0, [36, 34], [29, 25]]], `<ellipse cx="24" cy="22.4" rx="2.2" ry="1.8" fill="#b5483d"/>`, "", `<g transform="rotate(-30 31 22)"><path d="M27,24 L35,24 L33.5,34 Q31,36 28.5,34Z" fill="#cfd6de"/><path d="M27,24 Q31,18 35,24Z" fill="#e8c27a"/><circle cx="29.5" cy="22.5" r="1.3" fill="${C.red}"/><circle cx="32.5" cy="22" r="1.2" fill="${C.green}"/><path d="M27,27 L35,27" stroke="#aab4bf" stroke-width=".8"/></g>`),
drink: () => david([[L0, [11, 39], [12, 44]], [R0, [37, 36], [32, 30]]], `<circle cx="24.8" cy="22.2" r="1.2" fill="${C.ink}"/>`, "", `<path d="M29,24 L37,24 L36,36 L30,36Z" fill="#dff1ff" stroke="${C.sky}" stroke-width="1"/><path d="M29.6,28 L36.4,28 L36,36 L30,36Z" fill="${C.orange}"/><path d="M33,25 L25.5,22" stroke="${C.red}" stroke-width="1.6" stroke-linecap="round"/>`, `<path d="M19.5,17.8 Q20.8,16.6 22.1,17.8 M25.9,17.8 Q27.2,16.6 28.5,17.8" stroke="${C.ink}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`),
water: () => svg(`${SH(24, 45, 10)}<path d="M14,10 L34,10 L31,42 L17,42Z" fill="#dff1ff" stroke="${C.sky}" stroke-width="1.5"/><path d="M15.2,18 Q20,16 24,18 T32.8,18 L31,42 L17,42Z" fill="${C.sky}" opacity=".8"/>${HL(19, 28, 1.5, 6)}`),
shawarma: () => svg(`${SH(24, 45, 10)}<g transform="rotate(14 24 26)">
      <path d="M15,16 Q24,10 33,16 L30,44 Q24,47 18,44Z" fill="#e7c48a"/>
      <path d="M15,16 Q19,9 24,11 Q29,8 33,16 Q28,13 24,15 Q20,13 15,16Z" fill="#f1d7a8"/>
      <circle cx="19" cy="13.5" r="2.4" fill="#8a4b2a"/><circle cx="23" cy="11.5" r="2.6" fill="#9b5a33"/><circle cx="27.5" cy="12" r="2.2" fill="#8a4b2a"/><circle cx="30.5" cy="14.5" r="1.8" fill="#9b5a33"/>
      <rect x="20.5" y="9.5" width="3.2" height="2.6" rx=".6" fill="${C.red}"/><rect x="26" y="9.8" width="3" height="2.4" rx=".6" fill="#3f8f4c"/><rect x="17.5" y="11" width="2.6" height="2.2" rx=".6" fill="#5fae6c"/>
      <path d="M18,12 Q22,15 26,12 T31,13" stroke="#fff6e6" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <path d="M16.5,27 L31.5,27 L30,44 Q24,47 18,44Z" fill="#cfd6de"/><path d="M16.5,27 L31.5,27" stroke="#aab4bf" stroke-width="1"/><path d="M19,30 L19,43 M23,30 L23,45 M27,30 L27,44" stroke="#e8edf2" stroke-width="1.2" opacity=".8"/>
      <path d="M16.8,18 Q18,24 17,27" stroke="#d1a866" stroke-width="1" fill="none"/></g>`),
lafa: () => png("ing-lafa"), hummus: () => png("ing-hummus"), tahini: () => png("ing-tahini"), spicy: () => png("ing-spicy"),
pita: () => svg(`${SH(24, 40, 20)}<ellipse cx="24" cy="31" rx="20" ry="9" fill="#d5a565"/><ellipse cx="24" cy="29" rx="20" ry="9" fill="#ecc68a"/>
      <path d="M8,27 Q24,22 40,27" stroke="#c99550" stroke-width="1.3" fill="none"/>
      <circle cx="15" cy="30" r="1.8" fill="#c88b45"/><circle cx="24" cy="33" r="2.2" fill="#c88b45"/><circle cx="32" cy="29" r="1.6" fill="#c88b45"/><circle cx="20" cy="26" r="1.2" fill="#c88b45"/><circle cx="29" cy="34" r="1.3" fill="#d79a52"/>
      ${HL(16, 25, 6, 1.5, .4)}`),
fries: () => svg(`${SH(24, 45, 12)}${[[15, 6, -9], [18, 3, -5], [21, 5, -2], [24, 2, 0], [27, 4, 3], [30, 3, 6], [33, 6, 9], [19.5, 8, -3], [25.5, 7, 2], [29, 9, 5], [17, 10, -7], [31.5, 10, 8]].map(([x, y, r]) => `<rect x="${x - 1.4}" y="${y}" width="2.8" height="24" rx="1.2" fill="${r % 2 ? "#f5c542" : "#ffd65e"}" transform="rotate(${r} ${x} 30)"/>`).join("")}
      <path d="M11,20 L37,20 L33,44 L15,44Z" fill="${C.red}"/><path d="M11,20 Q24,27 37,20 L36,25 Q24,31 12,25Z" fill="#c9302c"/>
      <path d="M17,33 Q24,36 31,33" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>${HL(16, 32, 1.5, 6, .35)}`),
turkey: () => png("ing-meat-turkey"), chicken: () => png("ing-meat-chicken"), veal: () => png("ing-meat-veal"),
salad: () => svg(`${SH(24, 45, 18)}<path d="M4,24 L44,24 Q43,42 24,42 Q5,42 4,24Z" fill="#fff" stroke="${C.gray}" stroke-width="1.4"/><ellipse cx="24" cy="24" rx="20" ry="4.5" fill="#f4f6f9"/>
      ${[[10, 21], [15, 19], [20, 21], [26, 18.5], [31, 20.5], [36, 19], [13, 23], [18, 17.5], [23, 22.5], [29, 23], [34, 22.5], [24, 16.5], [38, 22]].map(([x, y], i) => `<rect x="${x - 2.4}" y="${y - 2.4}" width="4.8" height="4.8" rx="1" fill="${i % 3 === 1 ? "#4f9a5c" : i % 3 === 2 ? "#e9f3d8" : "#e5483d"}" transform="rotate(${i * 23} ${x} ${y})"/>`).join("")}
      ${[[12, 17], [28, 15.5], [35, 16.5], [21, 15]].map(([x, y]) => `<path d="M${x},${y} q2,-3 4,0 q-2,1 -4,0" fill="#3f8f4c"/>`).join("")}`),
with: () => svg(`${SH(24, 44, 14)}<circle cx="24" cy="24" r="17" fill="${C.green}"/>${HL(18, 15, 6, 3)}<path d="M24,14 L24,34 M14,24 L34,24" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`),
without: () => svg(`${SH(24, 44, 14)}<circle cx="24" cy="24" r="17" fill="${C.red}"/>${HL(18, 15, 6, 3)}<path d="M14,24 L34,24" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`),
or: () => svg(`${SH(24, 45, 10)}<rect x="22" y="12" width="4.5" height="32" rx="2" fill="#8a5a35"/>
      <path d="M24,9 L42,9 L47,14 L42,19 L24,19Z" fill="${C.blue}"/><path d="M27,14 L40,14" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
      <path d="M25,21 L7,21 L2,26 L7,31 L25,31Z" fill="${C.orange}"/><path d="M9,26 L22,26" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
      <circle cx="24.2" cy="6" r="2.2" fill="#8a5a35"/>`),
all: () => svg(`${SH(24, 44, 15)}${[[12, 30], [24, 30], [36, 30], [18, 19], [30, 19], [24, 8]].map(([x, y]) => `<rect x="${x - 5.5}" y="${y - 5.5}" width="11" height="11" rx="2.5" fill="${C.green}"/><path d="M${x - 3},${y} L${x - .5},${y + 2.5} L${x + 3.5},${y - 2.5}" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>`).join("")}`),
howmuch: () => svg(`${SH(24, 44, 14)}<path d="M8,16 L22,6 L40,6 L40,30 L26,40 L8,26Z" fill="${C.yellow}"/><circle cx="34" cy="12" r="2.6" fill="#fff"/><text x="22" y="29" text-anchor="middle" font-size="15" font-weight="800" fill="#9a6a0a" font-family="Arial, sans-serif">₪?</text>`),
shekel: () => svg(`${SH(24, 44, 14)}${coin(24, 24, 17)}${HL(17, 15, 5, 3)}`),
n40: () => svg(tile("40", C.blue, 20)), n5: () => svg(tile("5", C.orange, 24)),
here_take: () => david([[L0, [12, 39], [14, 44]], [R0, [38, 35], [44, 33]]], null, "", `<rect x="39" y="23" width="10" height="10" rx="2" fill="${C.orange}"/><rect x="39" y="23" width="10" height="3" rx="1.5" fill="#ffad70"/><path d="M36,22 Q34,18 37,15" stroke="${C.blue}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`),
bonappetit: () => svg(`${SH(24, 44, 18)}<ellipse cx="24" cy="31" rx="15" ry="7.5" fill="#fff" stroke="${C.gray}" stroke-width="1.4"/><ellipse cx="24" cy="30" rx="10" ry="4.5" fill="#f4f6f9"/>
      <path d="M15,30 Q16,24 21,24 Q24,21 28,24 Q33,24 33,30 Q24,33 15,30Z" fill="#e9a54a"/><circle cx="20" cy="27" r="1.6" fill="${C.red}"/><circle cx="26" cy="25.5" r="1.5" fill="${C.green}"/><circle cx="29" cy="28" r="1.4" fill="${C.red}"/>
      <path d="M4,20 L4,40 M2,20 L2,25 Q2,27 4,27 Q6,27 6,25 L6,20" stroke="#9aa3ad" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <path d="M44,20 Q40,26 43,32 L44,32 L44,40" stroke="#9aa3ad" stroke-width="1.6" fill="#c7ced8" stroke-linecap="round"/>
      <path d="M18,18 Q16,14 18,10 M24,16 Q22,12 24,8 M30,18 Q28,14 30,10" stroke="#c7ced8" stroke-width="1.6" fill="none" stroke-linecap="round"/>`),
morning: () => svg(`<clipPath id="mornc"><rect x="2" y="4" width="44" height="40" rx="8"/></clipPath><g clip-path="url(#mornc)"><rect x="2" y="4" width="44" height="40" rx="8" fill="#ffd9c2"/><rect x="2" y="4" width="44" height="18" rx="8" fill="#bfe0f5" opacity=".8"/>${sun(24, 31, 9)}
      <path d="M2,31 L46,31 L46,36 Q46,44 38,44 L10,44 Q2,44 2,36Z" fill="#7fb8e6"/><path d="M8,36 L18,36 M24,39 L36,39 M30,35 L40,35" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/></g>`),
good: () => david([[L0, [9, 25], [8, 15]], [R0, [39, 25], [40, 15]]], `<path d="M20.5,21 Q24,25.5 27.5,21Z" fill="#fff" stroke="${C.ink}" stroke-width="1"/>`, "", `${[[4, 8], [44, 8], [24, 2]].map(([x, y]) => `<path d="M${x},${y - 3.5} L${x + 1},${y - 1} L${x + 3.5},${y} L${x + 1},${y + 1} L${x},${y + 3.5} L${x - 1},${y + 1} L${x - 3.5},${y} L${x - 1},${y - 1}Z" fill="${C.yellow}"/>`).join("")}`),
howareyou: () => svg(`${SH(24, 44, 15)}<path d="M4,8 Q4,4 8,4 L26,4 Q30,4 30,8 L30,20 Q30,24 26,24 L12,24 L7,29 L8,24 Q4,24 4,20Z" fill="${C.blue}"/><text x="17" y="19" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="Arial, sans-serif">?</text>
      <path d="M44,22 Q44,18 40,18 L22,18 Q18,18 18,22 L18,34 Q18,38 22,38 L36,38 L41,43 L40,38 Q44,38 44,34Z" fill="${C.green}"/><path d="M26,28 Q31,33 36,28" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="27" cy="24" r="1.4" fill="#fff"/><circle cx="35" cy="24" r="1.4" fill="#fff"/>`),
okay: () => svg(`${SH(24, 44, 14)}<circle cx="24" cy="24" r="17" fill="${C.green}"/>${HL(18, 15, 6, 3)}<text x="24" y="30" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" font-family="Arial, sans-serif">OK</text>`),
day: () => svg(`<rect x="2" y="4" width="44" height="40" rx="8" fill="#bfe0f5"/>${sun(24, 22, 9)}<path d="M2,36 Q24,30 46,36 L46,36 Q46,44 38,44 L10,44 Q2,44 2,36Z" fill="#7fc38a"/>`),
evening: () => svg(`<rect x="2" y="4" width="44" height="40" rx="8" fill="#f7a76c"/><rect x="2" y="4" width="44" height="16" rx="8" fill="#b57be0" opacity=".55"/><circle cx="24" cy="32" r="9" fill="#ffcf3f"/><path d="M2,32 L46,32 L46,36 Q46,44 38,44 L10,44 Q2,44 2,36Z" fill="#5a6a8a"/>`),
night: () => svg(`<rect x="2" y="4" width="44" height="40" rx="8" fill="#26345a"/><path d="M30,10 A11,11 0 1 0 38,28 A9,9 0 1 1 30,10Z" fill="#ffe7a1"/>${[[10, 12], [16, 30], [40, 40], [22, 10], [8, 38]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="#fff"/>`).join("")}`),
bread: () => svg(`${SH(24, 43, 19)}<path d="M5,34 Q3,18 17,15 Q24,11 31,15 Q45,18 43,34 Q43,39 37,39 L11,39 Q5,39 5,34Z" fill="#b8742f"/>
      <path d="M7,27 Q8,18 18,17 Q24,14 30,17 Q40,18 41,27 Q24,21 7,27Z" fill="#d89a52"/>
      ${[13, 21, 29, 36].map(x => `<path d="M${x - 3},30 Q${x},21 ${x + 3},19" stroke="#f0c98a" stroke-width="2.6" fill="none" stroke-linecap="round"/>`).join("")}
      ${HL(16, 19, 6, 1.6, .35)}<path d="M8,36 L40,36" stroke="#9c6026" stroke-width="1.4" opacity=".5"/>`),
tomatoes: () => prod("tomatoes"), cucumbers: () => prod("cucumbers"), apples: () => prod("apples"), bananas: () => svg(`<ellipse cx="24" cy="41" rx="10.5" ry="2.6" fill="#000" opacity=".1"/><g transform="translate(9.71 7.88) scale(0.657)"><g transform="rotate(-40 24 24)"><path d="M38.26,4.75 L35.90,3.37 L33.47,2.62 L31.08,2.09 L28.72,1.75 L26.41,1.60 L24.14,1.62 L21.93,1.83 L19.78,2.22 L17.70,2.80 L15.71,3.56 L13.81,4.51 L12.02,5.64 L10.36,6.94 L8.83,8.40 L7.45,10.02 L6.21,11.77 L5.13,13.66 L4.21,15.66 L3.44,17.77 L2.85,19.99 L2.45,22.33 L2.39,24.80 L2.35,27.31 L2.09,29.85 L3.91,30.15 L4.57,27.79 L5.65,25.66 L6.86,23.73 L7.90,21.93 L8.93,20.26 L9.96,18.74 L11.00,17.35 L12.06,16.10 L13.14,14.97 L14.24,13.96 L15.37,13.04 L16.53,12.22 L17.75,11.47 L19.03,10.80 L20.38,10.19 L21.83,9.65 L23.37,9.18 L25.03,8.77 L26.80,8.43 L28.70,8.17 L30.73,7.97 L32.89,7.84 L35.20,7.73 L37.74,7.25Z" fill="none" stroke="#a8740f" stroke-width="1.6" stroke-linejoin="round"/><path d="M38.26,4.75 L35.90,3.37 L33.47,2.62 L31.08,2.09 L28.72,1.75 L26.41,1.60 L24.14,1.62 L21.93,1.83 L19.78,2.22 L17.70,2.80 L15.71,3.56 L13.81,4.51 L12.02,5.64 L10.36,6.94 L8.83,8.40 L7.45,10.02 L6.21,11.77 L5.13,13.66 L4.21,15.66 L3.44,17.77 L2.85,19.99 L2.45,22.33 L2.39,24.80 L2.35,27.31 L2.09,29.85 L3.91,30.15 L4.57,27.79 L5.65,25.66 L6.86,23.73 L7.90,21.93 L8.93,20.26 L9.96,18.74 L11.00,17.35 L12.06,16.10 L13.14,14.97 L14.24,13.96 L15.37,13.04 L16.53,12.22 L17.75,11.47 L19.03,10.80 L20.38,10.19 L21.83,9.65 L23.37,9.18 L25.03,8.77 L26.80,8.43 L28.70,8.17 L30.73,7.97 L32.89,7.84 L35.20,7.73 L37.74,7.25Z" fill="#ffd93b"/><path d="M37.96,6.19 L35.50,5.88 L33.14,5.62 L30.88,5.47 L28.71,5.44 L26.63,5.53 L24.65,5.73 L22.76,6.05 L20.96,6.49 L19.24,7.05 L17.62,7.72 L16.08,8.51 L14.62,9.42 L13.24,10.45 L11.94,11.60 L10.72,12.87 L9.58,14.26 L8.51,15.78 L7.52,17.43 L6.60,19.20 L5.76,21.10 L4.98,23.14 L4.26,25.29 L3.63,27.59 L3.14,30.02 L3.91,30.15 L4.57,27.79 L5.65,25.66 L6.86,23.73 L7.90,21.93 L8.93,20.26 L9.96,18.74 L11.00,17.35 L12.06,16.10 L13.14,14.97 L14.24,13.96 L15.37,13.04 L16.53,12.22 L17.75,11.47 L19.03,10.80 L20.38,10.19 L21.83,9.65 L23.37,9.18 L25.03,8.77 L26.80,8.43 L28.70,8.17 L30.73,7.97 L32.89,7.84 L35.20,7.73 L37.74,7.25Z" fill="#f0b81e" opacity="0.85"/><path d="M33.14,5.62 L30.88,5.47 L28.71,5.44 L26.63,5.53 L24.65,5.73 L22.76,6.05 L20.96,6.49 L19.24,7.05 L17.62,7.72 L16.08,8.51 L14.62,9.42 L13.24,10.45 L11.94,11.60 L10.72,12.87 L9.58,14.26 L8.51,15.78 L7.52,17.43 L6.60,19.20 L5.76,21.10 L4.98,23.14 L4.26,25.29" stroke="#d39b14" stroke-width=".7" fill="none" opacity=".6"/><path d="M26.48,2.78 L24.30,2.85 L22.18,3.10 L20.13,3.50 L18.17,4.07 L16.28,4.81 L14.49,5.71 L12.80,6.77 L11.22,7.99 L9.76,9.36 L8.43,10.87 L7.22,12.52" stroke="#fff" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".5"/><circle cx="3" cy="30" r="1.5" fill="#5b3f22"/><path d="M37.88,4.65 L34.91,3.99 L32.08,3.98 L29.35,4.20 L26.73,4.61 L24.22,5.20 L21.82,5.97 L19.54,6.91 L17.39,8.02 L15.39,9.31 L13.53,10.77 L11.84,12.39 L10.33,14.17 L9.01,16.10 L7.88,18.15 L6.97,20.32 L6.26,22.58 L5.76,24.93 L5.46,27.36 L5.37,29.85 L5.50,32.41 L5.86,35.02 L6.62,37.67 L7.44,40.36 L8.03,43.15 L9.97,42.85 L9.84,40.10 L10.20,37.45 L10.78,34.98 L11.24,32.69 L11.73,30.55 L12.28,28.57 L12.90,26.74 L13.58,25.04 L14.34,23.47 L15.15,22.02 L16.04,20.67 L17.00,19.40 L18.04,18.21 L19.17,17.07 L20.42,15.98 L21.78,14.94 L23.28,13.93 L24.92,12.97 L26.72,12.04 L28.67,11.15 L30.79,10.30 L33.08,9.47 L35.53,8.63 L38.12,7.35Z" fill="none" stroke="#a8740f" stroke-width="1.6" stroke-linejoin="round"/><path d="M37.88,4.65 L34.91,3.99 L32.08,3.98 L29.35,4.20 L26.73,4.61 L24.22,5.20 L21.82,5.97 L19.54,6.91 L17.39,8.02 L15.39,9.31 L13.53,10.77 L11.84,12.39 L10.33,14.17 L9.01,16.10 L7.88,18.15 L6.97,20.32 L6.26,22.58 L5.76,24.93 L5.46,27.36 L5.37,29.85 L5.50,32.41 L5.86,35.02 L6.62,37.67 L7.44,40.36 L8.03,43.15 L9.97,42.85 L9.84,40.10 L10.20,37.45 L10.78,34.98 L11.24,32.69 L11.73,30.55 L12.28,28.57 L12.90,26.74 L13.58,25.04 L14.34,23.47 L15.15,22.02 L16.04,20.67 L17.00,19.40 L18.04,18.21 L19.17,17.07 L20.42,15.98 L21.78,14.94 L23.28,13.93 L24.92,12.97 L26.72,12.04 L28.67,11.15 L30.79,10.30 L33.08,9.47 L35.53,8.63 L38.12,7.35Z" fill="#ffd93b"/><path d="M38.02,6.20 L35.27,6.66 L32.65,7.14 L30.18,7.71 L27.85,8.37 L25.66,9.13 L23.60,9.99 L21.69,10.95 L19.92,12.00 L18.28,13.15 L16.78,14.39 L15.40,15.74 L14.16,17.18 L13.05,18.73 L12.06,20.38 L11.20,22.13 L10.47,24.00 L9.86,25.97 L9.38,28.06 L9.03,30.26 L8.80,32.57 L8.69,35.00 L8.68,37.54 L8.82,40.21 L9.15,42.98 L9.97,42.85 L9.84,40.10 L10.20,37.45 L10.78,34.98 L11.24,32.69 L11.73,30.55 L12.28,28.57 L12.90,26.74 L13.58,25.04 L14.34,23.47 L15.15,22.02 L16.04,20.67 L17.00,19.40 L18.04,18.21 L19.17,17.07 L20.42,15.98 L21.78,14.94 L23.28,13.93 L24.92,12.97 L26.72,12.04 L28.67,11.15 L30.79,10.30 L33.08,9.47 L35.53,8.63 L38.12,7.35Z" fill="#f0b81e" opacity="0.85"/><path d="M32.65,7.14 L30.18,7.71 L27.85,8.37 L25.66,9.13 L23.60,9.99 L21.69,10.95 L19.92,12.00 L18.28,13.15 L16.78,14.39 L15.40,15.74 L14.16,17.18 L13.05,18.73 L12.06,20.38 L11.20,22.13 L10.47,24.00 L9.86,25.97 L9.38,28.06 L9.03,30.26 L8.80,32.57 L8.69,35.00 L8.68,37.54" stroke="#d39b14" stroke-width=".7" fill="none" opacity=".6"/><path d="M24.65,6.38 L22.36,7.17 L20.19,8.12 L18.15,9.21 L16.25,10.46 L14.50,11.86 L12.91,13.40 L11.48,15.08 L10.22,16.89 L9.14,18.82 L8.24,20.86 L7.52,23.01" stroke="#fff" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".5"/><circle cx="9" cy="43" r="1.5" fill="#5b3f22"/><path d="M37.33,4.91 L34.70,5.50 L32.42,6.59 L30.31,7.83 L28.35,9.19 L26.52,10.66 L24.84,12.22 L23.31,13.89 L21.94,15.64 L20.72,17.48 L19.68,19.40 L18.80,21.40 L18.11,23.45 L17.60,25.56 L17.28,27.71 L17.14,29.88 L17.19,32.08 L17.42,34.28 L17.84,36.49 L18.43,38.69 L19.22,40.87 L20.22,43.03 L21.57,45.10 L22.96,47.18 L24.16,49.39 L25.84,48.61 L25.06,46.31 L24.74,43.96 L24.65,41.69 L24.48,39.58 L24.35,37.58 L24.31,35.67 L24.34,33.85 L24.46,32.11 L24.66,30.44 L24.94,28.83 L25.30,27.28 L25.75,25.76 L26.27,24.27 L26.88,22.80 L27.58,21.34 L28.38,19.88 L29.28,18.41 L30.30,16.93 L31.43,15.44 L32.68,13.93 L34.06,12.39 L35.56,10.81 L37.16,9.16 L38.67,7.09Z" fill="none" stroke="#a8740f" stroke-width="1.6" stroke-linejoin="round"/><path d="M37.33,4.91 L34.70,5.50 L32.42,6.59 L30.31,7.83 L28.35,9.19 L26.52,10.66 L24.84,12.22 L23.31,13.89 L21.94,15.64 L20.72,17.48 L19.68,19.40 L18.80,21.40 L18.11,23.45 L17.60,25.56 L17.28,27.71 L17.14,29.88 L17.19,32.08 L17.42,34.28 L17.84,36.49 L18.43,38.69 L19.22,40.87 L20.22,43.03 L21.57,45.10 L22.96,47.18 L24.16,49.39 L25.84,48.61 L25.06,46.31 L24.74,43.96 L24.65,41.69 L24.48,39.58 L24.35,37.58 L24.31,35.67 L24.34,33.85 L24.46,32.11 L24.66,30.44 L24.94,28.83 L25.30,27.28 L25.75,25.76 L26.27,24.27 L26.88,22.80 L27.58,21.34 L28.38,19.88 L29.28,18.41 L30.30,16.93 L31.43,15.44 L32.68,13.93 L34.06,12.39 L35.56,10.81 L37.16,9.16 L38.67,7.09Z" fill="#ffd93b"/><path d="M38.10,6.16 L36.11,7.60 L34.23,9.02 L32.47,10.45 L30.84,11.91 L29.34,13.41 L27.98,14.93 L26.75,16.49 L25.64,18.08 L24.67,19.70 L23.82,21.36 L23.10,23.05 L22.50,24.78 L22.03,26.55 L21.69,28.35 L21.47,30.20 L21.37,32.10 L21.40,34.03 L21.56,36.02 L21.84,38.05 L22.24,40.13 L22.77,42.26 L23.40,44.45 L24.17,46.68 L25.13,48.94 L25.84,48.61 L25.06,46.31 L24.74,43.96 L24.65,41.69 L24.48,39.58 L24.35,37.58 L24.31,35.67 L24.34,33.85 L24.46,32.11 L24.66,30.44 L24.94,28.83 L25.30,27.28 L25.75,25.76 L26.27,24.27 L26.88,22.80 L27.58,21.34 L28.38,19.88 L29.28,18.41 L30.30,16.93 L31.43,15.44 L32.68,13.93 L34.06,12.39 L35.56,10.81 L37.16,9.16 L38.67,7.09Z" fill="#f0b81e" opacity="0.85"/><path d="M34.23,9.02 L32.47,10.45 L30.84,11.91 L29.34,13.41 L27.98,14.93 L26.75,16.49 L25.64,18.08 L24.67,19.70 L23.82,21.36 L23.10,23.05 L22.50,24.78 L22.03,26.55 L21.69,28.35 L21.47,30.20 L21.37,32.10 L21.40,34.03 L21.56,36.02 L21.84,38.05 L22.24,40.13 L22.77,42.26 L23.40,44.45" stroke="#d39b14" stroke-width=".7" fill="none" opacity=".6"/><path d="M27.37,11.48 L25.79,13.04 L24.34,14.67 L23.05,16.37 L21.91,18.15 L20.92,19.99 L20.09,21.89 L19.43,23.85 L18.93,25.85 L18.60,27.90 L18.44,29.98 L18.44,32.08" stroke="#fff" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".5"/><circle cx="25" cy="49" r="1.5" fill="#5b3f22"/><path d="M40.15,8.09 L44.23,2.30 L41.51,-0.34 L35.84,3.90Z" fill="#9c9a3c"/><path d="M38.71,6.69 L43.30,1.39" stroke="#b9b65a" stroke-width="1" stroke-linecap="round"/><path d="M35.84,3.90 L41.51,-0.34" stroke="#77752a" stroke-width="1.2"/><ellipse cx="42.87" cy="0.97" rx="1.4" ry="2" transform="rotate(-45.83 42.87 0.97)" fill="#5a4a24"/></g></g>`),
potatoes: () => svg(`${SH(24, 44, 17)}
      ${[[15, 31, 10, 7.5, -10, "#c99a62"], [32, 32, 10, 7, 12, "#bd8d55"], [24, 21, 10, 7.5, 4, "#d4a86f"]].map(([x, y, rx, ry, r, c]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${r} ${x} ${y})"/>${HL(x - 3, y - 3, 3, 1.4, .3)}`).join("")}
      ${[[10, 29], [13, 34], [18, 30], [20, 34], [28, 30], [31, 35], [36, 30], [37, 34], [19, 19], [24, 23], [28, 19], [22, 17], [27, 24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9" fill="#8d6538"/>`).join("")}`),
milk: () => prod("milk"), cheese: () => prod("cheese"), eggs: () => prod("eggs"), bag: () => prod("bag"),
butter: () => svg(`${SH(24, 42, 16)}<path d="M6,26 L20,18 L44,24 L30,32Z" fill="#ffe7a1"/><path d="M6,26 L30,32 L30,40 L6,34Z" fill="#ffd35a"/><path d="M30,32 L44,24 L44,32 L30,40Z" fill="#f2c230"/><path d="M8,26 L30,31" stroke="#fff" stroke-width="1.2" opacity=".5"/>`),
coffee: () => svg(`${SH(22, 44, 14)}<path d="M8,16 L34,16 L32,38 Q31,42 27,42 L15,42 Q11,42 10,38Z" fill="#fff" stroke="${C.gray}" stroke-width="1.4"/><path d="M34,21 Q42,21 41,28 Q40,34 32,33" stroke="${C.gray}" stroke-width="3" fill="none"/><ellipse cx="21" cy="17" rx="12.5" ry="2.6" fill="#6b3d1f"/>
      <path d="M16,4 Q13,8 16,12 M22,3 Q19,7 22,11 M28,4 Q25,8 28,12" stroke="#c7ced8" stroke-width="1.8" fill="none" stroke-linecap="round"/>`),
tea: () => svg(`${SH(22, 44, 14)}<path d="M8,18 L34,18 L32,38 Q31,42 27,42 L15,42 Q11,42 10,38Z" fill="#fff" stroke="${C.gray}" stroke-width="1.4"/><path d="M34,23 Q42,23 41,30 Q40,36 32,35" stroke="${C.gray}" stroke-width="3" fill="none"/><ellipse cx="21" cy="19" rx="12.5" ry="2.6" fill="#d9952f"/>
      <path d="M26,19 L30,6" stroke="#a87442" stroke-width="1"/><rect x="27" y="2" width="7" height="6" rx="1" fill="${C.green}"/>`),
there_is: () => svg(`<rect x="4" y="6" width="34" height="34" rx="3" fill="#efe4cf"/><rect x="4" y="22" width="34" height="3" fill="#c99a63"/><rect x="4" y="38" width="34" height="3" fill="#c99a63"/>
      <rect x="9" y="11" width="7" height="11" rx="1.5" fill="${C.blue}"/><rect x="18" y="13" width="7" height="9" rx="1.5" fill="${C.orange}"/><rect x="27" y="11" width="7" height="11" rx="1.5" fill="${C.red}"/>
      <rect x="9" y="28" width="7" height="10" rx="1.5" fill="${C.yellow}"/><rect x="18" y="27" width="7" height="11" rx="1.5" fill="${C.green}"/><rect x="27" y="29" width="7" height="9" rx="1.5" fill="${C.blue}"/>
      <circle cx="38" cy="38" r="8" fill="${C.green}" stroke="#fff" stroke-width="2"/><path d="M34.5,38 L37,40.5 L41.5,35.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
there_isnt: () => svg(`<rect x="4" y="6" width="34" height="34" rx="3" fill="#efe4cf"/><rect x="4" y="22" width="34" height="3" fill="#c99a63"/><rect x="4" y="38" width="34" height="3" fill="#c99a63"/>
      <path d="M10,18 Q14,15 18,18 M24,34 Q28,31 32,34" stroke="#d8cbb2" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <circle cx="38" cy="38" r="8" fill="${C.red}" stroke="#fff" stroke-width="2"/><path d="M35,35 L41,41 M41,35 L35,41" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`),
more: () => svg(`${SH(22, 44, 15)}<ellipse cx="22" cy="36" rx="16" ry="6" fill="#fff" stroke="${C.gray}" stroke-width="1.3"/>
      ${[[15, 32], [23, 33], [19, 27]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#f2a64b"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="1.3" fill="#c97b2a"/>`).join("")}
      <circle cx="33" cy="12" r="5" fill="#f2a64b"/><circle cx="31.5" cy="10.5" r="1.3" fill="#c97b2a"/><path d="M33,19 L31,24" stroke="${C.gray}" stroke-width="1.4" stroke-dasharray="2 2"/>
      <circle cx="42" cy="8" r="6" fill="${C.green}"/><path d="M42,5 L42,11 M39,8 L45,8" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>`),
also: () => svg(`${SH(24, 44, 18)}
      <path d="M3,10 Q3,5 8,5 L20,5 Q25,5 25,10 L25,20 Q25,25 20,25 L11,25 L6,30 L7,25 Q3,25 3,20Z" fill="${C.blue}"/>
      <path d="M14,21 C9,17.5 8,14.5 9.5,12.5 C11,10.6 13.4,11.1 14,13.4 C14.6,11.1 17,10.6 18.5,12.5 C20,14.5 19,17.5 14,21Z" fill="#fff"/>
      <path d="M45,22 Q45,17 40,17 L28,17 Q23,17 23,22 L23,32 Q23,37 28,37 L37,37 L42,42 L41,37 Q45,37 45,32Z" fill="${C.green}"/>
      <path d="M34,33 C29,29.5 28,26.5 29.5,24.5 C31,22.6 33.4,23.1 34,25.4 C34.6,23.1 37,22.6 38.5,24.5 C40,26.5 39,29.5 34,33Z" fill="#fff"/>`),
only: () => svg(`${SH(24, 44, 16)}<circle cx="10" cy="26" r="5" fill="${C.gray}"/><circle cx="38" cy="26" r="5" fill="${C.gray}"/><circle cx="24" cy="24" r="10" fill="${C.orange}"/>${HL(20, 20, 3, 2)}<path d="M24,8 L24,12" stroke="${C.orange}" stroke-width="2.4" stroke-linecap="round"/><text x="24" y="28.5" text-anchor="middle" font-size="12" font-weight="900" fill="#fff" font-family="Arial">1</text>`),
many: () => svg(dots(13)), few: () => svg(dots(3)),
kilo: () => svg(`${SH(24, 44, 15)}<path d="M14,16 L34,16 L40,42 L8,42Z" fill="#5a6372"/><circle cx="24" cy="12" r="5" fill="none" stroke="#5a6372" stroke-width="3"/><text x="24" y="35" text-anchor="middle" font-size="13" font-weight="900" fill="#fff" font-family="Arial">кг</text>`),
onion: () => svg(`${SH(24, 44, 13)}<path d="M24,6 Q21,12 22,14 Q9,18 9,30 Q9,42 24,42 Q39,42 39,30 Q39,18 26,14 Q27,12 24,6Z" fill="#f2b04b"/>
      <path d="M24,14 Q15,24 17,41 M24,14 Q33,24 31,41 M24,14 L24,42" stroke="#e08a2a" stroke-width="1.3" fill="none"/>${HL(15, 25, 2.8, 6, .5)}
      <path d="M24,6 L21.5,1.5 M24,6 L27,1.5 M24,6 L24,1" stroke="#7fb04a" stroke-width="1.8" stroke-linecap="round"/><path d="M19,42 Q24,45 29,42" stroke="#c9a06a" stroke-width="1.5" fill="none"/>`),
where: () => svg(`${SH(24, 45, 10)}<path d="M24,44 Q10,28 10,18 Q10,4 24,4 Q38,4 38,18 Q38,28 24,44Z" fill="${C.red}"/><circle cx="24" cy="18" r="8" fill="#fff"/><text x="24" y="23" text-anchor="middle" font-size="13" font-weight="900" fill="${C.red}" font-family="Arial">?</text>`),
here: () => svg(`<ellipse cx="24" cy="40" rx="14" ry="4" fill="${C.green}" opacity=".35"/><path d="M24,40 Q12,26 12,17 Q12,5 24,5 Q36,5 36,17 Q36,26 24,40Z" fill="${C.green}"/><circle cx="24" cy="17" r="5" fill="#fff"/>`),
there: () => svg(`${SH(14, 44, 6)}<circle cx="14" cy="36" r="4" fill="${C.blue}"/><path d="M18,34 Q28,26 34,18" stroke="${C.gray}" stroke-width="2" stroke-dasharray="3 3" fill="none"/><path d="M38,22 Q31,14 31,10 Q31,4 38,4 Q45,4 45,10 Q45,14 38,22Z" fill="${C.red}"/><circle cx="38" cy="10" r="2.6" fill="#fff"/>`),
right: () => svg(arrow(0)), left: () => svg(arrow(180)), straight: () => svg(arrow(-90)),
near: () => svg(`${SH(24, 44, 16)}<rect x="6" y="18" width="16" height="20" rx="3" fill="${C.blue}"/><rect x="26" y="22" width="16" height="16" rx="3" fill="${C.orange}"/><path d="M14,12 L34,12 M18,9 L14,12 L18,15 M30,9 L34,12 L30,15" stroke="${C.ink}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`),
n1: () => svg(tile("1", C.green, 24)), n2: () => svg(tile("2", C.blue, 24)), n3: () => svg(tile("3", C.orange, 24)),
n4: () => svg(tile("4", "#b57be0", 24)), n10: () => svg(tile("10", C.red, 20)), n20: () => svg(tile("20", "#2f9e8f", 20)),
card: () => svg(`${SH(24, 42, 18)}<rect x="4" y="12" width="40" height="26" rx="4" fill="${C.blue}"/><rect x="4" y="17" width="40" height="5" fill="#26345a"/><rect x="9" y="27" width="9" height="6" rx="1.5" fill="${C.yellow}"/>${HL(14, 15, 7, 1.4, .35)}`),
cash: () => svg(`${SH(24, 42, 18)}<rect x="6" y="18" width="36" height="20" rx="3" fill="#5fae6c" transform="rotate(-8 24 28)"/><rect x="6" y="14" width="36" height="20" rx="3" fill="#7fc38a"/>
      <rect x="9" y="17" width="30" height="14" rx="2" fill="none" stroke="#5fae6c" stroke-width="1"/><circle cx="24" cy="24" r="6" fill="#5fae6c"/>${shek(24, 24.3, 9, "#fff")}`),
can: () => svg(`${SH(24, 44, 12)}<rect x="12" y="10" width="24" height="32" rx="2" fill="#a87442"/><rect x="15" y="13" width="18" height="29" rx="1" fill="#2b2f3a"/><path d="M15,13 L29,20 L29,42 L15,42Z" fill="#c99a63"/><circle cx="34" cy="10" r="8" fill="${C.green}"/><path d="M30,10 L33,13 L38,7" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>`),
need: () => svg(`${SH(24, 44, 14)}<path d="M24,4 L44,40 L4,40Z" fill="${C.orange}"/><rect x="21.5" y="14" width="5" height="14" rx="2.5" fill="#fff"/><circle cx="24" cy="34" r="2.8" fill="#fff"/>`),
receipt: () => svg(`${SH(24, 46, 12)}<g transform="rotate(-4 24 24)"><path d="M11,6 L14,3 L17,6 L20,3 L23,6 L26,3 L29,6 L32,3 L35,6 L37,4 L37,42 L34,45 L31,42 L28,45 L25,42 L22,45 L19,42 L16,45 L13,42 L11,44Z" fill="#fff" stroke="${C.gray}" stroke-width="1.2"/>
      <rect x="15" y="9" width="18" height="4" rx="2" fill="${C.green}"/>${[17, 21, 25].map((y, i) => `<path d="M15,${y} L${[30, 27, 31][i]},${y}" stroke="${C.gray}" stroke-width="1.8" stroke-linecap="round"/>`).join("")}
      <path d="M15,30 L33,30" stroke="${C.ink}" stroke-width="1" stroke-dasharray="2 1.5"/><path d="M15,37 L19,37" stroke="${C.ink}" stroke-width="2.2" stroke-linecap="round"/><text x="34" y="39.5" text-anchor="end" font-size="6.5" font-weight="800" fill="${C.ink}" font-family="Arial">25₪</text></g>`),
change: () => svg(`${SH(24, 44, 17)}<rect x="6" y="10" width="24" height="14" rx="2" fill="#7fc38a" transform="rotate(-10 18 17)"/><circle cx="18" cy="17" r="3.6" fill="#5fae6c" transform="rotate(-10 18 17)"/>
      ${[38, 34, 30].map((y) => `<ellipse cx="17" cy="${y}" rx="9" ry="3.4" fill="#f2b632"/><ellipse cx="17" cy="${y - 1.2}" rx="9" ry="3.4" fill="#ffcf3f"/>`).join("")}${coin(34, 32, 9)}`),
...Object.fromEntries([["red", "#e5484d"], ["green", "#3cae5c"], ["yellow", "#ffcf3f"], ["orange_c", "#ff8a35"], ["white_c", "#ffffff"], ["black", "#2b2f3a"], ["blue_c", "#3a8ad6"]].map(([k, c]) => [k, () => svg(`${SH(24, 44, 15)}
      <path d="M24,6 C36,6 42,14 42,22 C42,30 36,32 31,31 C27,30 26,34 28,37 C30,41 27,43 23,42 C13,41 6,33 6,23 C6,13 13,6 24,6Z" fill="#f6efe2" stroke="#d9cdb6" stroke-width="1.4"/>
      <circle cx="16" cy="18" r="5.5" fill="${c}" stroke="#0002" stroke-width=".8"/><circle cx="27" cy="13" r="3.4" fill="${c}" opacity=".55"/><circle cx="34" cy="21" r="3" fill="${c}" opacity=".35"/><circle cx="15" cy="31" r="3" fill="${c}" opacity=".45"/>
      <path d="M44,4 L30,26" stroke="#a87442" stroke-width="2.6" stroke-linecap="round"/><path d="M30,26 L27,31" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`)])),
...Object.fromEntries([["n1b", "1", "#3a8ad6"], ["n2b", "2", "#ff8a35"], ["n3b", "3", "#3cae5c"], ["n6", "6", "#e5484d"], ["n7", "7", "#2f9e8f"], ["n8", "8", "#b57be0"],
["n30", "30", "#3a8ad6"], ["n50", "50", "#ff8a35"], ["n100", "100", "#3cae5c"], ["n1000", "1000", "#e5484d"], ["half", "½", "#2f9e8f"]].map(([k, t, c]) => [k, () => svg(tile(t, c, t.length > 3 ? 13 : t.length > 2 ? 16 : t.length > 1 ? 20 : 24))])),
...Object.fromEntries([["sun_d", "א׳"], ["mon_d", "ב׳"], ["tue_d", "ג׳"], ["wed_d", "ד׳"], ["thu_d", "ה׳"], ["fri_d", "ו׳"]].map(([k, t]) => [k, () => svg(`${SH(24, 44, 15)}
      <rect x="8" y="9" width="32" height="32" rx="6" fill="#fff" stroke="#d6dde6" stroke-width="1.4"/><path d="M8,15 Q8,9 14,9 L34,9 Q40,9 40,15 L40,18 L8,18Z" fill="${C.red}"/>
      <rect x="14" y="5" width="3" height="8" rx="1.5" fill="${C.ink}"/><rect x="31" y="5" width="3" height="8" rx="1.5" fill="${C.ink}"/>
      <text x="24" y="35" text-anchor="middle" font-size="15" font-weight="800" fill="${C.ink}" font-family="Arial">${t}</text>`)])),
week: () => svg(`${SH(24, 44, 15)}<rect x="7" y="9" width="34" height="32" rx="6" fill="#fff" stroke="#d6dde6" stroke-width="1.4"/><path d="M7,15 Q7,9 13,9 L35,9 Q41,9 41,15 L41,17 L7,17Z" fill="${C.blue}"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${10 + (i % 4) * 7.5}" y="${21 + Math.floor(i / 4) * 9}" width="5.5" height="6" rx="1.2" fill="${i === 6 ? C.orange : "#cfe3f6"}"/>`).join("")}`),
house: () => svg(`${SH(24, 44, 16)}<path d="M8,22 L24,8 L40,22" fill="none" stroke="${C.red}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><rect x="12" y="21" width="24" height="20" fill="#f2e6d0"/>
      <rect x="20" y="29" width="8" height="12" rx="1.5" fill="${C.brown}"/><rect x="14" y="25" width="5" height="5" fill="${C.sky}"/><rect x="29" y="25" width="5" height="5" fill="${C.sky}"/>${HL(18, 23, 3, 1)}`),
glass: () => svg(`${SH(24, 44, 9)}<path d="M15,9 L33,9 L30,41 L18,41Z" fill="#dff1ff" stroke="#9cc6ee" stroke-width="1.6"/><path d="M16.5,22 L31.5,22 L30,40 L18,40Z" fill="${C.sky}" opacity=".7"/>${HL(20, 16, 1.4, 5, .7)}`),
plate: () => svg(`${SH(24, 42, 17)}<ellipse cx="24" cy="30" rx="19" ry="10" fill="#fff" stroke="#d6dde6" stroke-width="1.5"/><ellipse cx="24" cy="29" rx="12" ry="6" fill="#f3f6f9" stroke="#e3e8ee"/>${HL(16, 25, 4, 1.2)}`),
knife: () => svg(`<defs><linearGradient id="icKn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f7fa"/><stop offset=".5" stop-color="#c3ccd5"/><stop offset="1" stop-color="#8d98a4"/></linearGradient></defs>${SH(24, 45, 15)}
      <g transform="rotate(-38 24 24)"><path d="M6,21 L32,21 L32,27 L10,27 Q5,26 6,21Z" fill="url(#icKn)" stroke="#8d98a4" stroke-width=".6"/><path d="M8,22 L31,22" stroke="#fff" stroke-width=".8" opacity=".8"/>
      <rect x="31" y="20" width="3" height="8" rx="1" fill="#aeb6be"/><rect x="34" y="20.5" width="12" height="7" rx="2.5" fill="#2b2f3a"/><circle cx="37.5" cy="24" r=".9" fill="#c7ced8"/><circle cx="42.5" cy="24" r=".9" fill="#c7ced8"/></g>`),
fork: () => svg(`<defs><linearGradient id="icFk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d98a4"/><stop offset=".45" stop-color="#f4f7fa"/><stop offset="1" stop-color="#9aa4ae"/></linearGradient></defs>${SH(24, 45, 10)}
      <g transform="rotate(-18 24 24)"><path d="M22.5,23 L21.7,43 Q24,45 26.3,43 L25.5,23Z" fill="url(#icFk)"/>
      <path d="M18.6,5 L18.9,16 Q19.4,22 24,23 Q28.6,22 29.1,16 L29.4,5 L27.8,5 L27.8,15 L26.3,15 L26.3,5 L24.7,5 L24.7,15 L23.3,15 L23.3,5 L21.7,5 L21.7,15 L20.2,15 L20.2,5Z" fill="url(#icFk)" stroke="#8d98a4" stroke-width=".45"/>
      <path d="M20,17.5 Q24,20 28,17.5" stroke="#fff" stroke-width=".7" fill="none" opacity=".8"/></g>`),
elevator: () => svg(`${SH(24, 44, 14)}<rect x="10" y="6" width="28" height="35" rx="3" fill="#cfd6de"/><rect x="13" y="12" width="10.5" height="29" fill="#aeb6be"/><rect x="24.5" y="12" width="10.5" height="29" fill="#aeb6be"/>
      <path d="M20,8.5 L22.5,5.5 L25,8.5 M27,6 L29.5,9 L32,6" stroke="${C.blue}" stroke-width="1.6" fill="none"/>`),
stairs: () => svg(`${SH(24, 44, 17)}<path d="M6,41 L6,34 L14,34 L14,27 L22,27 L22,20 L30,20 L30,13 L38,13 L38,6 L42,6 L42,41Z" fill="#c99a63"/><path d="M6,34 L14,34 M14,27 L22,27 M22,20 L30,20 M30,13 L38,13" stroke="#fff" stroke-width="1.5" opacity=".6"/>`),
sea: () => svg(`${SH(24, 44, 17)}<circle cx="33" cy="15" r="6" fill="${C.yellow}"/><path d="M5,26 Q11,22 17,26 T29,26 T41,26 L43,26 L43,40 L5,40Z" fill="${C.blue}"/><path d="M5,33 Q11,29 17,33 T29,33 T43,33" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/>`),
train: () => svg(`${SH(24, 44, 15)}<rect x="10" y="7" width="28" height="30" rx="8" fill="${C.red}"/><rect x="14" y="12" width="20" height="10" rx="2" fill="#dff1ff"/><circle cx="17" cy="29" r="2.4" fill="${C.yellow}"/><circle cx="31" cy="29" r="2.4" fill="${C.yellow}"/>
      <path d="M14,37 L10,42 M34,37 L38,42" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round"/>${HL(19, 11, 5, 1.5)}`),
beach: () => svg(`${SH(24, 44, 17)}<rect x="4" y="32" width="40" height="9" rx="2" fill="#f2d9a0"/><path d="M24,12 L24,36" stroke="${C.ink}" stroke-width="1.8"/><path d="M8,16 Q24,2 40,16Z" fill="${C.orange}"/><path d="M16,16 Q24,6 32,16" fill="${C.yellow}"/>`),
money: () => svg(`${SH(24, 44, 17)}<rect x="6" y="12" width="32" height="18" rx="2.5" fill="#7fc38a"/><rect x="10" y="17" width="32" height="18" rx="2.5" fill="#5fae6c"/><circle cx="26" cy="26" r="5" fill="#7fc38a"/><text x="26" y="29" text-anchor="middle" font-size="7" font-weight="800" fill="#2f6b3a" font-family="Arial">₪</text>`),
coin_w: () => svg(`${SH(24, 44, 13)}${coin(24, 24, 15)}`),
wallet: () => svg(`${SH(24, 44, 17)}<rect x="6" y="13" width="36" height="26" rx="5" fill="${C.brown}"/><rect x="6" y="13" width="36" height="7" rx="3" fill="#a87442"/><rect x="28" y="22" width="14" height="10" rx="3" fill="#6b4426"/><circle cx="33" cy="27" r="2" fill="${C.yellow}"/>`),
basket: () => svg(`${SH(24, 44, 17)}<path d="M14,20 Q24,2 34,20" stroke="${C.brown}" stroke-width="2.6" fill="none"/><path d="M6,20 L42,20 L37,40 L11,40Z" fill="#c99a63"/>
      <path d="M12,26 L36,26 M13,33 L35,33 M18,20 L19,40 M24,20 L24,40 M30,20 L29,40" stroke="#a87442" stroke-width="1.4"/>`),
sugar: () => svg(`${SH(24, 44, 14)}${[[10, 24], [22, 24], [16, 13], [28, 13]].map(([x, y]) => `<rect x="${x}" y="${y}" width="11" height="11" rx="1.6" fill="#fff" stroke="#d6dde6" stroke-width="1.3"/>`).join("")}`),
menu: () => svg(`${SH(24, 44, 13)}<rect x="11" y="6" width="26" height="35" rx="3" fill="#2b3a32"/><rect x="11" y="6" width="26" height="35" rx="3" fill="none" stroke="#a87442" stroke-width="2"/>
      ${[16, 22, 28, 34].map(y => `<path d="M16,${y} L28,${y}" stroke="#fff" stroke-width="1.6" opacity=".85"/><circle cx="32" cy="${y}" r="1.2" fill="${C.yellow}"/>`).join("")}`),
letter: () => svg(`${SH(24, 44, 17)}<rect x="6" y="12" width="36" height="25" rx="3" fill="#fff" stroke="#d6dde6" stroke-width="1.4"/><path d="M6,14 L24,27 L42,14" stroke="#c7ced8" stroke-width="1.6" fill="none"/><rect x="33" y="15" width="6" height="7" fill="${C.red}"/>`),
atm: () => svg(`${SH(24, 44, 14)}<rect x="10" y="5" width="28" height="37" rx="3" fill="#3b4352"/><rect x="14" y="9" width="20" height="12" rx="1.5" fill="#7bf28a" opacity=".85"/>
      <text x="24" y="18" text-anchor="middle" font-size="6.5" font-weight="800" fill="#1f5a2c" font-family="Arial">₪₪₪</text>${[0, 1, 2].map(i => `<rect x="${14 + i * 7}" y="24" width="5" height="4" rx="1" fill="#9aa4ae"/>`).join("")}<rect x="15" y="33" width="18" height="3" rx="1.5" fill="#1d232c"/>`),
hospital: () => svg(`${SH(24, 44, 16)}<rect x="9" y="10" width="30" height="31" rx="2" fill="#fff" stroke="#d6dde6" stroke-width="1.4"/><rect x="20" y="15" width="8" height="18" rx="1" fill="${C.red}"/><rect x="15" y="20" width="18" height="8" rx="1" fill="${C.red}"/>`),
gift: () => svg(`${SH(24, 44, 15)}${giftBox(10, 16, 28)}`),
clock_w: () => svg(`${SH(24, 44, 14)}<circle cx="24" cy="24" r="17" fill="#fff" stroke="${C.blue}" stroke-width="3"/><path d="M24,13 L24,24 L31,28" stroke="${C.ink}" stroke-width="2.6" stroke-linecap="round" fill="none"/><circle cx="24" cy="24" r="1.8" fill="${C.ink}"/>`),
sunrise: () => svg(`<clipPath id="icSrC"><rect x="2" y="2" width="44" height="34"/></clipPath><g clip-path="url(#icSrC)">${sun(24, 32, 10)}</g>
      <rect x="2" y="34" width="44" height="7" rx="3" fill="${C.sky}"/><path d="M4,37 Q14,35 24,37 T44,37" stroke="#fff" stroke-width="1.2" fill="none" opacity=".7"/>`),
moon: () => svg(`${SH(24, 44, 12)}<path d="M30,8 A16,16 0 1 0 38,34 A13,13 0 1 1 30,8Z" fill="${C.yellow}"/>${HL(18, 20, 3, 5, .35)}`)
};
const BY_RU = {
"привет": "hello", "спасибо": "thanks", "да": "yes", "нет": "no", "пожалуйста": "please", "до свидания": "bye",
"я": "me", "хочу": "want", "ты": "you", "что": "what", "это": "this", "очень": "very", "ем": "eat", "пью": "drink", "вода": "water",
"шаурма": "shawarma", "пита": "pita", "лафа": "lafa", "с": "with", "без": "without", "индейка": "turkey", "курица": "chicken", "телятина": "veal",
"или": "or", "всё": "all", "салат": "salad", "хумус": "hummus", "тхина": "tahini", "острый": "spicy", "картошка фри": "fries",
"сколько": "howmuch", "шекель": "shekel", "сорок": "n40", "пять": "n5", "вот (держи)": "here_take", "приятного аппетита": "bonappetit",
"утро": "morning", "хорошо, хороший": "good", "как дела?": "howareyou", "в порядке, нормально": "okay", "день": "day", "вечер": "evening", "ночь": "night",
"хлеб": "bread", "молоко": "milk", "сыр": "cheese", "яйца": "eggs", "сливочное масло": "butter", "кофе": "coffee", "чай": "tea",
"есть (имеется)": "there_is", "нет (не имеется)": "there_isnt", "ещё": "more", "тоже, также": "also", "только": "only", "много": "many", "немного": "few",
"помидоры": "tomatoes", "огурцы": "cucumbers", "яблоки": "apples", "килограмм": "kilo", "бананы": "bananas", "лук": "onion", "картошка": "potatoes",
"где": "where", "здесь": "here", "там": "there", "направо": "right", "налево": "left", "прямо": "straight", "рядом с": "near",
"одна (1)": "n1", "две (2)": "n2", "три (3)": "n3", "десять (10)": "n10", "двадцать (20)": "n20", "четыре (4)": "n4", "пять (5)": "n5",
"пакет": "bag", "карта (банковская)": "card", "наличные": "cash", "можно": "can", "нужно, нужен": "need", "чек": "receipt", "сдача": "change",
"красный": "red", "зелёный": "green", "жёлтый": "yellow", "оранжевый": "orange_c", "белый": "white_c", "чёрный": "black", "синий": "blue_c",
"один": "n1b", "два": "n2b", "три": "n3b", "четыре": "n4", "шесть": "n6", "семь": "n7", "восемь": "n8", "тридцать": "n30", "пятьдесят": "n50", "сто": "n100", "тысяча": "n1000", "половина": "half",
"воскресенье": "sun_d", "понедельник": "mon_d", "вторник": "tue_d", "среда": "wed_d", "четверг": "thu_d", "пятница": "fri_d", "неделя": "week",
"дом": "house", "стакан": "glass", "тарелка": "plate", "нож": "knife", "вилка": "fork", "лифт": "elevator", "лестница": "stairs", "море": "sea", "поезд": "train",
"пляж": "beach", "деньги": "money", "купюра": "money", "монета": "coin_w", "кошелёк": "wallet", "корзина": "basket", "сахар": "sugar", "меню": "menu", "письмо": "letter",
"банкомат": "atm", "больница": "hospital", "подарок": "gift", "время": "clock_w", "час": "clock_w", "утром": "sunrise", "вечером": "moon"
};
const ART_BY_RU = {
"кровать": "bed", "стол": "table", "стул": "kchair", "диван": "sofa", "шкаф": "wardrobe", "окно": "window", "холодильник": "fridge", "духовка": "stove", "раковина": "sink",
"ключ": "key", "балкон": "balcony", "автобус": "bus", "остановка": "stop", "проездной": "ticket", "магазин": "shop", "парк": "park", "светофор": "light",
"свечи": "candles", "вино": "wine", "хала": "challah", "суп": "soup", "торт, пирог": "cake", "капучино (досл. «перевёрнутый»)": "cappuccino",
"сок": "juice", "апельсины": "oranges", "сэндвич": "sandwich", "круассан": "croissant", "шакшука": "shakshuka", "омлет": "omelet", "мороженое": "icecream",
"виноград": "emo_grapes", "арбуз": "watermelon", "клубника": "emo_strawberry", "лимон": "emo_lemon", "гранат": "emo_pomegranate", "морковь": "carrot", "перец": "emo_pepper",
"рецепт": "prescription", "соль": "salt",
"голова": "head", "рука": "hand", "нога": "leg", "живот": "belly", "спина": "back", "глаз": "eye", "ухо": "ear", "горло": "throat",
"телефон": "phone", "компьютер": "computer", "принтер": "printer", "офис": "desk", "паспорт": "passport", "кредитная карта": "card", "марка": "stamp",
"конверт": "envelope", "посылка": "parcel", "бланк, анкета": "form", "ручка": "pen", "почта": "mailbox", "часы работы": "clock"
};
const norm = (s) => String(s || "").replace(/\{m:([^}]*)\}\{f:[^}]*\}/g, "$1").trim().toLowerCase();
window.WORD_ICON_IDS = Object.keys(I);
window.WORD_ICON_BY_RU = BY_RU;
window.WORD_ICON_ART = ART_BY_RU;
window.wordIconId = (w) => (w && (w.img || BY_RU[norm(w.ru)] || BY_RU[norm(w.ru).replace(/^голод.*/, "голоден")])) || (/^голод/.test(norm(w && w.ru)) ? "hungry" : null);
let PICS = null;
window.wordPicsReady = fetch("assets/words/index.json?v=" + (window.APP_V || Date.now())).then(r => r.ok ? r.json() : null).then(j => { if (j) PICS = Object.assign(j, { fset: new Set(j.f || []) }); }).catch(() => {});
const heKey = (s) => String(s || "").replace(/\{m:([^}]*)\}\{f:[^}]*\}/g, "$1").replace(/[֑-ׇ]/g, "").replace(/[?!.,"״׳']/g, "").replace(/\s+/g, " ").trim();
function picUrl(w) {
if (!PICS || !w || typeof w !== "object") return "";
let n = PICS.he[heKey(w.he)];
if (n == null) n = PICS.ru[norm(w.ru)];
if (n == null) return "";
const girl = typeof profile !== "undefined" && profile && profile.gender === "f" && PICS.fset.has(n);
return `assets/words/${girl ? "f" : "m"}/${String(n).padStart(3, "0")}.webp?v=${PICS.v}`;
}
window.wordPicUrl = picUrl;
function picFor(w, size) {
const url = picUrl(w);
if (!url) return "";
const s = size || 64;
const src = (window.HPack && HPack.get(url)) || url;
return `<span class="w-ico w-pic" style="width:${s}px;height:${s}px"><img src="${src}" width="${s}" height="${s}" alt="" decoding="async" draggable="false"></span>`;
}
window.wordIcon = function (idOrWord, size) {
const pic = picFor(idOrWord, size);
if (pic) return pic;
const id = typeof idOrWord === "string" ? idOrWord : window.wordIconId(idOrWord);
if (!id || !I[id]) {
const art = typeof idOrWord === "object" && idOrWord ? ART_BY_RU[norm(idOrWord.ru)] : null;
if (art && window.placeItemIcon) {
const s2 = size || 64;
const pic = window.placeItemIcon(art, s2).replace(/<text[\s\S]*?<\/text>/g, "");
return `<span class="w-ico" style="width:${s2}px;height:${s2}px">${pic}</span>`;
}
return "";
}
const s = size || 64; curSize = s;
return `<span class="w-ico" style="width:${s}px;height:${s}px">${I[id]()}</span>`;
};
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== anim.js ===== */
try {
(function () {
"use strict";
var D = document, W = window;
var SPRING = "cubic-bezier(.34,1.56,.64,1)", OUT = "cubic-bezier(.22,1,.36,1)";
var mq = W.matchMedia ? W.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
var H = { reduced: !!mq.matches, version: "1.0" };
H.setReduced = function (v) {
H.reduced = !!v;
D.documentElement.classList.toggle("ha-rm", H.reduced);
};
H.setReduced(H.reduced);
if (mq.addEventListener) mq.addEventListener("change", function (e) { H.setReduced(e.matches); });
function el(tag, cls, html) {
var e = D.createElement(tag);
if (cls) e.className = cls;
if (html != null) e.innerHTML = html;
return e;
}
function esc(s) {
return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
});
}
function realWait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
function wait(ms) { return realWait(H.reduced ? Math.min(ms, 60) : ms); }
function rect(x) { return x && x.getBoundingClientRect ? x.getBoundingClientRect() : x; }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function plural(n, a, b, c) {
var d = n % 10, h = n % 100;
return d === 1 && h !== 11 ? a : d >= 2 && d <= 4 && (h < 12 || h > 14) ? b : c;
}
function go(node, frames, o) {
if (!node || !node.animate) return Promise.resolve();
o = Object.assign({ duration: 300, easing: OUT, fill: "none" }, o);
if (H.reduced) { o.duration = 1; o.delay = 0; }
try { return node.animate(frames, o).finished.catch(function () {}); }
catch (e) { return Promise.resolve(); }
}
function enter(node, delay, from) {
return go(node, [{ opacity: 0, transform: from || "translateY(18px) scale(.86)" }, { opacity: 1, transform: "none" }],
{ duration: 420, delay: delay || 0, easing: SPRING, fill: "backwards" });
}
function once(node, cls, ms) {
if (!node) return Promise.resolve();
node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls);
return wait(ms).then(function () { node.classList.remove(cls); });
}
function layer() {
var l = D.getElementById("ha-layer");
if (!l) { l = el("div"); l.id = "ha-layer"; D.body.appendChild(l); }
return l;
}
function peak(name, o, detail) {
var d = Object.assign({ name: name }, detail || {});
try { if (o && typeof o.onPeak === "function") o.onPeak(d); } catch (e) {}
try { W.dispatchEvent(new CustomEvent("hanim:peak", { detail: d })); } catch (e) {}
}
var bags = {};
function pick(key, list) {
if (!bags[key] || !bags[key].length) bags[key] = list.slice().sort(function () { return Math.random() - .5; });
return bags[key].pop();
}
function dirOf(t) { return /[А-Яа-яЁё]/.test(String(t || "")) ? "ltr" : "auto"; }
function he(s) { return "\u2067" + s + "\u2069"; }
var PRAISE = ["Здорово!", "Превосходно!", he("סַבָּבָּה!"), "Отлично!", he("יַאלְלָה!") + " Дальше!", "Так держать!", he("מְצוּיָּן!")];
var CHECK = '<svg class="ha-ic" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var CROSS = '<svg class="ha-ic" viewBox="0 0 24 24"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>';
var FLAG = '<svg class="ha-ic" viewBox="0 0 24 24"><path d="M6 21V4M6 5h11l-2.5 4L17 13H6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var MIC = '<svg class="ha-ic" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0012 0M12 17v4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
var PHONE_IC = '<svg class="ha-ic" viewBox="0 0 24 24"><path d="M6.6 3.5l3 .4 1.2 4-2 1.6a12 12 0 005.7 5.7l1.6-2 4 1.2.4 3c.1 1.3-1 2.4-2.3 2.3C10.6 19.2 4.8 13.4 4.3 5.8 4.2 4.5 5.3 3.4 6.6 3.5z" fill="currentColor"/></svg>';
var STAR_D = "M32 4l8.5 17.6 19.3 2.6-14.1 13.5 3.5 19.2L32 47.6 14.8 56.9l3.5-19.2L4.2 24.2l19.3-2.6z";
var SPARK = '<svg viewBox="0 0 16 16"><path d="M8 0l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="currentColor"/></svg>';
function flameSVG(cls) {
return '<svg class="ha-flame ' + (cls || "") + '" viewBox="0 0 64 80"><path class="ha-fl-o" d="M32 2C36 18 54 26 54 48 54 66 44 78 32 78 20 78 10 66 10 48 10 38 16 32 20 24 22 32 26 34 28 30 30 22 28 12 32 2Z"/><path class="ha-fl-i" d="M32 40C36 48 42 52 42 60 42 68 38 74 32 74 26 74 22 68 22 60 22 52 28 48 32 40Z"/></svg>';
}
function iceSVG(cls) {
return '<svg class="ha-ice ' + (cls || "") + '" viewBox="0 0 64 80"><path d="M32 2L56 22 50 62 32 78 14 62 8 22Z" fill="#bfe6ff"/><path d="M32 2L40 30 32 78 24 30Z" fill="#eefaff"/><path d="M8 22L24 30 14 62ZM56 22L40 30 50 62Z" fill="#8fd0f7"/></svg>';
}
function starSVG(cls) {
return '<svg class="ha-star ' + (cls || "") + '" viewBox="0 0 64 64"><path d="' + STAR_D + '" fill="currentColor"/></svg>';
}
function medalSVG(type) {
var c = { gold: ["#ffcf3f", "#f0a21c"], silver: ["#e3e8f0", "#a3aebf"], bronze: ["#eaa56e", "#c0723a"] }[type] || ["#ffcf3f", "#f0a21c"];
return '<svg class="ha-medal-svg" viewBox="0 0 100 130"><path d="M28 0h18l10 46H40z" fill="#3a8ad6"/><path d="M72 0H54L44 46h16z" fill="#7a5ce0"/><circle cx="50" cy="86" r="40" fill="' + c[0] + '"/><circle cx="50" cy="86" r="31" fill="none" stroke="' + c[1] + '" stroke-width="5"/><path transform="translate(26 61) scale(.75)" d="' + STAR_D + '" fill="' + c[1] + '"/></svg>';
}
function chestSVG() {
return '<svg class="ha-chest-svg" viewBox="0 0 120 112"><ellipse class="ha-chest-glow" cx="60" cy="52" rx="46" ry="16" fill="#ffcf3f"/><rect x="12" y="52" width="96" height="52" rx="10" fill="#c9792e"/><rect x="12" y="52" width="96" height="12" fill="#a85f1f"/><rect x="18" y="70" width="8" height="28" rx="3" fill="#ffcf3f"/><rect x="94" y="70" width="8" height="28" rx="3" fill="#ffcf3f"/><g transform="translate(12 54)"><g class="ha-chest-lid"><path d="M0 0V-14C0-28 12-36 26-36H70C84-36 96-28 96-14V0Z" fill="#e0913d"/><rect y="-9" width="96" height="9" fill="#ffcf3f"/><rect x="40" y="-14" width="16" height="20" rx="4" fill="#fff3c4"/></g></g></svg>';
}
function giftSVG() {
return '<svg class="ha-gift-svg" viewBox="0 0 120 120"><rect x="18" y="54" width="84" height="58" rx="8" fill="#7a5ce0"/><rect x="52" y="54" width="16" height="58" fill="#ffcf3f"/><g transform="translate(60 54)"><g class="ha-gift-lid"><rect x="-48" y="-18" width="96" height="20" rx="6" fill="#9279ee"/><rect x="-8" y="-18" width="16" height="20" fill="#ffcf3f"/><path d="M0-18C-14-42-36-30-22-18ZM0-18C14-42 36-30 22-18Z" fill="#ffcf3f"/></g></g></svg>';
}
function lockSVG() {
return '<svg class="ha-lock-svg" viewBox="0 0 48 56"><g class="ha-lock-sh"><path d="M14 26V16a10 10 0 0120 0v10" fill="none" stroke="#8d97a8" stroke-width="6" stroke-linecap="round"/></g><g class="ha-lock-b"><rect x="6" y="24" width="36" height="28" rx="7" fill="#b3bcc9"/><circle cx="24" cy="38" r="4.5" fill="#6f7a8c"/></g></svg>';
}
function phoneSVG(inner) {
return '<svg class="ha-phone-svg" viewBox="0 0 70 120"><rect x="5" y="3" width="60" height="114" rx="13" fill="#2b2733"/><rect x="10" y="12" width="50" height="94" rx="6" fill="#eaf3fc"/><rect x="28" y="6" width="14" height="3" rx="1.5" fill="#514a5c"/>' + (inner || "") + "</svg>";
}
function avatarSVG(who) {
var f = who === "tzila" || who === "f";
return '<svg class="ha-ava" viewBox="0 0 64 64">' +
(f ? '<path d="M10 34C10 16 20 7 32 7s22 9 22 27v25H10z" fill="#2f2622"/>' : "") +
'<circle cx="32" cy="37" r="19" fill="#f2c6a0"/>' +
(f ? '<path d="M13 33C14 19 22 13 32 13s18 6 19 20C42 31 36 25 33 20 28 27 20 31 13 33Z" fill="#2f2622"/>'
: '<g fill="#2f2622"><circle cx="18" cy="23" r="7"/><circle cx="27" cy="17" r="8"/><circle cx="38" cy="17" r="8"/><circle cx="46" cy="23" r="7"/><circle cx="32" cy="21" r="7"/><circle cx="14" cy="30" r="5"/><circle cx="50" cy="30" r="5"/></g>') +
'<circle cx="25" cy="39" r="3.8" fill="#2b2733"/><circle cx="39" cy="39" r="3.8" fill="#2b2733"/><circle cx="26.3" cy="37.7" r="1.3" fill="#fff"/><circle cx="40.3" cy="37.7" r="1.3" fill="#fff"/><path d="M26 47q6 5 12 0" fill="none" stroke="#b5654a" stroke-width="2.4" stroke-linecap="round"/></svg>';
}
function hibriSVG() {
var K = "#2b2733", O = "#ff8f4e";
var feathers = [-52, -26, 0, 26, 52].map(function (a) {
return '<g class="ha-m-f" style="--a:' + a + 'deg"><path d="M0 4C-9-10-8-32 0-46 8-32 9-10 0 4Z" fill="' + O + '"/><path d="M0-46C-4.6-40-6-34-5.6-29L5.6-29C6-34 4.6-40 0-46Z" fill="' + K + '"/><path d="M-5.6-29L5.6-29 5.2-25.5-5.2-25.5Z" fill="#fff"/></g>';
}).join("");
var wing = '<path d="M2-4C-18 2-26 34-12 60 4 48 14 22 8-2Z" fill="' + K + '"/><path d="M-14 20L6 13M-16 33L5 26M-12 46L-1 40" stroke="#fff" stroke-width="5.5" stroke-linecap="round" fill="none"/>';
function eye(x, px) {
return '<g transform="translate(' + x + ' 78)"><g class="ha-m-eye"><g class="ha-m-eyeopen"><circle r="12.5" fill="#fff"/><g class="ha-m-pupil"><circle cx="' + px + '" cy="1" r="7.5" fill="' + K + '"/><circle cx="' + (px + 2.5) + '" cy="-2" r="2.6" fill="#fff"/></g></g><path class="ha-m-eyeshut" d="M-10 3Q0-9 10 3" fill="none" stroke="' + K + '" stroke-width="4" stroke-linecap="round"/></g></g>';
}
var leg = '<path d="M0 0V13M-6 14H6" stroke="#d9713a" stroke-width="4" stroke-linecap="round" fill="none"/>';
return '<svg class="ha-m-svg" viewBox="0 0 200 210" aria-hidden="true">' +
'<g transform="translate(100 198)"><ellipse class="ha-m-shadow" rx="42" ry="6" fill="#000"/></g>' +
'<g transform="translate(100 196)"><g class="ha-m-root"><g class="ha-m-torso"><g transform="translate(-100 -196)">' +
'<path d="M72 158L42 182 50 190 62 186 84 172Z" fill="' + K + '"/><path d="M53 180L72 166" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' +
'<g transform="translate(88 180)"><g class="ha-m-leg ha-m-legL">' + leg + '</g></g><g transform="translate(112 180)"><g class="ha-m-leg ha-m-legR">' + leg + "</g></g>" +
'<ellipse cx="100" cy="140" rx="46" ry="44" fill="' + O + '"/><ellipse cx="100" cy="151" rx="29" ry="27" fill="#ffd2ad"/>' +
'<g transform="translate(60 120)"><g class="ha-m-wing ha-m-wingL">' + wing + "</g></g>" +
'<g transform="translate(140 120) scale(-1 1)"><g class="ha-m-wing ha-m-wingR">' + wing + "</g></g>" +
'<g transform="translate(100 108)"><g class="ha-m-head"><g transform="translate(-100 -108)">' +
'<g transform="translate(100 52)"><g class="ha-m-crest">' + feathers + "</g></g>" +
'<circle cx="100" cy="80" r="40" fill="' + O + '"/>' +
'<ellipse cx="70" cy="95" rx="8" ry="5" fill="#ff5d8f" opacity=".45"/><ellipse cx="130" cy="95" rx="8" ry="5" fill="#ff5d8f" opacity=".45"/>' +
eye(83, 1.5) + eye(117, -1.5) +
'<path class="ha-m-brow" d="M72 66L91 60M128 66L109 60" stroke="' + K + '" stroke-width="3.5" stroke-linecap="round" fill="none"/>' +
'<g transform="translate(100 90)"><g class="ha-m-beak"><path class="ha-m-mouth" d="M-6 1L6 1 5 12 0 23-4 14Z" fill="#e5484d"/><g class="ha-m-jaw"><path d="M-5 1Q0-1 5 1 5 12-1 21-1 10-5 1Z" fill="#2a2230"/></g><g class="ha-m-beakup"><path d="M-7 0Q0-4 7 0 7 14-3 26-1 12-7 0Z" fill="#3a3140"/></g></g></g>' +
"</g></g></g>" +
"</g></g></g></g>" +
'<g class="ha-m-zzz" fill="#3a8ad6" font-family="Arial,sans-serif" font-weight="700"><text x="146" y="52" font-size="22">z</text><text x="161" y="36" font-size="17">z</text><text x="173" y="23" font-size="13">z</text></g>' +
'<g class="ha-m-dots"><circle cx="140" cy="50" r="4" fill="#fff" stroke="#d5dbe5"/><rect x="140" y="12" width="52" height="28" rx="14" fill="#fff" stroke="#d5dbe5"/><circle class="ha-m-dot" cx="154" cy="26" r="4" fill="#8d97a8"/><circle class="ha-m-dot" cx="166" cy="26" r="4" fill="#8d97a8"/><circle class="ha-m-dot" cx="178" cy="26" r="4" fill="#8d97a8"/></g>' +
'<g class="ha-m-wind" stroke="#9cc6ee" stroke-width="4" stroke-linecap="round"><path d="M-6 96h26"/><path d="M-18 128h22"/><path d="M-4 160h20"/></g>' +
"</svg>";
}
H.he = he;
H.svg = { hibri: hibriSVG, flame: flameSVG, ice: iceSVG, star: starSVG, medal: medalSVG, avatar: avatarSVG, check: CHECK };
var ONE = { happy: 1000, cheer: 1900, fly: 1300, flyout: 900 };
H.mascot = function (host, mood, o) {
if (!host) return null;
o = o || {};
var c = host._haM;
if (!c || !c.el.isConnected) {
var w = el("div", "ha-m", hibriSVG());
host.appendChild(w);
c = host._haM = { el: w, mood: null, timer: 0, done: Promise.resolve() };
c.set = function (m, oo) {
oo = oo || {};
clearTimeout(c.timer);
w.className = "ha-m"; void w.offsetWidth;
w.className = "ha-m ha-m--" + m + (oo.flip ? " ha-m--flip" : "");
if (oo.size) w.style.setProperty("--ha-m-size", oo.size + "px");
c.mood = m;
if (ONE[m]) {
if (m === "cheer" && !H.reduced) setTimeout(function () { if (w.isConnected) H.sparkle(w, { count: 8 }); }, 480);
c.done = new Promise(function (res) {
c.timer = setTimeout(function () {
if (m === "flyout") w.classList.add("ha-m--gone");
else if (!oo.hold) c.set(oo.then || "idle");
res();
}, H.reduced ? 160 : ONE[m]);
});
} else c.done = Promise.resolve();
return c;
};
c.talk = function (ms) {
w.classList.add("ha-m-talk"); clearTimeout(c.tt);
c.tt = setTimeout(function () { w.classList.remove("ha-m-talk"); }, ms || 1200);
return c;
};
c.destroy = function () { clearTimeout(c.timer); clearTimeout(c.bt); w.remove(); host._haM = null; };
(function blink() {
c.bt = setTimeout(function () {
if (!w.isConnected) return;
if (c.mood !== "sleep" && c.mood !== "happy" && c.mood !== "dance") {
w.classList.add("ha-m-blink");
setTimeout(function () { w.classList.remove("ha-m-blink"); }, 130);
if (c.mood === "idle" && Math.random() < .35) {
var k = Math.random() < .5 ? "ha-m-lookL" : "ha-m-lookR";
w.classList.add(k);
setTimeout(function () { w.classList.remove(k); }, 1200);
}
}
blink();
}, 3000 + Math.random() * 2000);
})();
}
if (mood == null && c.mood) return c;
return c.set(mood || "idle", o);
};
H.shake = function (node) { return once(node, "ha-shake", 420); };
H.pop = function (node) { return once(node, "ha-pop", 360); };
H.sparkle = function (node, o) {
o = o || {};
if (H.reduced || !node) return Promise.resolve();
var r = rect(node), L = layer(), n = o.count || 6, ps = [];
var cols = o.colors || ["#ffcf3f", "#ffffff", "#ffe58a", "#ff8a35"];
for (var i = 0; i < n; i++) {
var s = el("div", "ha-spark", SPARK), x, y;
if (o.corners) {
x = i % 2 ? r.right - 6 : r.left + 6; y = i % 4 < 2 ? r.top + 4 : r.bottom - 4;
x += (Math.random() - .5) * 26; y += (Math.random() - .5) * 14;
} else {
var a = (i / n) * 6.283 + Math.random() * .5, rad = Math.max(r.width, r.height) * (.42 + Math.random() * .22);
x = r.left + r.width / 2 + Math.cos(a) * rad; y = r.top + r.height / 2 + Math.sin(a) * rad;
}
var size = 10 + Math.random() * 12;
s.style.cssText = "left:" + x + "px;top:" + y + "px;width:" + size + "px;height:" + size + "px;color:" + cols[i % cols.length];
L.appendChild(s);
var dx = (x - (r.left + r.width / 2)) * .25, dy = (y - (r.top + r.height / 2)) * .25 - 8;
ps.push(go(s, [
{ transform: "translate(-50%,-50%) scale(0) rotate(0deg)", opacity: 0 },
{ transform: "translate(calc(-50% + " + dx * .6 + "px),calc(-50% + " + dy * .6 + "px)) scale(1.2) rotate(60deg)", opacity: 1, offset: .4 },
{ transform: "translate(calc(-50% + " + dx + "px),calc(-50% + " + dy + "px)) scale(0) rotate(140deg)", opacity: 0 }
], { duration: 520 + Math.random() * 260, delay: i * 35, fill: "both" }).then(s.remove.bind(s)));
}
return Promise.all(ps);
};
H.countUp = function (node, from, to, ms, fmt) {
fmt = fmt || function (v) { return String(v); };
return new Promise(function (res) {
if (!node) return res();
if (H.reduced || !ms) { node.textContent = fmt(to); return res(); }
var t0 = performance.now();
(function step(t) {
var k = clamp((t - t0) / ms, 0, 1), e = 1 - Math.pow(1 - k, 3);
node.textContent = fmt(Math.round(from + (to - from) * e));
if (k < 1 && node.isConnected) requestAnimationFrame(step); else { node.textContent = fmt(to); res(); }
})(t0);
});
};
H.flyTo = function (a, b, html, o) {
o = o || {};
var ra = rect(a), rb = rect(b);
if (!ra || !rb) return Promise.resolve();
var x0 = ra.left + ra.width / 2, y0 = ra.top + ra.height / 2;
var dx = rb.left + rb.width / 2 - x0, dy = rb.top + rb.height / 2 - y0;
var n = o.count || 1, dur = o.duration || 650, L = layer(), ps = [];
var lift = o.arc == null ? clamp(50 + Math.abs(dx) * .3, 50, 150) : o.arc;
for (var i = 0; i < n; i++) (function (i) {
var ox = el("div", "ha-fly"), iy = el("div", "ha-fly-y"), c = el("div", "ha-fly-c", html == null ? "" : html);
iy.appendChild(c); ox.appendChild(iy); L.appendChild(ox);
ox.style.left = x0 + (n > 1 ? (Math.random() - .5) * 24 : 0) + "px"; ox.style.top = y0 + "px";
var p;
if (H.reduced) p = realWait(120);
else p = Promise.all([
go(ox, [{ transform: "translateX(0)" }, { transform: "translateX(" + dx + "px)" }],
{ duration: dur, delay: i * 70, easing: "ease-in-out", fill: "both" }),
go(iy, [
{ transform: "translateY(0) scale(.6)", opacity: 0, easing: "ease-out" },
{ transform: "translateY(" + ((Math.min(0, dy) - lift) * .25) + "px) scale(1.1)", opacity: 1, offset: .12, easing: "ease-out" },
{ transform: "translateY(" + (Math.min(0, dy) - lift) + "px) scale(1.25)", opacity: 1, offset: .5, easing: "ease-in" },
{ transform: "translateY(" + dy + "px) scale(" + (o.endScale || .6) + ")", opacity: 1 }
], { duration: dur, delay: i * 70, easing: "linear", fill: "both" })
]);
ps.push(p.then(function () { ox.remove(); if (b && b.classList) H.pop(b); }));
})(i);
return Promise.all(ps);
};
H.confetti = function (o) {
if (typeof o === "string") o = { size: o };
o = o || {};
if (H.reduced) return Promise.resolve();
var big = o.size === "big", n = o.count || (big ? 130 : 32), dur = o.duration || (big ? 2600 : 900);
var w = W.innerWidth, h = W.innerHeight, dpr = Math.min(W.devicePixelRatio || 1, 2);
var cv = el("canvas", "ha-confetti");
cv.width = w * dpr; cv.height = h * dpr;
D.body.appendChild(cv);
var ctx = cv.getContext("2d");
var cols = o.colors || ["#3a8ad6", "#3cae5c", "#e5484d", "#ff8a35", "#ffcf3f", "#7a5ce0"];
var ox = (o.x == null ? .5 : o.x) * w, oy = (o.y == null ? .55 : o.y) * h, P = [];
for (var i = 0; i < n; i++) {
var p = { c: cols[i % cols.length], w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, r: Math.random() * 6.3, vr: (Math.random() - .5) * .35, t: Math.random() * 6.3, vt: .12 + Math.random() * .2 };
if (big && i % 3) {
p.x = Math.random() * w; p.y = -20 - Math.random() * h * .5; p.vx = (Math.random() - .5) * 2.4; p.vy = 2.5 + Math.random() * 4; p.g = .05;
} else {
var ang = big ? (i % 2 ? -1.1 : -2.05) + (Math.random() - .5) * .7 : -1.57 + (Math.random() - .5) * 2.2;
var sp = (big ? 9 : 5) + Math.random() * (big ? 9 : 6);
p.x = big ? (i % 2 ? 0 : w) : ox; p.y = big ? h * .75 : oy;
p.vx = Math.cos(ang) * sp; p.vy = Math.sin(ang) * sp; p.g = .32;
}
P.push(p);
}
return new Promise(function (res) {
var t0 = performance.now(), last = t0;
function frame(t) {
var dt = Math.min((t - last) / 16.7, 3), k = (t - t0) / dur; last = t;
ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
ctx.globalAlpha = k > .75 ? Math.max(0, (1 - k) / .25) : 1;
for (var i = 0; i < P.length; i++) {
var p = P[i];
p.vy += p.g * dt; p.vx *= .985; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; p.t += p.vt * dt;
var c = Math.cos(p.r), s = Math.sin(p.r);
ctx.setTransform(c * dpr, s * dpr, -s * dpr, c * dpr, p.x * dpr, p.y * dpr);
ctx.fillStyle = p.c;
var hh = p.h * Math.abs(Math.cos(p.t));
ctx.fillRect(-p.w / 2, -hh / 2, p.w, hh);
}
if (k < 1 && cv.isConnected) requestAnimationFrame(frame); else { cv.remove(); res(); }
}
requestAnimationFrame(frame);
});
};
H.fire = function (host, o) {
o = o || {};
if (!host || H.reduced) return { stop: function () {}, pulse: function () {}, colors: function () {} };
var cols = o.colors || ["#ff8a35", "#ffcf3f", "#fff3c0"], w = o.width || host.clientWidth || 150;
var cw = Math.round(w * 2.5), ch = Math.round(w * 2.3), dpr = Math.min(W.devicePixelRatio || 1, 2);
var cv = el("canvas", "ha-fire-cv");
cv.width = cw * dpr; cv.height = ch * dpr;
cv.style.cssText = "width:" + cw + "px;height:" + ch + "px;margin-left:" + -cw / 2 + "px";
host.innerHTML = ""; host.classList.add("ha-fire"); host.style.height = w * 1.25 + "px"; host.appendChild(cv);
var ctx = cv.getContext("2d"), live = true, t0 = performance.now(), last = t0, baseY = ch - w * .12, N = 26;
var F = (o.flames || (o.sides ? [[-.52, .56, 2.1, 140], [.52, .56, 4.2, 220], [0, 1, 0, 0]] : [[0, 1, 0, 0]])).map(function (e) {
return { x: e[0], z: e[1], ph: e[2], dl: e[3], s: 0, vs: 0, b: 0, vb: 0 };
});
var LAY = [[1, 0, 0], [.6, .05, .5], [.33, .09, 1]];
function prof(k) { return Math.pow(Math.sin(Math.PI * Math.pow(k, .6)), .66); }
function shape(f, ts, sc, lift, lag) {
var R = w * .47 * f.z * sc * (.55 + .45 / Math.max(.5, f.s)) * Math.min(1, f.s * 1.6), Hh = w * 1.5 * f.z * sc * f.s;
if (Hh < 1) return;
var cx = cw / 2 + f.x * w, by = baseY - lift * w * f.z, L = [], Rr = [], i, k, off, p, y, a, b2;
for (i = 0; i <= N; i++) {
k = i / N;
off = f.b * w * f.z * Math.pow(k, 1.8) * (1 - lag * .25) + Math.sin(ts * 4.2 - k * 3 + f.ph - lag * .6) * w * .035 * f.z * k * k;
p = prof(k) * R; y = by - Hh * k;
L.push([cx + off - p, y]); Rr.push([cx + off + p, y]);
}
var pts = L.concat(Rr.reverse());
ctx.moveTo((pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2);
for (i = 1; i < pts.length; i++) {
a = pts[i]; b2 = pts[(i + 1) % pts.length];
ctx.quadraticCurveTo(a[0], a[1], (a[0] + b2[0]) / 2, (a[1] + b2[1]) / 2);
}
a = pts[0]; b2 = pts[1];
ctx.quadraticCurveTo(a[0], a[1], (a[0] + b2[0]) / 2, (a[1] + b2[1]) / 2);
}
function frame(t) {
if (!cv.isConnected) return;
var dt = Math.min(Math.max(t - last, 0) / 1000, .034), ts = t / 1000, alive = false, i, k, f, n, st = 2;
last = t;
for (i = 0; i < F.length; i++) {
f = F[i];
var goal = !live ? 0 : (t - t0 < f.dl ? 0 : 1 + Math.sin(ts * 5.2 + f.ph) * .035);
var lean = Math.sin(ts * 2.1 + f.ph) * .1 + Math.sin(ts * 3.7 + f.ph * 2) * .05;
for (n = 0; n < st; n++) {
f.vs += ((goal - f.s) * 190 - f.vs * 11) * dt / st; f.s += f.vs * dt / st;
f.vb += ((lean - f.b) * 55 - f.vb * 5) * dt / st; f.b += f.vb * dt / st;
}
if (f.s < 0) { f.s = 0; f.vs = 0; }
if (f.s > .02 || live) alive = true;
}
ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, cw, ch);
for (k = 0; k < 3; k++) {
ctx.fillStyle = cols[k]; ctx.beginPath();
for (i = 0; i < F.length; i++) shape(F[i], ts, LAY[k][0], LAY[k][1], LAY[k][2]);
ctx.fill();
}
if (alive) requestAnimationFrame(frame); else cv.remove();
}
requestAnimationFrame(frame);
return {
el: cv,
stop: function () { live = false; },
colors: function (c) { cols = c; },
pulse: function (v) { F.forEach(function (f) { f.vs += v || 5; }); }
};
};
H.rec = function (btn, on) {
if (!btn) return;
var w = btn.querySelector(".ha-wave");
if (on === false) { btn.classList.remove("ha-rec"); if (w) w.remove(); return; }
if (getComputedStyle(btn).position === "static") btn.style.position = "relative";
btn.classList.add("ha-rec");
if (!w) btn.appendChild(el("span", "ha-wave", "<i></i><i></i><i></i><i></i><i></i>"));
};
H.type = function (node, text, cps) {
return new Promise(function (res) {
if (!node) return res();
text = String(text || "");
node.classList.add("ha-typing");
if (H.reduced) { node.textContent = text; node.classList.remove("ha-typing"); return res(); }
var chars = Array.from(text), i = 0; node.textContent = "";
var t = setInterval(function () {
do { node.textContent += chars[i++]; } while (i < chars.length && /[֑-ׇ]/.test(chars[i]));
if (i >= chars.length || !node.isConnected) { clearInterval(t); node.classList.remove("ha-typing"); res(); }
}, 1000 / (cps || 28));
});
};
H.clear = function (node) {
if (!node) return;
node.classList.remove("ha-correct", "ha-wrong", "ha-picked", "ha-done", "ha-found", "ha-bounce", "ha-shake", "ha-pop");
var c = node.querySelector(":scope > .ha-check"); if (c) c.remove();
};
function ov(cls, inner, btn) {
var o = el("div", "ha-ov " + cls, '<div class="ha-ov-body">' + inner + "</div>" + (btn || ""));
D.body.appendChild(o); void o.offsetWidth; o.classList.add("ha-in");
return o;
}
function BTN(text, color, key) {
return '<button type="button" class="ha-btn ha-btn--' + (color || "blue") + ' ha-ov-btn" data-k="' + (key || "ok") + '">' + esc(text) + "</button>";
}
function closeOv(o) { o.classList.remove("ha-in"); return realWait(210).then(function () { o.remove(); }); }
function tap(o) {
return new Promise(function (res) {
o.addEventListener("click", function h(e) {
var b = e.target.closest ? e.target.closest("[data-k]") : null;
if (b) { o.removeEventListener("click", h); res(b.getAttribute("data-k")); }
});
});
}
function q(o, s) { return o.querySelector(s); }
function addCheck(b) {
if (getComputedStyle(b).position === "static") b.style.position = "relative";
if (!b.querySelector(":scope > .ha-check")) b.appendChild(el("span", "ha-check", CHECK));
}
var A = {};
A.correct = async function (o, pk) {
var b = o.el; if (!b) return;
b.classList.remove("ha-wrong", "ha-picked"); b.classList.add("ha-correct");
addCheck(b); pk();
H.sparkle(b, { corners: true, count: 6 });
await once(b, "ha-bounce", 420);
};
A.wrong = async function (o, pk) {
var b = o.el; if (!b) return;
b.classList.remove("ha-picked"); b.classList.add("ha-wrong"); pk();
var p = once(b, "ha-shake", 420);
if (o.correctEl) { await wait(180); o.correctEl.classList.add("ha-correct"); addCheck(o.correctEl); H.pop(o.correctEl); }
await p;
};
A.banner = function (o, pk) {
return new Promise(function (res) {
var old = D.querySelector(".ha-banner"); if (old) old.remove();
var ok = o.ok !== false;
var title = o.text || (ok ? pick("praise", PRAISE) : "Правильный ответ:");
var b = el("div", "ha-banner " + (ok ? "ha-banner--ok" : "ha-banner--bad"),
'<div class="ha-banner-row"><div class="ha-banner-ic">' + (ok ? CHECK : CROSS) + '</div><div class="ha-banner-tx"><b>' + esc(title) + "</b>" +
(o.answer ? '<span dir="' + dirOf(o.answer) + '">' + esc(o.answer) + "</span>" : "") + '</div><button type="button" class="ha-banner-flag" aria-label="Пожаловаться">' + FLAG + "</button></div>" +
'<button type="button" class="ha-btn ha-btn--' + (ok ? "green" : "red") + ' ha-banner-go">' + esc(o.button || (ok ? "ДАЛЕЕ" : "ПОНЯТНО")) + "</button>");
D.body.appendChild(b); void b.offsetWidth; b.classList.add("ha-in"); pk({ ok: ok });
q(b, ".ha-banner-flag").onclick = function () { if (o.onReport) o.onReport(); };
q(b, ".ha-banner-go").onclick = function () {
b.classList.remove("ha-in"); setTimeout(function () { b.remove(); }, 260); res();
};
});
};
A.progress = async function (o, pk) {
var p = o.el; if (!p) return;
if (!p.querySelector(".ha-pb-fill")) {
p.classList.add("ha-pb");
p.innerHTML = '<div class="ha-pb-track"><div class="ha-pb-fill"><i class="ha-pb-c1"></i><i class="ha-pb-c2"></i><i class="ha-pb-c3"></i><i class="ha-pb-shine"></i></div></div>';
}
var v = clamp(o.value == null ? 0 : o.value, 0, 1), s = o.streak || 0;
q(p, ".ha-pb-fill").style.transform = "translateX(" + (v - 1) * 100 + "%)";
p.classList.toggle("ha-pb--hot", s >= 5 && s < 10);
p.classList.toggle("ha-pb--max", s >= 10);
if (s >= 5) once(p, "ha-pb--run", 900);
if (s === 2 || s === 5 || s === 10 || o.label) {
pk({ streak: s });
var l = el("div", "ha-pb-label", esc(o.label || s + " ПОДРЯД"));
l.style.left = clamp(v * 100, 16, 84) + "%";
p.appendChild(l);
await wait(1100); l.remove();
} else await wait(450);
};
A.pairPick = async function (o) {
if (!o.el) return;
o.el.classList.toggle("ha-picked", o.on !== false);
await H.pop(o.el);
};
A.pairMatch = async function (o, pk) {
var t = [o.a, o.b].filter(Boolean);
t.forEach(function (x) { x.classList.remove("ha-picked", "ha-wrong"); x.classList.add("ha-correct"); once(x, "ha-bounce", 420); H.sparkle(x, { corners: true, count: 4 }); });
pk(); await wait(700);
t.forEach(function (x) { x.classList.remove("ha-correct"); x.classList.add("ha-done"); });
await wait(200);
};
A.pairWrong = async function (o, pk) {
var t = [o.a, o.b].filter(Boolean);
t.forEach(function (x) { x.classList.remove("ha-picked"); x.classList.add("ha-wrong"); H.shake(x); });
pk(); await wait(450);
t.forEach(function (x) { x.classList.remove("ha-wrong"); });
};
A.chipMove = async function (o, pk) {
var c = o.el, to = o.to; if (!c || !to) return;
var r0 = rect(c);
if (o.before) to.insertBefore(c, o.before); else to.appendChild(c);
var r1 = rect(c), dx = r0.left - r1.left, dy = r0.top - r1.top;
var lift = clamp(26 + Math.abs(dx) * .12, 26, 56);
c.classList.add("ha-flying");
await go(c, [
{ transform: "translate(" + dx + "px," + dy + "px) scale(1)", easing: "ease-out" },
{ transform: "translate(" + dx * .5 + "px," + (dy * .5 - lift) + "px) scale(1.1)", easing: "ease-in" },
{ transform: "translate(0,0) scale(1)" }
], { duration: 320, easing: "linear" });
c.classList.remove("ha-flying"); pk();
once(c, "ha-land", 220);
};
A.blitz = function (o, pk) {
var host = o.el, total = o.seconds || 30, C = 163.4, stopped = false, tm;
if (!host) return Promise.resolve();
host.classList.add("ha-blitz"); host.classList.remove("ha-blitz--hurry");
host.innerHTML = '<svg viewBox="0 0 64 64"><circle class="ha-blitz-bg" cx="32" cy="32" r="26"/><circle class="ha-blitz-arc" cx="32" cy="32" r="26" stroke-dasharray="' + C + '" stroke-dashoffset="0" transform="rotate(-90 32 32)"/></svg><b>' + total + "</b>";
var arc = q(host, ".ha-blitz-arc"), num = q(host, "b"), t0 = performance.now(), res0;
arc.style.setProperty("transition", "stroke-dashoffset " + total + "s linear", "important");
requestAnimationFrame(function () { requestAnimationFrame(function () { arc.style.strokeDashoffset = C; }); });
var p = new Promise(function (res) {
res0 = res;
tm = setInterval(function () {
var left = Math.max(0, total - Math.floor((performance.now() - t0) / 1000));
num.textContent = left;
if (left <= 5 && left > 0) { if (!host.classList.contains("ha-blitz--hurry")) { host.classList.add("ha-blitz--hurry"); } pk({ left: left }); }
if (left <= 0 || !host.isConnected) { clearInterval(tm); host.classList.remove("ha-blitz--hurry"); if (!stopped) res("timeout"); }
}, 250);
});
var lastLeft = -1; var pk0 = pk;
pk = function (d) { if (d.left !== lastLeft) { lastLeft = d.left; pk0(d); } };
p.stop = function () {
stopped = true; clearInterval(tm); host.classList.remove("ha-blitz--hurry");
var cur = getComputedStyle(arc).strokeDashoffset; arc.style.setProperty("transition", "none", "important"); arc.style.strokeDashoffset = cur; res0("stopped");
};
return p;
};
async function comboMega(o, pk, lv) {
var CC = [["#ff8a35", "#ffcf3f", "#fff3c0"], ["#ff6a2b", "#ffb53a", "#ffefb0"], ["#f0503a", "#ffa63a", "#ffe9a8"], ["#d8479a", "#ff9ad0", "#ffe6f3"], ["#7a5ce0", "#b9a4ff", "#ffffff"]];
var CROWD = [[-6, 108, 0], [10, 86, 1], [24, 124, 0], [42, 94, 1], [56, 116, 0], [74, 88, 1], [85, 110, 1]];
var w = ov("ha-combo ha-combo--15 ha-combo--mega",
'<div class="ha-combo-night"></div><div class="ha-combo-flash"></div><div class="ha-combo-stage"><div class="ha-combo-rays"></div><div class="ha-combo-rays ha-combo-rays--2"></div>' +
'<i class="ha-combo-ring"></i><i class="ha-combo-ring"></i><i class="ha-combo-ring"></i><i class="ha-combo-ring"></i><div class="ha-combo-fl"></div>' +
'<div class="ha-combo-crown">' + [0, 1, 2, 3, 4].map(function () { return "<i>" + starSVG() + "</i>"; }).join("") + '</div></div>' +
'<div class="ha-combo-num"><span class="ha-combo-echo"></span><span class="ha-combo-echo"></span><b>' + (lv - 4) + 'х</b></div><div class="ha-combo-tx">' + esc(o.text || "ВАУ! ОГОНЬ!") + '</div>' +
'<div class="ha-combo-crowd">' + CROWD.map(function (c) { return '<i style="left:' + c[0] + '%"></i>'; }).join("") + "</div>");
var stage = q(w, ".ha-combo-stage"), num = q(w, ".ha-combo-num"), numB = q(num, "b"), tx = q(w, ".ha-combo-tx"), body = q(w, ".ha-ov-body");
var rings = w.querySelectorAll(".ha-combo-ring"), rays = w.querySelectorAll(".ha-combo-rays"), seats = w.querySelectorAll(".ha-combo-crowd i");
var ring = function (r, i) { go(r, [{ transform: "scale(.3)", opacity: .9 }, { transform: "scale(" + (2.6 + i * .6) + ")", opacity: 0 }], { duration: 700, fill: "both" }); };
var dead = false, fire = { stop: function () {} };
var skip = new Promise(function (r) { w.addEventListener("click", function () { dead = true; r(); }, { once: true }); });
async function step(ms) { await wait(ms); if (dead) throw 0; }
var show = (async function () {
go(q(w, ".ha-combo-night"), [{ opacity: 0 }, { opacity: 1 }], { duration: 320, fill: "both" });
await step(300);
fire = H.fire(q(w, ".ha-combo-fl"), { colors: CC[0], width: stage.clientWidth,
flames: [[-.76, .4, 1.3, 260], [.76, .4, 3.3, 320], [-.44, .62, 2.1, 120], [.44, .62, 4.2, 180], [0, 1.12, 0, 0]] });
go(num, [{ transform: "scale(.3)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 300, easing: SPRING, fill: "both" });
seats.forEach(function (st, i) {
H.mascot(st, "idle", { size: CROWD[i][1], flip: !!CROWD[i][2] });
go(st, [{ transform: "translateY(130%)" }, { transform: "translateY(0)" }], { duration: 480, delay: 150 + [3, 0, 5, 1, 6, 2, 4][i] * 170, easing: SPRING, fill: "both" });
});
await step(450);
for (var i = 0; i < 5; i++) {
numB.textContent = (lv - 4 + i) + "х";
fire.colors(CC[i]); fire.pulse(4 + i);
pk({ level: lv, step: lv - 4 + i });
if (i < 4) {
go(num, [{ transform: "scale(1.4)" }, { transform: "scale(1)" }], { duration: 220 });
ring(rings[i], 0);
await step(270);
}
}
w.querySelectorAll(".ha-combo-echo").forEach(function (e, i) {
e.textContent = lv + "х";
go(e, [{ transform: "scale(1)", opacity: .55 }, { transform: "scale(" + (2.4 + i * 1.2) + ")", opacity: 0 }], { duration: 800, delay: 180 + i * 120, fill: "both" });
});
go(q(w, ".ha-combo-flash"), [{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 0 }], { duration: 800, fill: "both" });
go(num, [{ transform: "translateY(-190px) scale(.1) rotate(-20deg)" }, { transform: "translateY(0) scale(1.45) rotate(5deg)", offset: .55 }, { transform: "translateY(0) scale(.94) rotate(-2deg)", offset: .8 }, { transform: "translateY(0) scale(1) rotate(0deg)" }], { duration: 620, easing: "cubic-bezier(.3,0,.2,1)" });
go(body, [{ transform: "translate(0,0)" }, { transform: "translate(-12px,6px)" }, { transform: "translate(11px,-6px)" }, { transform: "translate(-8px,4px)" }, { transform: "translate(6px,-3px)" }, { transform: "translate(-3px,1px)" }, { transform: "translate(0,0)" }], { duration: 480 });
fire.pulse(10);
go(rays[0], [{ opacity: 0 }, { opacity: .55 }], { duration: 400, fill: "both" });
go(rays[1], [{ opacity: 0 }, { opacity: .32 }], { duration: 400, fill: "both" });
rings.forEach(function (r, i) { setTimeout(function () { ring(r, i); }, i * 140); });
seats.forEach(function (st) { H.mascot(st, "surprised", { hold: true }); });
H.confetti("big");
go(tx, [{ opacity: 0, transform: "translateY(18px) scale(.7)" }, { opacity: 1, transform: "none" }], { duration: 420, delay: 250, easing: SPRING, fill: "both" });
w.querySelectorAll(".ha-combo-crown i").forEach(function (s, i) {
go(s, [{ transform: "scale(0) rotate(-140deg)", opacity: 0 }, { transform: "scale(1) rotate(0deg)", opacity: 1 }], { duration: 440, delay: 380 + i * 110, easing: SPRING, fill: "both" });
});
await step(450);
H.confetti({ size: "small", x: .22, y: .2, count: 44, colors: ["#ffcf3f", "#fff3c0", "#ff8a35"] });
await step(350);
H.confetti({ size: "small", x: .8, y: .26, count: 44, colors: ["#b9a4ff", "#ffffff", "#ff9ad0"] });
await step(300);
seats.forEach(function (st, i) { setTimeout(function () { if (!dead) H.mascot(st, i % 3 === 1 ? "happy" : "dance", { then: "dance" }); }, i * 70); });
fire.pulse(6);
await step(1100);
tx.textContent = o.text2 || "ТЫ ЛЕГЕНДА!";
go(tx, [{ transform: "scale(2.2)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 380, easing: SPRING, fill: "both" });
fire.pulse(7); ring(rings[0], 1); pk({ level: lv, step: "final" });
await step(o.hold || 1500);
})().catch(function () {});
await Promise.race([show, skip]);
dead = true; fire.stop();
await closeOv(w);
}
A.combo = async function (o, pk) {
var lv = o.level || 5, tier = lv >= 15 ? 3 : lv >= 10 ? 2 : 1;
if (tier === 3 && !H.reduced && !o.simple) return comboMega(o, pk, lv);
var side = function (k) { return '<div class="ha-combo-side ha-combo-side--' + k + '">' + flameSVG() + "</div>"; };
var w = ov("ha-ov--clear ha-combo ha-combo--" + [5, 10, 15][tier - 1],
'<div class="ha-combo-flash"></div><div class="ha-combo-stage"><div class="ha-combo-rays"></div><i class="ha-combo-ring"></i><i class="ha-combo-ring"></i><i class="ha-combo-ring"></i>' +
(H.reduced && tier > 1 ? side("l") + side("r") : "") + '<div class="ha-combo-fl">' + flameSVG() + '</div></div><div class="ha-combo-num">' + lv + 'х</div><div class="ha-combo-tx">' +
esc(o.text || (tier === 3 ? "ВАУ! ОГОНЬ!" : tier === 2 ? "ТЫ В УДАРЕ!" : "ОГОНЬ!")) + '</div><div class="ha-combo-bird"></div>');
var stage = q(w, ".ha-combo-stage"), fl = q(w, ".ha-combo-fl"), num = q(w, ".ha-combo-num"), body = q(w, ".ha-ov-body");
H.mascot(q(w, ".ha-combo-bird"), tier === 3 ? "surprised" : "happy", { hold: true });
var FC = [["#ff8a35", "#ffcf3f", "#fff3c0"], ["#f0503a", "#ffa63a", "#ffe9a8"], ["#7a5ce0", "#b9a4ff", "#f3edff"]][tier - 1];
var fire = H.fire(fl, { colors: FC, sides: tier > 1, });
go(q(w, ".ha-combo-flash"), [{ opacity: 0 }, { opacity: .55, offset: .25 }, { opacity: 0 }], { duration: 800, fill: "both" });
if (!fire.el) go(fl, [{ transform: "scale(.06)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 560, easing: SPRING, fill: "both" });
w.querySelectorAll(".ha-combo-side").forEach(function (s, i) {
var r = i ? 16 : -16;
go(s, [{ transform: "translateY(50px) scale(.15) rotate(" + r * 2 + "deg)", opacity: 0 }, { transform: "translateY(0) scale(1) rotate(" + r + "deg)", opacity: 1 }], { duration: 480, delay: 240 + i * 90, easing: SPRING, fill: "both" });
});
if (tier > 1) go(q(w, ".ha-combo-rays"), [{ opacity: 0 }, { opacity: tier === 3 ? .34 : .22 }], { duration: 400, delay: 250, fill: "both" });
enter(q(w, ".ha-combo-bird"), 200, "translateY(70px)");
await wait(330);
pk({ level: lv });
w.querySelectorAll(".ha-combo-ring").forEach(function (r, i) {
if (i < tier) go(r, [{ transform: "scale(.3)", opacity: .9 }, { transform: "scale(" + (2.6 + i * .6) + ")", opacity: 0 }], { duration: 720, delay: i * 150, fill: "both" });
});
go(num, [{ transform: "scale(3.4) rotate(-14deg)", opacity: 0 }, { transform: "scale(.88) rotate(4deg)", opacity: 1, offset: .6 }, { transform: "scale(1) rotate(0deg)", opacity: 1 }], { duration: 430, easing: "cubic-bezier(.3,0,.2,1)", fill: "both" });
H.countUp(num, Math.max(1, lv - 4), lv, 420, function (v) { return v + "х"; });
enter(q(w, ".ha-combo-tx"), 280);
await wait(260);
fire.pulse(5);
if (tier > 1) go(body, [{ transform: "translate(0,0)" }, { transform: "translate(-7px,3px)" }, { transform: "translate(6px,-3px)" }, { transform: "translate(-4px,2px)" }, { transform: "translate(0,0)" }], { duration: 300 });
if (tier > 1) H.confetti({ size: "small", y: .42, count: tier === 3 ? 70 : 36 });
await wait(o.hold || [1900, 2200, 2600][tier - 1]);
fire.stop();
await closeOv(w);
};
A.lessonEnd = async function (o, pk) {
var xp = o.xp == null ? 40 : o.xp, st = o.streak == null ? 1 : o.streak;
var a = ov("ha-end1", '<div class="ha-end1-bird"></div><div class="ha-h1">' + esc(o.title || "Урок пройден!") + "</div>");
a.setAttribute("data-k", "skip");
H.mascot(q(a, ".ha-end1-bird"), "cheer", { then: "dance" });
enter(q(a, ".ha-h1"), 250);
H.confetti("big");
setTimeout(function () { pk({ stage: "cheer" }); }, H.reduced ? 0 : 450);
await Promise.race([wait(1900), tap(a)]);
await closeOv(a);
if (o.cards === false) return;
var useAcc = o.accuracy != null && (o.time == null || o.accuracy === 100 || o.third === "accuracy") && o.third !== "time";
var secs = 0;
if (o.time != null) { var m = String(o.time).split(":"); secs = m.length > 1 ? (+m[0]) * 60 + (+m[1]) : +o.time; }
var card = function (cls, label, icon) { return '<div class="ha-card ' + cls + '"><span>' + label + '</span><div class="ha-card-v">' + icon + "<b>0</b></div></div>"; };
var b = ov("ha-end2",
'<div class="ha-end2-bird"></div><div class="ha-h1">' + esc(o.perfect ? "Идеально!" : "Вот это результат!") + '</div><div class="ha-cards">' +
card("ha-card--xp", "Очки опыта", starSVG()) + card("ha-card--st", "Серия", flameSVG()) +
card(useAcc ? "ha-card--acc" : "ha-card--time", useAcc ? "Точность" : "Время", "") + "</div>",
BTN(o.button || "ЗАБРАТЬ ОПЫТ", "blue"));
H.mascot(q(b, ".ha-end2-bird"), "happy", { then: "idle" });
var cards = b.querySelectorAll(".ha-card"), vals = b.querySelectorAll(".ha-card-v b");
var skip = false, done = tap(b).then(function () { skip = true; });
var plan = [
[0, xp, function (v) { return "+" + v; }],
[0, st, function (v) { return "×" + v; }],
useAcc ? [0, o.accuracy, function (v) { return v + "%"; }] : [0, secs, function (v) { return Math.floor(v / 60) + ":" + ("0" + (v % 60)).slice(-2); }]
];
for (var i = 0; i < 3; i++) {
if (skip) { vals[i].textContent = plan[i][2](plan[i][1]); cards[i].classList.add("ha-on"); continue; }
cards[i].classList.add("ha-on"); enter(cards[i], 0); pk({ stage: "card", index: i });
await Promise.race([H.countUp(vals[i], plan[i][0], plan[i][1], 550, plan[i][2]), done]);
if (!skip) await Promise.race([wait(120), done]);
}
await done;
var from = rect(cards[0]);
await closeOv(b);
if (o.counterEl) {
await H.flyTo(from, o.counterEl, starSVG(), { count: 5, endScale: .5 });
pk({ stage: "collect" });
if (o.total != null) await A.flip({ el: o.counterEl, to: o.total }, function () {});
}
};
A.perfect = async function (o, pk) {
var xp = o.xp == null ? 40 : o.xp;
var w = ov("ha-ov--dim ha-perfect",
'<div class="ha-perfect-star"><div class="ha-rays"></div>' + starSVG() + '</div><div class="ha-h1">' + esc(o.title || "Идеальный урок!") + '</div><div class="ha-perfect-xp"><b>+' + xp + '</b><i>×2</i></div>');
w.setAttribute("data-k", "skip");
var star = q(w, ".ha-perfect-star"), num = q(w, ".ha-perfect-xp b"), x2 = q(w, ".ha-perfect-xp i");
go(star, [{ transform: "scale(0) rotate(-200deg)", opacity: 0 }, { transform: "scale(1) rotate(0)", opacity: 1 }], { duration: 650, easing: SPRING, fill: "both" });
enter(q(w, ".ha-h1"), 300); enter(num, 450);
var t = tap(w);
await Promise.race([wait(650), t]);
H.sparkle(star, { count: 10 });
await Promise.race([wait(350), t]);
go(x2, [{ transform: "scale(3) rotate(-14deg)", opacity: 0 }, { transform: "scale(1) rotate(-8deg)", opacity: 1 }], { duration: 320, easing: "cubic-bezier(.5,0,.3,1.4)", fill: "both" });
await Promise.race([wait(300), t]);
pk({ xp: xp * 2 }); H.pop(num);
await Promise.race([H.countUp(num, xp, xp * 2, 600, function (v) { return "+" + v; }), t]);
num.textContent = "+" + xp * 2;
await Promise.race([wait(700), t]);
await closeOv(w);
};
A.nodePulse = async function (o) {
var n = o.el; if (!n) return;
if (getComputedStyle(n).position === "static") n.style.position = "relative";
n.classList.add("ha-node-cur");
var r = n.querySelector(":scope > .ha-node-ring");
if (!r) {
r = el("span", "ha-node-ring", '<svg viewBox="0 0 100 100"><circle class="ha-ring-bg" cx="50" cy="50" r="46"/><circle class="ha-ring-arc" cx="50" cy="50" r="46" stroke-dasharray="289" stroke-dashoffset="289" transform="rotate(-90 50 50)"/></svg>');
n.appendChild(r); void r.offsetWidth;
}
q(r, ".ha-ring-arc").style.strokeDashoffset = 289 * (1 - clamp(o.progress == null ? 0 : o.progress, 0, 1));
await wait(600);
};
A.unlock = async function (o, pk) {
var n = o.el; if (!n) return;
var r = rect(n), lk = el("div", "ha-lock", lockSVG());
lk.style.left = r.left + r.width / 2 + "px"; lk.style.top = r.top + r.height / 2 + "px";
layer().appendChild(lk);
await once(lk, "ha-lock--shake", 520);
lk.classList.add("ha-lock--break"); pk();
n.classList.remove(o.lockedClass || "ha-locked"); n.classList.add(o.openClass || "ha-unlocked");
go(n, [{ transform: "scale(.6)" }, { transform: "scale(1.22)", offset: .55 }, { transform: "scale(1)" }], { duration: 520, easing: SPRING });
H.sparkle(n, { count: 8 });
H.confetti({ size: "small", x: (r.left + r.width / 2) / W.innerWidth, y: (r.top + r.height / 2) / W.innerHeight, count: 22 });
await wait(600); lk.remove();
};
A.chest = async function (o, pk) {
var rw = o.rewards || [{ icon: "❄️", text: "Заморозка" }, { icon: "⭐", text: "+20 очков" }];
var w = ov("ha-ov--dim ha-chest",
'<div class="ha-h1">' + esc(o.title || "Сундук!") + '</div><div class="ha-chest-box"><div class="ha-rays"></div>' + chestSVG() + '</div><div class="ha-rewards">' +
rw.map(function (r) { return '<div class="ha-reward"><span>' + (r.icon || "🎁") + "</span><b>" + esc(r.text || "") + "</b></div>"; }).join("") + "</div>",
BTN(o.button || "ЗАБРАТЬ", "blue"));
var box = q(w, ".ha-chest-box"), t = tap(w);
await Promise.race([once(box, "ha-hop", 900), t]);
w.classList.add("ha-open"); pk();
H.sparkle(box, { count: 8 });
var items = w.querySelectorAll(".ha-reward"), br = rect(box);
items.forEach(function (it, i) {
it.classList.add("ha-on");
var ir = rect(it), dx = br.left + br.width / 2 - (ir.left + ir.width / 2), dy = br.top + br.height / 2 - (ir.top + ir.height / 2);
go(it, [{ transform: "translate(" + dx + "px," + dy + "px) scale(.2)", opacity: 0, easing: "ease-out" },
{ transform: "translate(" + dx * .5 + "px," + (dy - 70) + "px) scale(1.15)", opacity: 1, easing: "ease-in" },
{ transform: "none", opacity: 1 }], { duration: 620, delay: 120 + i * 140, fill: "backwards", easing: "linear" });
});
await t; await closeOv(w);
};
A.medal = async function (o, pk) {
var type = o.type || "gold";
var names = { gold: "Золото", silver: "Серебро", bronze: "Бронза" };
var w = ov("ha-ov--dim ha-medal",
'<div class="ha-medal-box"><div class="ha-rays"></div><div class="ha-medal-m">' + medalSVG(type) + '</div></div><div class="ha-h1">' + esc(o.title || "Глава пройдена!") + '</div><div class="ha-sub">' + esc(o.text || names[type] + "! " + he("יַאלְלָה!")) + '</div><div class="ha-medal-bird"></div>',
BTN(o.button || "ДАЛЕЕ", "blue"));
var m = q(w, ".ha-medal-m"), t = tap(w);
H.mascot(q(w, ".ha-medal-bird"), "dance");
go(m, [{ transform: "translateY(-110vh) rotateY(0deg)", easing: "cubic-bezier(.5,0,.9,.6)" },
{ transform: "translateY(0) rotateY(540deg)", offset: .55, easing: "ease-out" },
{ transform: "translateY(-26px) rotateY(660deg)", offset: .75, easing: "ease-in" },
{ transform: "translateY(0) rotateY(720deg)" }], { duration: 1300, easing: "linear", fill: "both" });
enter(q(w, ".ha-h1"), 700); enter(q(w, ".ha-sub"), 850);
await Promise.race([wait(720), t]);
pk({ type: type }); w.classList.add("ha-open");
H.confetti("big"); H.sparkle(m, { count: 10 });
await t; await closeOv(w);
};
A.homeSky = async function (o) {
var h = o.el;
if (h && !h.querySelector(":scope > .ha-sky")) {
if (getComputedStyle(h).position === "static") h.style.position = "relative";
h.insertBefore(el("div", "ha-sky", '<i class="ha-sun"></i><i class="ha-cloud ha-cloud--1"></i><i class="ha-cloud ha-cloud--2"></i><i class="ha-cloud ha-cloud--3"></i>'), h.firstChild);
}
if (o.mascotEl) H.mascot(o.mascotEl, "wave");
};
A.flip = async function (o, pk) {
var n = o.el; if (!n) return;
var a = n._haTo != null ? n._haTo : String(n.textContent), b = String(o.to);
if (a === b) return;
if (H.reduced) { n.textContent = b; return; }
n._haTo = b.trim();
var len = Math.max(a.length, b.length), up = (parseFloat(b) || 0) >= (parseFloat(a) || 0), html = "";
a = a.padStart(len, " "); b = b.padStart(len, " ");
for (var i = 0; i < len; i++) {
html += a[i] === b[i] ? '<span class="ha-flip-d">' + esc(b[i]) + "</span>"
: '<span class="ha-flip-d ha-flip-ch"><span class="ha-flip-old">' + esc(a[i]) + '</span><span class="ha-flip-new">' + esc(b[i]) + "</span></span>";
}
n.innerHTML = html; pk();
var ch = n.querySelectorAll(".ha-flip-ch"), ps = [];
ch.forEach(function (d, i) {
var dl = (ch.length - 1 - i) * 60, y = up ? -100 : 100;
ps.push(go(d.firstChild, [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(" + y + "%)", opacity: 0 }], { duration: 260, delay: dl, easing: "ease-in", fill: "both" }));
ps.push(go(d.lastChild, [{ transform: "translateY(" + -y + "%)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 340, delay: dl + 60, easing: SPRING, fill: "both" }));
});
await Promise.all(ps);
if (n._haTo === b.trim()) { n.textContent = b.trim(); n._haTo = null; }
};
function bigFlame(day, cls) {
return '<div class="ha-bigfl ' + (cls || "") + '"><div class="ha-bigfl-f">' + flameSVG() + '</div><div class="ha-bigfl-n">' + day + "</div></div>";
}
A.streak = async function (o, pk) {
var day = o.day == null ? 1 : o.day, first = o.first || day === 1;
var week = o.week || [0, 0, 0, 0, 0, 0, 0].map(function (_, i) { return i < Math.min(day, 7); });
var today = o.today == null ? Math.min(day, 7) - 1 : o.today;
var w = ov("ha-streak",
bigFlame(first ? 0 : day - 1) + '<div class="ha-h1">' + esc(o.title || (first ? "Вы начали серию!" : "Серия продлена!")) + '</div><div class="ha-sub">' +
esc(o.text || (first ? "Заходи каждый день — и огонёк будет расти" : day + " " + plural(day, "день", "дня", "дней") + " подряд. " + he("סַבָּבָּה!"))) + '</div><div class="ha-week">' +
["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map(function (d, i) { return '<div class="ha-day' + (week[i] && i !== today ? " ha-on" : "") + '"><i>' + CHECK + "</i><span>" + d + "</span></div>"; }).join("") +
'</div><div class="ha-streak-bird"></div>', BTN(o.button || "ДАЛЕЕ", "blue"));
var t = tap(w), num = q(w, ".ha-bigfl-n");
H.mascot(q(w, ".ha-streak-bird"), "idle");
var sfire = H.fire(q(w, ".ha-bigfl-f"));
go(q(w, ".ha-bigfl"), [{ transform: "scale(.3)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 520, easing: SPRING, fill: "backwards" });
enter(q(w, ".ha-h1"), 200); enter(q(w, ".ha-sub"), 300); enter(q(w, ".ha-week"), 400);
await Promise.race([wait(750), t]);
pk({ day: day });
await A.flip({ el: num, to: day }, function () {});
H.pop(q(w, ".ha-bigfl")); sfire.pulse(6);
var d = w.querySelectorAll(".ha-day")[today];
if (d) { d.classList.add("ha-on"); H.pop(d); }
H.mascot(q(w, ".ha-streak-bird"), "happy");
await t; await closeOv(w);
};
A.freeze = async function (o, pk) {
var day = o.day == null ? 1 : o.day;
var w = ov("ha-freeze",
'<i class="ha-frost ha-frost--t"></i><i class="ha-frost ha-frost--b"></i><i class="ha-frost ha-frost--l"></i><i class="ha-frost ha-frost--r"></i>' +
'<div class="ha-freeze-box">' + bigFlame(day) + '<div class="ha-freeze-ice">' + iceSVG() + '</div></div><div class="ha-h1">' + esc(o.title || "Заморозка спасла серию!") + '</div><div class="ha-sub">' +
esc(o.text || day + " " + plural(day, "день", "дня", "дней") + " в безопасности. Завтра — урок, " + he("יַאלְלָה!")) + "</div>", BTN(o.button || "ПОНЯТНО", "blue"));
var t = tap(w);
enter(q(w, ".ha-h1"), 500); enter(q(w, ".ha-sub"), 600);
await Promise.race([wait(500), t]);
go(q(w, ".ha-freeze-ice"), [{ transform: "translateY(-60vh) scale(1.6) rotate(-30deg)", opacity: 0 }, { transform: "translateY(0) scale(1.1) rotate(0)", opacity: .7, offset: .7 }, { transform: "scale(1)", opacity: .62 }], { duration: 560, easing: "cubic-bezier(.5,0,.6,1)", fill: "both" });
await Promise.race([wait(400), t]);
pk(); w.classList.add("ha-open");
H.sparkle(q(w, ".ha-freeze-box"), { count: 10, colors: ["#bfe6ff", "#ffffff", "#8fd0f7"] });
await t; await closeOv(w);
};
A.streakRisk = async function (o, pk) {
var day = o.day == null ? 1 : o.day;
var w = ov("ha-ov--dim ha-risk",
'<div class="ha-sheet"><div class="ha-risk-row">' + bigFlame(day, "ha-bigfl--shiver") + '<div class="ha-risk-bird"></div></div><div class="ha-h1">' + esc(o.title || "Серия под угрозой!") + '</div><div class="ha-sub">' +
esc(o.text || "Один короткий урок — и " + day + " " + plural(day, "день", "дня", "дней") + " останутся с тобой") + "</div>" +
BTN(o.button || "УЧИТЬСЯ 3 МИНУТЫ", "orange", "go") + BTN("Позже", "ghost", "later") + "</div>");
H.mascot(q(w, ".ha-risk-bird"), o.mood || "sleep"); pk();
var k = await tap(w); await closeOv(w); return k;
};
A.alarm = async function (o, pk) {
var w = ov("ha-alarm",
'<div class="ha-alarm-row"><div class="ha-alarm-ph">' + phoneSVG('<circle cx="35" cy="54" r="17" fill="#ffcf3f"/><path d="M35 44v11l7 5" stroke="#2b2733" stroke-width="3.5" fill="none" stroke-linecap="round"/><rect x="18" y="82" width="34" height="8" rx="4" fill="#3a8ad6"/>') + '<i class="ha-ring-w"></i><i class="ha-ring-w ha-ring-w--2"></i></div><div class="ha-alarm-bird"></div></div><div class="ha-h1">' +
esc(o.title || "Поставь будильник, чтобы не потерять серию") + '</div><div class="ha-sub">' + esc(o.text || "Хибри напомнит в удобное время — 3 минуты в день хватит") + "</div>",
BTN(o.button || "ПОСТАВИТЬ НАПОМИНАНИЕ", "blue", "set") + BTN("Не сейчас", "ghost", "skip"));
H.mascot(q(w, ".ha-alarm-bird"), "point", { flip: true });
enter(q(w, ".ha-alarm-row"), 0); enter(q(w, ".ha-h1"), 150); enter(q(w, ".ha-sub"), 250); pk();
var k = await tap(w); await closeOv(w); return k;
};
A.gift = async function (o, pk) {
var name = o.name || "Друг";
var w = ov("ha-ov--dim ha-gift",
'<div class="ha-sheet"><div class="ha-h1">' + esc(o.title || "У друга кончились заморозки — подари одну!") + '</div><div class="ha-gift-row"><div class="ha-gift-me">' + iceSVG() + '<span>У тебя: ' + (o.have == null ? 2 : o.have) + '</span></div><div class="ha-gift-arrow"><i></i><i></i><i></i></div><div class="ha-gift-fr"><div class="ha-gift-ava">' + (o.avatar || avatarSVG("david")) + "</div><span>" + esc(name) + "</span></div></div>" +
BTN(o.button || "ПОДАРИТЬ ЗАМОРОЗКУ", "blue", "gift") + BTN("Не сейчас", "ghost", "skip") + "</div>");
var k = await tap(w);
if (k === "gift") {
var ava = q(w, ".ha-gift-ava");
q(w, ".ha-gift-me").classList.add("ha-sent");
await H.flyTo(q(w, ".ha-gift-me svg"), ava, iceSVG(), { duration: 750, arc: 90, endScale: .7 });
pk(); H.sparkle(ava, { count: 8, colors: ["#bfe6ff", "#ffffff", "#ffcf3f"] });
q(w, ".ha-h1").textContent = o.thanks || he("תּוֹדָה!") + " " + name + " в безопасности";
await wait(1100);
}
await closeOv(w); return k;
};
A.doors = async function (o, pk) {
var h = o.el; if (!h) return;
if (getComputedStyle(h).position === "static") h.style.position = "relative";
h.classList.add("ha-doors-host");
var inner = o.inner || h.firstElementChild;
var l = el("i", "ha-door ha-door--l"), r = el("i", "ha-door ha-door--r");
h.appendChild(l); h.appendChild(r);
if (inner) go(inner, [{ transform: "scale(.84)" }, { transform: "scale(.84)" }], { duration: 300 });
await wait(300); pk();
var d = o.duration || 500;
go(l, [{ transform: "translateX(0)" }, { transform: "translateX(-101%)" }], { duration: d, easing: "cubic-bezier(.6,0,.3,1)", fill: "both" });
go(r, [{ transform: "translateX(0)" }, { transform: "translateX(101%)" }], { duration: d, easing: "cubic-bezier(.6,0,.3,1)", fill: "both" });
if (inner) await go(inner, [{ transform: "scale(.84)" }, { transform: "scale(.84)", offset: .3 }, { transform: "scale(1)" }], { duration: d + 500, easing: "cubic-bezier(.4,0,.2,1)" });
else await wait(d);
l.remove(); r.remove(); h.classList.remove("ha-doors-host");
};
function bubble(o, cls) {
var r = rect(o.el), b = el("div", "ha-bubble " + cls, '<span dir="' + dirOf(o.text) + '">' + esc(o.text || "") + "</span>");
layer().appendChild(b);
var bw = Math.min(260, W.innerWidth - 24); b.style.maxWidth = bw + "px";
var br = rect(b), cx = r.left + r.width / 2;
var left = clamp(cx - br.width / 2, 12, W.innerWidth - br.width - 12);
var below = o.pos === "below" || (o.pos !== "above" && r.top - br.height - 14 < 8);
b.style.left = left + "px";
b.style.top = (below ? r.bottom + 12 : r.top - br.height - 12) + "px";
b.style.setProperty("--ha-tail", clamp(cx - left, 18, br.width - 18) + "px");
b.style.transformOrigin = clamp(cx - left, 18, br.width - 18) + "px " + (below ? "-10px" : "calc(100% + 10px)");
b.classList.add(below ? "ha-bubble--below" : "ha-bubble--above");
return b;
}
async function showBubble(o, pk, cls, nod) {
if (!o.el) return;
var b = bubble(o, cls);
go(b, [{ transform: "scale(0)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 380, easing: SPRING, fill: "both" });
pk();
if (nod) once(o.el, "ha-nod", 1400);
await wait(o.hold == null ? 1300 + String(o.text || "").length * 35 : o.hold);
await go(b, [{ transform: "scale(1)", opacity: 1 }, { transform: "scale(.6)", opacity: 0 }], { duration: 180, easing: "ease-in", fill: "both" });
b.remove();
}
A.speech = function (o, pk) { return showBubble(o, pk, "ha-bubble--speech", true); };
A.tip = function (o, pk) { return showBubble(o, pk, "ha-bubble--tip", false); };
A.found = async function (o, pk) {
var it = o.el; if (!it) return;
await once(it, "ha-bounce", 380);
addCheck(it); pk();
H.sparkle(it, { count: 5 });
await wait(220);
if (o.to) await H.flyTo(it, o.to, o.html || it.innerHTML.replace(/<span class="ha-check">.*?<\/span>/, ""), { duration: 620 });
it.classList.add("ha-found");
};
A.voice = async function (o, pk) {
var b = o.el; if (!b) return;
H.rec(b, true); pk({ stage: "rec" });
if (o.out) o.out.textContent = "";
await realWait(H.reduced ? 300 : (o.ms || 1800));
H.rec(b, false);
if (o.out && o.text) { pk({ stage: "text" }); await H.type(o.out, o.text, o.cps); }
};
A.questEnd = async function (o, pk) {
var stars = o.stars == null ? 3 : o.stars;
var w = ov("ha-ov--dim ha-qend",
'<div class="ha-qend-box"><div class="ha-rays"></div>' + giftSVG() + '</div><div class="ha-qend-stars">' + [0, 1, 2].map(function (i) { return starSVG(i < stars ? "ha-star--on" : "ha-star--off"); }).join("") +
'</div><div class="ha-h1">' + esc(o.title || "Квест пройден!") + '</div><div class="ha-qend-next">' + esc(o.next || "Следующий уровень открыт") + "</div>",
BTN(o.button || "ДАЛЬШЕ", "blue"));
var box = q(w, ".ha-qend-box"), t = tap(w), ss = w.querySelectorAll(".ha-qend-stars .ha-star");
enter(q(w, ".ha-h1"), 250);
await Promise.race([once(box, "ha-hop", 800), t]);
w.classList.add("ha-open"); pk({ stage: "open" });
H.confetti("big"); H.sparkle(box, { count: 8 });
for (var i = 0; i < 3; i++) {
go(ss[i], [{ transform: "scale(0) rotate(-120deg)", opacity: 0 }, { transform: "scale(1) rotate(0)", opacity: 1 }], { duration: 420, delay: 250 + i * 220, easing: SPRING, fill: "both" });
}
await Promise.race([wait(1000), t]);
q(w, ".ha-qend-next").classList.add("ha-on"); pk({ stage: "next" });
await t; await closeOv(w);
};
A.call = async function (o, pk) {
var ring = el("div", "ha-ringer", phoneSVG('<circle cx="35" cy="58" r="14" fill="#3cae5c"/>'));
D.body.appendChild(ring); pk({ stage: "ring" });
await once(ring, "ha-ringer--on", 900); ring.remove();
var w = ov("ha-call",
'<div class="ha-call-top"><div class="ha-call-ava"><i></i><i></i>' + (o.avatar || avatarSVG(o.who || "david")) + '</div><div class="ha-h1">' + esc(o.name || "Давид") + '</div><div class="ha-sub ha-call-st">' + esc(o.text || "входящий звонок") + '<em class="ha-dots"><i></i><i></i><i></i></em></div></div>' +
'<div class="ha-call-btns"><button type="button" class="ha-call-b ha-call-b--no" data-k="decline" aria-label="Отклонить">' + PHONE_IC + '</button><button type="button" class="ha-call-b ha-call-b--yes" data-k="accept" aria-label="Ответить">' + PHONE_IC + "</button></div>");
pk({ stage: "screen" });
var k = await tap(w); await closeOv(w); return k;
};
A.chat = async function (o, pk) {
var msgs = o.messages || [], host = o.el, w = null;
if (!host) {
w = ov("ha-chat", '<div class="ha-chat-head"><div class="ha-chat-ava">' + (o.avatar || avatarSVG(o.who || "david")) + "</div><b>" + esc(o.name || "Давид") + '</b><span class="ha-chat-st"></span></div><div class="ha-chat-list"></div>', BTN(o.button || "ДАЛЕЕ", "blue"));
host = q(w, ".ha-chat-list");
}
var st = w && q(w, ".ha-chat-st"), stop = false, t = w ? tap(w).then(function () { stop = true; }) : new Promise(function () {});
for (var i = 0; i < msgs.length && !stop; i++) {
var m = msgs[i];
if (!m.me) {
var ty = el("div", "ha-msg ha-msg--typing", '<em class="ha-dots"><i></i><i></i><i></i></em>');
host.appendChild(ty); enter(ty, 0, "scale(.5)");
if (st) st.textContent = "печатает…";
await Promise.race([wait(m.delay || clamp(500 + String(m.text).length * 22, 600, 1500)), t]);
ty.remove(); if (st) st.textContent = "в сети";
} else await Promise.race([wait(m.delay || 500), t]);
var b = el("div", "ha-msg" + (m.me ? " ha-msg--me" : ""), '<span dir="' + dirOf(m.text) + '">' + esc(m.text) + "</span>");
host.appendChild(b); host.scrollTop = host.scrollHeight;
if (!stop) { enter(b, 0, "translateY(10px) scale(.7)"); pk({ index: i, me: !!m.me }); }
await Promise.race([wait(350), t]);
}
for (; i < msgs.length; i++) host.appendChild(el("div", "ha-msg" + (msgs[i].me ? " ha-msg--me" : ""), '<span dir="' + dirOf(msgs[i].text) + '">' + esc(msgs[i].text) + "</span>"));
if (w) { await t; await closeOv(w); }
};
A.screen = async function (o, pk) {
var a = o.from, b = o.to, k = o.dir === "back" ? -1 : 1;
if (a) await go(a, [{ opacity: 1, transform: "translateX(0)" }, { opacity: 0, transform: "translateX(" + -20 * k + "px)" }], { duration: 100, easing: "ease-in" });
if (a) a.hidden = true;
if (b) { b.hidden = false; pk(); await go(b, [{ opacity: 0, transform: "translateX(" + 24 * k + "px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 140, easing: OUT }); }
};
A.press = function (o) { return once(o.el, "ha-pressed", 120); };
A.toast = async function (o, pk) {
var top = o.pos !== "bottom";
var t = el("div", "ha-toast " + (top ? "ha-toast--top" : "ha-toast--bottom"), (o.icon ? "<i>" + o.icon + "</i>" : "") + "<span>" + esc(o.text || "") + "</span>");
D.body.appendChild(t); void t.offsetWidth; t.classList.add("ha-in"); pk();
await realWait(o.ms || 2000);
t.classList.remove("ha-in"); await realWait(280); t.remove();
};
A.loading = function (o, pk) {
var host = o.el, w = null, res0;
var inner = '<div class="ha-load"><div class="ha-load-bird"></div><div class="ha-load-ground"><i></i><i></i><i></i><i></i></div><div class="ha-sub">' + esc(o.text || "Загружаем") + '<em class="ha-dots"><i></i><i></i><i></i></em></div></div>';
if (host) { host.innerHTML = inner; } else { w = ov("ha-loading", inner); host = w; }
H.mascot(q(host, ".ha-load-bird"), "run"); pk();
var p = new Promise(function (res) { res0 = res; });
p.stop = function () {
if (w) closeOv(w).then(res0); else { var l = q(host, ".ha-load"); if (l) l.remove(); res0(); }
};
if (o.ms) realWait(o.ms).then(p.stop);
return p;
};
A.confetti = function (o, pk) { pk(); return H.confetti(o); };
A.sparkle = function (o) { return H.sparkle(o.el, o); };
H.play = function (name, o) {
var f = A[name];
if (!f) return Promise.reject(new Error("HAnim: нет анимации «" + name + "»"));
o = o || {};
try { return f(o, function (d) { peak(name, o, d); }) || Promise.resolve(); }
catch (e) { return Promise.reject(e); }
};
H.list = function () { return Object.keys(A); };
W.HAnim = H;
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== streak.js ===== */
try {
(function () {
const MAX_FREEZES = 2, FREEZE_EVERY = 7;
const dayStr = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const today = () => dayStr(new Date());
const addDays = (s, n) => { const [y, m, d] = s.split("-").map(Number); return dayStr(new Date(y, m - 1, d + n)); };
const diffDays = (a, b) => { const [y1, m1, d1] = a.split("-").map(Number), [y2, m2, d2] = b.split("-").map(Number);
return Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 86400000); };
function get() { return Object.assign({ count: 0, best: 0, last: null, freezes: 1, frozen: [], days: [] }, store.get("streak", {})); }
function put(s) {
s.days = s.days.slice(-60); s.frozen = s.frozen.slice(-60);
store.set("streak", s);
}
function check() {
const s = get(); let msg = null;
if (!s.last || s.count === 0) return null;
const gap = diffDays(s.last, today());
if (gap <= 1) return null;
const missed = gap - 1;
if (s.freezes >= missed) {
for (let i = 1; i <= missed; i++) s.frozen.push(addDays(s.last, i));
s.freezes -= missed;
s.last = addDays(s.last, missed);
msg = `❄️ Заморозка спасла твою серию! Пропущено дней: ${missed}. Осталось заморозок: ${s.freezes}`;
} else {
msg = `Серия из ${s.count} ${daysWord(s.count)} прервалась 😢 Начнём новую — пройди урок сегодня!`;
s.count = 0;
}
put(s);
return msg;
}
function done() {
check();
const s = get(), t = today();
if (s.last === t) return;
s.count = (s.last && diffDays(s.last, t) === 1) ? s.count + 1 : 1;
s.last = t; s.days.push(t);
s.best = Math.max(s.best, s.count);
let extra = "";
if (s.count % FREEZE_EVERY === 0 && s.freezes < MAX_FREEZES) { s.freezes++; extra = " · +1 заморозка ❄️"; }
put(s);
if (window.HAnim) {
window.streakPending = { day: s.count, extra: extra };
setTimeout(() => { if (window.streakPending && !window.streakHold) show(); }, 1500);
} else setTimeout(() => {
if (typeof showToast === "function") showToast(`🔥 Серия: ${s.count} ${daysWord(s.count)}!${extra}`);
if (typeof playSound === "function") playSound("combo");
}, 1200);
if (typeof updateToday === "function") updateToday();
}
function show() {
const p = window.streakPending;
window.streakPending = null;
if (!p || !window.HAnim) return Promise.resolve();
const s = get(), t = today(), idx = (new Date().getDay() + 6) % 7;
const week = Array.from({ length: 7 }, (_, i) => i <= idx && s.days.includes(addDays(t, i - idx)));
return HAnim.play("streak", { day: p.day, first: p.day === 1, week: week, today: idx,
onPeak: () => { if (typeof playSound === "function") playSound("combo"); } })
.then(() => { if (p.extra && typeof showToast === "function") showToast("Новая заморозка ❄️ — за 7 дней серии!"); })
.catch(() => {});
}
function daysWord(n) {
const a = n % 10, b = n % 100;
if (a === 1 && b !== 11) return "день";
if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return "дня";
return "дней";
}
function info() {
const s = get(), t = today();
const alive = s.last && diffDays(s.last, t) <= 1 ? s.count : 0;
return { count: alive, best: s.best, freezes: s.freezes, todayDone: s.last === t && s.days.includes(t), s };
}
function open() {
const { count, best, freezes, todayDone, s } = info();
let box = document.getElementById("streakSheet");
if (!box) { box = document.createElement("div"); box.id = "streakSheet"; document.body.appendChild(box); }
const WD = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"];
const t = today();
const week = Array.from({ length: 7 }, (_, i) => addDays(t, i - 6)).map(d => {
const [y, m, dd] = d.split("-").map(Number), wd = WD[new Date(y, m - 1, dd).getDay()];
const st = s.days.includes(d) ? "on" : s.frozen.includes(d) ? "ice" : d === t ? "now" : "off";
const ic = st === "on" ? "🔥" : st === "ice" ? "❄️" : st === "now" ? "⏳" : "·";
return `<div class="sk-day ${st}"><b>${ic}</b><span>${wd}</span></div>`;
}).join("");
box.innerHTML = `<div class="set-sheet">
      <div class="set-head"><b>🔥 Серия дней</b><button class="set-x" id="skClose">✕</button></div>
      <div class="sk-big">${count}<small>${daysWord(count)} подряд</small></div>
      <div class="sk-week">${week}</div>
      <p class="sk-note">${todayDone ? "Сегодня уже засчитано ✓ Возвращайся завтра!" : "Пройди сегодня один урок или квест — и серия продолжится."}</p>
      <div class="sk-row"><span>❄️ Заморозки</span><b>${"❄️".repeat(freezes) || "нет"} <small>(${freezes} из ${Math.max(MAX_FREEZES, freezes)})</small></b></div>
      <p class="sk-note">Пропустил день — заморозка потратится сама, и серия не сгорит. Новая заморозка — за каждые ${FREEZE_EVERY} дней серии.</p>
      <div class="sk-row"><span>🏆 Лучшая серия</span><b>${best} ${daysWord(best)}</b></div>
    </div>`;
box.className = "show";
box.onclick = (e) => { if (e.target === box) box.className = ""; };
document.getElementById("skClose").onclick = () => { box.className = ""; };
}
window.streakCheck = check;
window.streakDone = done;
window.streakShow = show;
window.streakInfo = info;
window.openStreak = open;
window.daysWord = daysWord;
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== pack.js ===== */
try {
(function () {
const raw = window.fetch.bind(window);
const MEDIA = "hirbis-media-1", DATA = "hirbis-data-1", KEEP = [MEDIA, DATA];
const hasCaches = typeof caches !== "undefined" && !!window.isSecureContext;
const within = (p, ms) => Promise.race([Promise.resolve(p).catch(() => null), new Promise(r => setTimeout(() => r(null), ms))]);
const opened = {};
const open = (n) => !hasCaches ? Promise.resolve(null) : (opened[n] = opened[n] || within(caches.open(n), 2000));
const mem = new Map();
const MAX = 400;
const inflight = new Map();
function remember(url, blob) {
if (mem.has(url)) return mem.get(url);
const u = URL.createObjectURL(blob);
mem.set(url, u);
if (mem.size > MAX) {
const [k, v] = mem.entries().next().value;
mem.delete(k);
setTimeout(() => URL.revokeObjectURL(v), 60000);
}
return u;
}
function get(url) {
if (!url || !mem.has(url)) return null;
const u = mem.get(url); mem.delete(url); mem.set(url, u);
return u;
}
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
function load(urls, opt) {
opt = opt || {};
const toMem = opt.mem !== false;
urls = [...new Set(urls.filter(Boolean))].filter(u => !(toMem && mem.has(u)));
if (!urls.length) return Promise.resolve();
return new Promise(res => {
let i = 0, n = 0, fin = false;
const end = () => { if (!fin) { fin = true; res(); } };
if (opt.maxMs) setTimeout(end, opt.maxMs);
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
const HE = /[א-ת]/;
const gg = (s) => typeof g === "function" ? g(s) : s;
const cleanTok = (t) => t.replace(/[?!.,]/g, "");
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
function urlsFor(objs, split) {
const c = collect(objs, split !== false);
const audio = typeof ttsFile === "function" ? c.texts.map(t => ttsFile(t)) : [];
const pics = window.wordPicUrl ? c.words.map(w => window.wordPicUrl(w)) : [];
return audio.concat(pics).filter(Boolean);
}
const noIndex = () => typeof ttsIndex !== "undefined" && !ttsIndex;
const ready = (ms) => within(Promise.all([typeof ttsReady !== "undefined" ? ttsReady : null, window.wordPicsReady || null]), ms);
const later = (objs, split) => { if (noIndex() && typeof ttsReady !== "undefined") ttsReady.then(() => load(urlsFor(objs, split), { par: 3 })).catch(() => {}); };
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
const show = setTimeout(() => {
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
function background(lesson, queue, split) {
const objs = [queue || [], lesson && lesson.words, lesson && lesson.phrases];
ready(3000).then(() => { later(objs, split); return load(urlsFor(objs, split), { par: 3 }); }).catch(() => {});
}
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
const dkey = (url) => String(url).split("#")[0].split("?")[0];
function dataPut(url, resp) { open(DATA).then(c => c && c.put(dkey(url), resp)).catch(() => {}); }
function dataGet(url) { return open(DATA).then(c => c ? within(c.match(dkey(url)), 3000) : null).catch(() => null); }
function clean() {
if (!hasCaches) return;
caches.keys().then(ns => ns.forEach(n => { if (/^hirbis-/.test(n) && !KEEP.includes(n)) caches.delete(n); })).catch(() => {});
open(MEDIA).then(c => c && c.keys().then(ks => { if (ks.length > 2500) ks.slice(0, ks.length - 2000).forEach(k => c.delete(k)); })).catch(() => {});
}
setTimeout(clean, 20000);
window.HPack = { prepare, background, get, warmLesson, dataPut, dataGet, urlsFor, load };
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== app.js ===== */
;
window.SPK = `<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.2h3.2L12 5.3c.7-.5 1.6 0 1.6.8v11.8c0 .8-.9 1.3-1.6.8l-4.8-3.9H4c-.6 0-1-.4-1-1v-3.6c0-.6.4-1 1-1z" fill="currentColor"/><path d="M16.6 8.6a4.6 4.6 0 0 1 0 6.8M19 6.2a8 8 0 0 1 0 11.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
if (window.HirbisChars && HirbisChars.wrapMascot) HirbisChars.wrapMascot();
const COURSE_LANG   = "he";
const AUTO_NEXT_MS  = 1100;
const WRONG_AUTO    = false;
const SOUND_ON      = true;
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
const FIRE = [
{ from: 0,  name: "",                    points: 10, outer: "#c9d3de", inner: "#eef2f6" },
{ from: 5,  name: "Огонь",               points: 15, outer: "#ff8a35", inner: "#ffd166" },
{ from: 10, name: "Огонь",               points: 20, outer: "#f0503a", inner: "#ffb23f" },
{ from: 15, name: "Огонь",               points: 30, outer: "#8b45f0", inner: "#e2c6ff" }
];
function maxFire() { return lesson && lesson.exam ? 3 : 2; }
function fireLevel(c) { let l = 0; FIRE.forEach((f, i) => { if (c >= f.from && i <= maxFire()) l = i; }); return l; }
const _fetch = window.fetch.bind(window);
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
let combo = 0;
let lessonPoints = 0;
const SET_DEFAULT = { theme: "auto", sfx: 80, voice: 100, music: 50, vibro: true, translit: null };
let settings = Object.assign({}, SET_DEFAULT, store.get("settings", {}));
function saveSettings() { store.set("settings", settings); applySettings(); }
const DARK_ON = false;
function applySettings() {
const b = document.body;
const twa = window.Telegram && window.Telegram.WebApp;
const tgDark = settings.theme === "auto" && twa && twa.initData && twa.colorScheme === "dark";
const dark = DARK_ON && (settings.theme === "dark" || !!tgDark);
b.classList.toggle("theme-dark", dark);
b.classList.toggle("theme-light", !dark);
b.classList.toggle("no-tr", settings.translit === false);
if (twa && !dark) {
try { if (typeof twa.setHeaderColor === "function") twa.setHeaderColor("#ffffff"); } catch (e) {}
try { if (typeof twa.setBackgroundColor === "function") twa.setBackgroundColor("#ffffff"); } catch (e) {}
try { if (typeof twa.setBottomBarColor === "function") twa.setBottomBarColor("#ffffff"); } catch (e) {}
}
}
const tg = window.Telegram ? window.Telegram.WebApp : null;
if (tg) {
tg.ready(); tg.expand();
if (typeof tg.disableVerticalSwipes === "function") { try { tg.disableVerticalSwipes(); } catch (e) {} }
const tgInsets = () => {
const full = !!tg.isFullscreen, s = tg.safeAreaInset || {}, c = tg.contentSafeAreaInset || {};
const r = document.documentElement.style;
r.setProperty("--tg-top", full ? ((s.top || 0) + (c.top || 0)) + "px" : "0px");
r.setProperty("--tg-bottom", full ? ((s.bottom || 0) + (c.bottom || 0)) + "px" : "0px");
document.documentElement.classList.toggle("tg-full", full);
};
const mobileTg = ["ios", "android"].includes(tg.platform);
if (typeof tg.onEvent === "function") ["fullscreenChanged", "safeAreaChanged", "contentSafeAreaChanged", "viewportChanged"].forEach(ev => tg.onEvent(ev, tgInsets));
tgInsets();
if (mobileTg && typeof tg.isVersionAtLeast === "function" && tg.isVersionAtLeast("8.0") && typeof tg.requestFullscreen === "function") {
try { if (!tg.isFullscreen) tg.requestFullscreen(); } catch (e) {}
}
if (typeof tg.onEvent === "function") tg.onEvent("themeChanged", () => applySettings());
}
let lesson = null;
let step = 0;
let mistakes = 0;
let queue = [];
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
const user = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
let profile = store.get("profile", null);
const STORY = {
m: { friend: "Давид", who: "твой друг детства Давид", met: "Он", ready: { he: "אני מוכן", tr: "ани мухан", ru: "я готов" } },
f: { friend: "Циля", who: "твоя бывшая одноклассница Циля", met: "Она", ready: { he: "אני מוכנה", tr: "ани мухана", ru: "я готова" } }
};
const onboardView = document.getElementById("onboarding");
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
function showOnboarding() {
homeView.hidden = true; lessonView.hidden = true; onboardView.hidden = false;
document.getElementById("ob-bird-slot").appendChild(document.getElementById("homeBird"));
startHomeBird();
let draft = { name: profile ? profile.name : (user ? user.first_name : ""), gender: profile ? profile.gender : null,
avatar: profile ? profile.avatar : null, avatarGender: profile ? profile.gender : null };
const steps = [
() => `
      <h1 class="ob-title">Шалом! Я Хибри 👋</h1>
      <p class="ob-text">Я удод — национальная птица Израиля. Научу тебя говорить на иврите. Сначала давай познакомимся!</p>
      <button class="btn blue" data-next>Привет, Хибри!</button>`,
() => `
      <h1 class="ob-title">Как тебя зовут?</h1>
      <input class="ob-input" id="ob-name" maxlength="20" placeholder="Твоё имя" value="${String(draft.name || "").replace(/[&"<>]/g, ch => ({ "&": "&amp;", '"': "&quot;", "<": "&lt;", ">": "&gt;" })[ch])}">
      <p class="ob-text small">В иврите слова меняются в зависимости от того, кто говорит. Я буду учить тебя твоей форме.</p>
      <div class="ob-gender">
        <button class="g-card ${draft.gender === "m" ? "on" : ""}" data-g="m"><span>🙋‍♂️</span>Я парень</button>
        <button class="g-card ${draft.gender === "f" ? "on" : ""}" data-g="f"><span>🙋‍♀️</span>Я девушка</button>
      </div>
      <button class="btn blue" data-next id="ob-go" ${draft.gender && draft.name ? "" : "disabled"}>Дальше</button>`,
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
() => {
const st = STORY[draft.gender];
return `
      <div class="ob-hero">${HirbisAvatar.svg(draft.avatar, { hero: true })}</div>
      <h1 class="ob-title">Твоя история</h1>
      <p class="ob-text">Представь: ты скоро переезжаешь в Израиль. Там уже 10 лет живёт ${st.who}. ${st.met} встретит тебя в аэропорту и поможет обосноваться.</p>
      <p class="ob-text">А пока я научу тебя первым словам. Кстати, вот твоя первая фраза:</p>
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
if (i === S_STORY) speak(STORY[draft.gender].ready.he, { voice: draft.gender === "f" ? "f" : "m" });
if (i === S_NICK) { if (!draft.nickOk) return; hirbisSync.chooseHandle(draft.nick); i = S_STORY; render(); return; }
if (i === 1) {
const base = draft.avatar && draft.avatarGender === draft.gender ? draft.avatar : HirbisAvatar.defaults(draft.gender);
stopHomeBird();
(HirbisAvatar.pickHero || HirbisAvatar.openEditor)(base, cfg => {
draft.avatar = cfg; draft.avatarGender = draft.gender;
onboardView.hidden = false; startHomeBird();
const needNick = window.hirbisSync && hirbisSync.active && !store.get("sync_ok", false);
i = needNick ? 2 : 3; render();
});
return;
}
if (i < steps.length - 1) { i++; render(); return; }
homeView.insertBefore(document.getElementById("homeBird"), homeView.firstChild);
profile = { name: draft.name.trim(), gender: draft.gender, avatar: draft.avatar };
store.set("profile", profile);
onboardView.hidden = true;
setGreeting();
updateHeroCard();
showHome();
if (window.showTutorial && !store.get("tutorSeen", false)) setTimeout(() => showTutorial(), 400);
};
}
render();
}
updateToday();
document.getElementById("reset-profile").onclick = showOnboarding;
async function resetAll() {
const ver = window.hirbisSync ? await hirbisSync.reset() : null;
const keep = ["hirbis_sync_ok", "hirbis_sync_me"].concat(ver ? [] : ["hirbis_sync_ver"]);
try { Object.keys(localStorage).filter(k => k.startsWith("hirbis_") && !keep.includes(k)).forEach(k => localStorage.removeItem(k)); } catch (e) {}
if (ver) try { localStorage.setItem("hirbis_sync_ver", JSON.stringify(ver)); } catch (e) {}
location.replace(location.pathname + "?reset=" + Date.now() + location.hash);
}
document.getElementById("reset-all").onclick = (e) => {
const b = e.currentTarget;
vibrate("warning");
if (tg && tg.showConfirm && tg.initData) {
tg.showConfirm("Начать сначала? Весь прогресс, очки и герой сотрутся.", ok => { if (ok) resetAll(); });
return;
}
if (!b.classList.contains("confirm")) {
b.classList.add("confirm"); b.textContent = "Точно? Всё сотрётся. Нажми ещё раз";
clearTimeout(b.t); b.t = setTimeout(() => { b.classList.remove("confirm"); b.textContent = "Начать сначала"; }, 4000);
return;
}
resetAll();
};
function myAvatar() { return (profile && profile.avatar) || HirbisAvatar.defaults(profile ? profile.gender : "m"); }
function updateHeroCard() { document.getElementById("heroIcon").innerHTML = HirbisAvatar.svg(myAvatar(), { view: "head" }); }
updateHeroCard();
document.getElementById("go-hero").onclick = () => {
stopHomeBird();
(HirbisAvatar.pickHero || HirbisAvatar.openEditor)(myAvatar(), cfg => {
if (profile) { profile.avatar = cfg; store.set("profile", profile); }
updateHeroCard(); showHome();
});
};
const rig = document.getElementById("rig");
const bubble = document.getElementById("bubble");
const carry = document.getElementById("carry");
const GIFTS = ["fig", "passion", "pita", "shawarma", "olive"];
const IDLE_MS = 7000;
const IDLE_AGAIN_MS = 25000;
let birdBusy = false, idleTimer = null, waveTimer = null, tripTimer = null;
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
if (homeM) homeM.talk(Math.min(ms, 1600));
clearTimeout(say.t); say.t = setTimeout(() => bubble.classList.remove("show"), ms);
}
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
if (withGift) {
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
waveTimer = setInterval(birdWave, 5000);
tripTimer = setInterval(() => { if (Math.random() < 0.5) birdTrip(true); }, 17000);
resetIdle();
}
function stopHomeBird() { clearInterval(waveTimer); clearInterval(tripTimer); clearTimeout(idleTimer); }
["pointerdown", "touchstart", "keydown", "scroll"].forEach(ev =>
document.addEventListener(ev, () => { if (birdOnScreen()) resetIdle(); }, { passive: true }));
function birdOnScreen() { return !homeView.hidden || !onboardView.hidden; }
rig.onclick = () => {
birdWave();
say(random(["Шалом! 👋", "Погнали учиться!", "Я удод, кстати 🙂", "Ой, щекотно!", "יאללה! Поехали!"]), 1800);
};
setGreeting();
if (!profile) showOnboarding(); else {
startHomeBird();
if (!store.get("tutorSeen", false)) setTimeout(() => { if (window.showTutorial && !document.getElementById("home").hidden) showTutorial(); }, 1200);
else setTimeout(offerResume, 700);
}
document.getElementById("go-learn").onclick = () => showPath();
document.getElementById("home-settings").onclick = () => openSettings();
document.getElementById("go-alphabet").onclick = () => {
if (typeof window.openAlphabet !== "function") { showToast("Алфавит загружается… попробуй ещё раз"); return; }
stopHomeBird();
if (!document.getElementById("alphabetCss")) {
const l = document.createElement("link");
l.id = "alphabetCss"; l.rel = "stylesheet"; l.href = "alphabet.css?v=" + (window.ALPHABET_V || Date.now());
document.head.appendChild(l);
}
document.querySelectorAll("body > section").forEach(sec => sec.hidden = sec.id !== "alphabet");
if (tg && tg.BackButton) tg.BackButton.show();
window.openAlphabet(document.getElementById("alphabet"));
};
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
const BACK_SHEETS = ["#frChat.show", "#syAdminSheet.show", "#syFeedback.show", "#syNotice.show", "#frProfile.show", "#plusSheet.show",
"#streakSheet.show", "#settings.show", "#mgNeed.show", "#ptSheet.show", "#tmTopSheet.show", "#wdHow.show", "#resumeSheet.show", ".p-pop"];
function sheetShown(el) { const cs = getComputedStyle(el); return cs.display !== "none" && cs.visibility !== "hidden"; }
function topSheet() { for (const sel of BACK_SHEETS) { const el = document.querySelector(sel); if (el && sheetShown(el)) return el; } return null; }
function closeTopSheet() {
const el = topSheet(); if (!el) return false;
const x = el.querySelector("#chBack, #frBack, .set-x, .set-back, .pl-x, [data-close]");
if (x) x.click();
else if (el.classList.contains("show") && el.id !== "settings" && el.id !== "streakSheet") { el.classList.remove("show"); setTimeout(() => { if (!el.classList.contains("show")) el.remove(); }, 250); }
else if (el.classList.contains("show")) el.classList.remove("show");
else el.remove();
return true;
}
function syncBack() {
syncBack.raf = 0;
if (!tg || !tg.BackButton || (tg.isVersionAtLeast && !tg.isVersionAtLeast("6.1"))) return;
const need = (homeView.hidden && onboardView.hidden) || !!topSheet() || !!document.querySelector("#heroPick, #tipSheet, .wm-sheet");
const now = typeof tg.BackButton.isVisible === "boolean" ? tg.BackButton.isVisible : syncBack.last;
if (need !== now) { need ? tg.BackButton.show() : tg.BackButton.hide(); }
syncBack.last = need;
}
new MutationObserver(() => { if (!syncBack.raf) syncBack.raf = requestAnimationFrame(syncBack); })
.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden"] });
function goBack() {
syncBack.last = undefined;
if (closeTopSheet()) return;
if (!document.getElementById("alphabet").hidden && typeof window.alphabetBack === "function" && window.alphabetBack()) return;
const tipW = document.getElementById("tipSheet");
if (tipW) { tipW.remove(); return; }
if (!document.getElementById("quest").hidden && window.q2AskExit && q2AskExit()) return;
if (!document.getElementById("quest").hidden && window.q2Hush) q2Hush();
if (window.cardMicStop) { try { cardMicStop(); } catch (e) {} }
const csW = document.getElementById("csPlay");
if (csW) { if (csW._stop) csW._stop(); csW.remove(); return; }
const hpW = document.getElementById("heroPick");
if (hpW) { hpW.remove(); if (!homeView.hidden) startHomeBird(); return; }
if (!onboardView.hidden) return;
const exClose = document.getElementById("exClose");
if (!lessonView.hidden && lesson && step < queue.length && !document.getElementById("exAsk") && exClose && !lesson.review && !lesson.practice) { exClose.click(); return; }
["exAsk", "hOut", "q2Ask"].forEach(id => { const w = document.getElementById(id); if (w) w.remove(); });
document.querySelectorAll(".wm-sheet").forEach(w => { w.remove(); if (w._done) w._done(); });
if (window.track) {
if (!lessonView.hidden && lesson && step < queue.length) track("lesson_exit", lessonTag(lesson));
else if (!document.getElementById("quest").hidden && typeof quest !== "undefined" && quest && !quest._ended) track("quest_exit", quest.id);
}
if (!lessonView.hidden || !document.getElementById("quest").hidden) showPath();
else if (!document.getElementById("numbers").hidden && window.Numbers) Numbers.leave();
else if (!document.getElementById("hanukkah").hidden && window.HK) HK.back();
else showHome();
window.dispatchEvent(new Event("hirbis:back"));
}
window.goBack = goBack;
if (tg && tg.BackButton) tg.BackButton.onClick(goBack);
function setIconHero(lessonId) {
const ch = course && course.chapters.find(c => c.levels.some(l => (l.lessons || []).includes(lessonId)));
const hero = ch && ch.hero;
window.iconHero = hero ? hero[profile && profile.gender === "f" ? "f" : "m"] : null;
}
function startLesson(id) {
if (typeof id === "string" && id.startsWith("rev-") && window.startReview) { const m = id.match(/^rev-(.+)-(\d+)$/); if (m) { startReview(m[1], +m[2] - 1); return; } }
if (typeof id === "string" && id.startsWith("gate-") && window.startGate) { startGate(id.slice(5)); return; }
const given = typeof id === "object" && id ? id : null;
if (given) id = given.id;
if (window.Hearts && !(given && (given.practice || given.review)) && !(Hearts.freeId && Hearts.freeId(id)) && Hearts.n() <= 0) { Hearts.outModal(); return; }
stopHomeBird();
document.querySelectorAll("body > section").forEach(sec => sec.hidden = sec.id !== "lesson");
if (tg && tg.BackButton) tg.BackButton.show();
step = 0; mistakes = 0; lessonPoints = 0;
combo = 0; store.set("combo", 0);
bar.style.width = "0%";
bar.classList.remove("hot", "max", "run");
updateCombo(false);
if (window.showLoading) showLoading(screen, "Готовим урок"); else screen.textContent = "Загрузка…";
setIconHero(id);
(given ? Promise.resolve(JSON.parse(JSON.stringify(given))) : fetch(`content/${COURSE_LANG}/lessons/${id}.json`).then(response => response.json()))
.then(data => {
data.title = g(data.title);
data.words = data.words.map(w => Object.assign({}, w, { he: g(w.he), tr: g(w.tr), ru: g(w.ru) }));
data.phrases = (data.phrases || []).map(w => Object.assign({}, w, { he: g(w.he), tr: g(w.tr), ru: g(w.ru), _raw: w._raw || (/\{[mf]:/.test(w.he + w.ru + (w.tr || "")) ? { he: w.he, tr: w.tr, ru: w.ru } : undefined) }));
lesson = data;
queue = [...lesson.exercises];
if (window.track) track("lesson_start", lessonTag(lesson));
if (window.Hearts) Hearts.render();
const my = lesson;
const ready = window.HPack ? HPack.prepare(lesson, queue, screen, () => lesson === my && !lessonView.hidden)
: Promise.resolve(ttsPreload(lesson.words.map(w => w.he).concat(lesson.phrases.map(p => p.he))));
ready.then(() => { if (lesson === my && !lessonView.hidden) askTranslit(showStep); });
})
.catch(() => { screen.textContent = "Не удалось загрузить урок 😕"; });
}
const RESUME_MS = 12 * 3600 * 1000;
function lessonSaveNow(at) {
if (at == null) at = step;
if (!lesson || lessonView.hidden) return;
if (at >= queue.length) { lessonSaveClear(); return; }
if (!lesson._friend && typeof lessonFriendHTML === "function") lessonFriendHTML();
store.set("lessonSave", { t: Date.now(), v: 1, lesson, queue, step: at, mistakes, lessonPoints, combo });
}
function lessonSaveClear() { try { localStorage.removeItem("hirbis_lessonSave"); } catch (e) {} }
new MutationObserver(() => { if (lessonView.hidden) lessonSaveClear(); }).observe(lessonView, { attributes: true, attributeFilter: ["hidden"] });
function resumeLesson(s) {
const L = s.lesson;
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
if (window.track) track("lesson_start", lessonTag(lesson));
showStep();
}
function offerResume() {
const s = store.get("lessonSave", null);
if (!s || s.v !== 1 || !s.lesson || !Array.isArray(s.queue) || Date.now() - s.t > RESUME_MS || !(s.step < s.queue.length)) { lessonSaveClear(); return; }
if (homeView.hidden || document.querySelector(".tu, #heroPick, #resumeSheet")) return;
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
let used = false;
const close = () => { used = true; w.style.pointerEvents = "none"; w.classList.remove("show"); setTimeout(() => w.remove(), 250); };
w.querySelector("#resGo").onclick = () => { if (used) return; close(); resumeLesson(s); };
w.querySelector("#resNo").onclick = () => { if (used) return; close(); lessonSaveClear(); };
}
function lessonTag(l) { return l ? String(l.id) + (l.part != null ? ".p" + (l.part + 1) : "") : ""; }
function showStep() {
if (lessonView.hidden) return;
document.body.classList.add("in-lesson");
bar.style.width = (step / queue.length * 100) + "%";
if (step >= queue.length) { showFinish(); return; }
const ex = queue[step];
lessonSaveNow();
document.querySelectorAll(".ex-bottom").forEach(e => e.remove());
screen.classList.toggle("ex", ex.type !== "card" && ex.type !== "phrase_card");
if (ex.type === "card" && window.showWordCard) showWordCard(ex);
else if (ex.type === "phrase_card") { if (window.showPhraseCard) showPhraseCard(ex); else goNext(); }
else if (ex.type === "choose_translation") showChooseTranslation(ex);
else if (ex.type === "choose_hebrew") showChooseHebrew(ex);
else if (ex.type === "listen") { if (noListen()) showChooseTranslation(ex); else showListen(ex); }
else if (ex.type === "build_phrase") showBuildPhrase(ex);
else if (ex.type === "match_pairs") showMatchPairs(ex);
else if (ex.type === "blitz") showBlitz(ex);
else { step++; showStep(); return; }
screen.classList.remove("slide-out");
screen.classList.add("slide-in");
}
function goNext() {
hideFeedback();
if (window.Hearts && Hearts.out()) { Hearts.outModal(); return; }
screen.classList.remove("slide-in");
screen.classList.add("slide-out");
setTimeout(() => { step++; showStep(); }, 250);
}
const ASK_TR = [
"Что значит это слово?", "Как это перевести?", "Слышал{m:}{f:а} такое? Что это значит?",
"Я тут часто это слышу. Это…", "Проверим! Что это значит?", "Ну-ка, переведи!"
];
const ASK_HE = [
"Как сказать на иврите «$»?", "Помоги: как будет «$»?", "А как на иврите «$»?",
"Представь, нужно сказать «$». Что скажешь?", "Вспомнишь, как будет «$»?"
];
const askBag = {};
function ask(list, key) {
if (!askBag[key] || !askBag[key].length) askBag[key] = shuffle([...list]);
return g(askBag[key].pop());
}
let hostTimer = null;
function hostAct(name, ms) {
const f = document.querySelector(".host-fig");
if (!f) return;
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
if ([...f.classList].some(c => c.startsWith("act-"))) return;
const acts = [["wave", 1700], ["eat", 2600], ["think", 1800], ["thumb", 1400], ["eat", 2600]];
const [n, ms] = acts[Math.floor(Math.random() * acts.length)];
hostAct(n, ms);
}, 4200);
}
const TASK = { tr: "Выбери перевод", he: "Как это на иврите?", listen: "Что ты слышишь?", build: "Переведи фразу",
match: "Найди пары", blitz: "Блиц: 30 секунд!" };
const HOST_NPC = ["seller", "waitress", "grocer", "vendor", "driver", "neighbor", "doctor", "clerk"];
function lessonFriendHTML() {
const gnd = profile ? profile.gender : "m", H = window.HirbisChars;
const old = () => window.friendFigureSVG ? window.friendFigureSVG(gnd) : "";
if (!H || !window.charImgHTML || !lesson) return old();
if (!lesson._friend || !H.has(lesson._friend)) {
const main = gnd === "f" ? "tzila" : "david", other = gnd === "f" ? "david" : "tzila";
const pick = (list) => { list = list.filter(id => H.has(id)); return list.length ? list[Math.floor(Math.random() * list.length)] : null; };
const r = Math.random();
lesson._friend = (r < .45 ? null : r < .65 ? pick([other]) : r < .8 ? pick([gnd === "f" ? "igor" : "talia"]) : pick(HOST_NPC)) || main;
}
return H.has(lesson._friend) ? charImgHTML(lesson._friend) : old();
}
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
setTimeout(() => hostAct("talk", 1300), 60);
hostIdle();
const isImg = fig.indexOf('class="ci') >= 0;
return repTagHTML() + `<h2 class="ex-title">${title}</h2>` + (inner ? `<div class="host${isImg ? " host-img" : ""}">
      <div class="host-fig${isImg ? " ci-host" : ""}">${fig}${isImg ? "" : `<img class="host-food" src="assets/gift-shawarma.png" alt="">`}</div>
      <div class="host-bubble">${inner}</div>
    </div>` : "");
}
function checkBar(onCheck) {
const wrap = document.createElement("div");
wrap.className = "ex-bottom";
wrap.innerHTML = `<button class="ex-check" disabled>ПРОВЕРИТЬ</button>`;
document.querySelectorAll(".ex-bottom").forEach(e => e.remove());
document.body.appendChild(wrap);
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
function distractors(word, n) {
const seen = new Set([word.ru, word.he]), out = [];
shuffle(lesson.words.filter(w => w !== word)).forEach(w => { if (out.length < n && !seen.has(w.ru) && !seen.has(w.he)) { seen.add(w.ru); seen.add(w.he); out.push(w); } });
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
btn._say = () => speak(opt.he, { audio: opt.audio });
box.appendChild(btn);
});
pickable(box, (btn) => checkAnswer(btn, !!btn.dataset.right, ex, word));
}
const ASK_LISTEN = [
"Послушай, что я скажу. Что это значит?", "Угадай на слух!", "Слушай внимательно… Что я сказал{m:}{f:а}?",
"Я скажу слово, а ты переведи", "Закрой глаза и послушай. Что это?"
];
const ASK_BUILD = [
"Собери фразу: «$»", "Как сказать: «$»? Собери из слов", "Представь, что говоришь продавцу: «$»",
"Скажи по-нашему, на иврите: «$»"
];
const ASK_MATCH = ["Соедини пары: слово — перевод", "Быстро! Найди пары", "Проверим память: найди пары"];
const NO_LISTEN_MIN = 15;
function noListen() { return Date.now() < store.get("nolisten_until", 0); }
function noListenText() {
const t = new Date(store.get("nolisten_until", 0));
return `${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
}
function setNoListen(on) {
store.set("nolisten_until", on ? Date.now() + NO_LISTEN_MIN * 60000 : 0);
ttsReq++;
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
showChooseTranslation(ex);
};
box.after(nl);
}
const cleanTok = (t) => t.replace(/[?!.,]/g, "");
function showBuildPhrase(ex) {
const ph = lesson.phrases[ex.phrase];
const target = ph.he.split(" ").map(cleanTok);
const extraW = shuffle(lesson.words.filter(w => !w.he.includes(" ") && !target.includes(w.he))).slice(0, 2);
const extra = extraW.map(w => w.he);
const tiles = shuffle([...target, ...extra]);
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
if (window.HAnim && !HAnim.reduced) {
b._fly = true;
setTimeout(() => { b._fly = false; }, 450);
HAnim.play("chipMove", { el: b, to: toLine ? line : pool }).catch(() => {}).then(() => { b._fly = false; });
} else (toLine ? line : pool).appendChild(b);
refresh();
};
pool.appendChild(b);
});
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
function showMatchPairs(ex) {
const seen = new Set();
const nPairs = lesson.part === 0 || lesson.part === 1 ? Math.max(2, Math.min(4, lesson.newCount || 4)) : 4;
const pairs = shuffle(lesson.words.slice(0, lesson.newCount || lesson.words.length))
.concat(lesson.part === 0 || lesson.part === 1 ? [] : shuffle(lesson.words))
.filter(w => !seen.has(w.ru) && !seen.has(w.he) && seen.add(w.ru) && seen.add(w.he)).slice(0, nPairs);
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
b.onpointerdown = (e) => { e.preventDefault(); b.onclick(); };
b.onclick = () => {
if (b.disabled || b._busy) return;
b._busy = true; setTimeout(() => b._busy = false, 250);
if (side === "he") speak(w.he, { audio: w.audio });
if (pick && pick.b === b) { b.classList.remove("sel"); pick = null; return; }
if (!pick || pick.side === side) {
if (pick) pick.b.classList.remove("sel");
pick = { b, w, side }; b.classList.add("sel"); playSound("pop"); return;
}
if (pick.w === w) {
[pick.b, b].forEach(x => { x.classList.remove("sel"); x.classList.add("ok"); x.disabled = true;
if (window.HAnim) HAnim.sparkle(x, { corners: true, count: 4 }); });
playSound("pop"); vibrate("success");
pick = null; left--;
if (left === 0) setTimeout(() => checkAnswer(document.createElement("button"), !hadError, ex,
{ ru: "пары", he: "", tr: "" }, hadError ? "Были ошибки в парах — повторим это задание в конце урока" : ""), 400);
} else {
hadError = true;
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
const BLITZ_SEC = 30;
function showBlitz(ex) {
const pool = lesson.words.filter((w, i, arr) => arr.findIndex(x => x.ru === w.ru) === i);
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
let ring = null;
if (window.HAnim) {
const top = box.querySelector(".bl-top");
top.classList.add("has-ring");
top.innerHTML = `<div class="bl-ring" id="blRing"></div><b id="blTime" hidden>${left}</b>`;
ring = HAnim.play("blitz", { el: document.getElementById("blRing"), seconds: BLITZ_SEC, onPeak: () => playSound("pop") });
}
const timer = setInterval(() => {
if (!box.isConnected || lessonView.hidden) { over = true; clearInterval(timer); if (ring && ring.stop) ring.stop(); return; }
left--; document.getElementById("blTime").textContent = left;
if (left <= 5) document.getElementById("blTime").classList.add("hot");
if (left <= 0) finish();
}, 1000);
const next = () => {
if (over) return;
let w; do { w = random(pool); } while (pool.length > 1 && w === last);
last = w;
const wrong = random(pool.filter(x => x !== w));
const el = document.getElementById("blWord");
el.textContent = w.he; el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop");
document.getElementById("blTr").textContent = w.tr || "";
speak(w.he, { audio: w.audio });
const opts = document.getElementById("blOpts");
opts.innerHTML = "";
shuffle([w, wrong]).forEach(o => {
const b = document.createElement("button");
b.className = "bl-opt"; b.textContent = o.ru;
b.onpointerdown = (e) => { e.preventDefault(); pick(o === w, b); };
opts.appendChild(b);
});
};
const pick = (ok, b) => {
if (over) return;
total++;
if (ok) { right++; document.getElementById("blOk").textContent = right; playSound("pop"); b.classList.add("ok"); hostAct("thumb", 500); }
else { playSound("wrong"); vibrate("error"); b.classList.add("no"); }
setTimeout(next, ok ? 180 : 420);
};
const finish = () => {
if (over) return; over = true; clearInterval(timer);
if (ring && ring.stop) ring.stop();
const soft = /^a1-1-\d+$/.test(String(lesson.id));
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
function checkAnswer(btn, isRight, ex, word, wrongDetail) {
if (lessonView.hidden) return;
document.querySelectorAll(".ex-bottom").forEach(e => e.remove());
if (!isRight && window.Hearts) Hearts.lose();
const all = document.querySelectorAll(".option");
all.forEach(b => {
b.disabled = true;
if (b.dataset.right) b.classList.add("right");
else if (b !== btn) b.classList.add("dim");
});
hostAct(isRight ? "cheer" : "oops", isRight ? 1300 : 1500);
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
if (level > before) {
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
if (ex && ex.word != null && lesson) (lesson._missed = lesson._missed || {})[ex.word] = 1;
queue.push(ex);
playSound("wrong");
vibrate("error");
flashRed();
showFeedback(false, wrongDetail ? "Не страшно!" : "Правильный ответ:", wrongDetail || `${word.ru} — ${word.he} (${word.tr})`);
if (WRONG_AUTO && !window.HAnim) setTimeout(goNext, 2500);
}
lessonSaveNow(step + 1);
}
function showFeedback(good, title, detail) {
if (window.HAnim) {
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
requestAnimationFrame(() => requestAnimationFrame(() => feedback.classList.add("show")));
}
function hideFeedback() { feedback.classList.remove("show"); const b = document.querySelector(".ha-banner"); if (b) b.remove();
document.querySelectorAll(".ex-bottom").forEach(e => e.remove()); }
new MutationObserver(() => document.body.classList.toggle("in-lesson", !lessonView.hidden))
.observe(lessonView, { attributes: true, attributeFilter: ["hidden"] });
function reportTask() {
const ex = queue[step] || {}, list = store.get("reports", []);
list.push({ lesson: lesson && lesson.id, n: step, type: ex.type, word: ex.word || ex.answer || "", at: Date.now() });
store.set("reports", list.slice(-50));
showToast("Спасибо! Отметили это задание 🚩");
}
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
function updateCombo(bump) {
if (combo < 1) { comboBox.innerHTML = ""; comboBox.className = "combo"; return; }
comboBox.className = "combo lvl" + fireLevel(combo);
comboBox.innerHTML = `${flameSVG(fireLevel(combo))}<span>${combo}</span>`;
if (bump) { comboBox.classList.remove("bump"); void comboBox.offsetWidth; comboBox.classList.add("bump"); }
}
function showMilestone(level) {
const f = FIRE[level];
if (window.HAnim) {
if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred("heavy");
return HAnim.play("combo", {
level: f.from, text: f.from < 15 ? `ОГОНЬ! +${f.points} за ответ` : undefined,
onPeak: (d) => {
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
let n = 0; const num = document.getElementById("msNum");
const tick = setInterval(() => { n++; num.textContent = n; if (n >= f.from) clearInterval(tick); }, 500 / f.from);
playSound("combo");
if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred("heavy");
setTimeout(() => milestone.classList.remove("show"), 1900);
return new Promise(r => setTimeout(r, 1900));
}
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
function showFinish() {
lessonSaveClear();
bar.style.width = "100%";
screen.classList.remove("ex");
const isPart = lesson.partsTotal > 0 && window.finishLessonPart;
if (lesson.practice && window.Hearts) Hearts.gain(1);
if (window.track) track("lesson_end", lessonTag(lesson));
const noMark = lesson.practice || lesson.id === "repeat";
const gateFirst = String(lesson.id).startsWith("gate-") && !doneLessons().includes(lesson.id);
if (!isPart && !noMark) markDone(lesson.id);
window.streakHold = !!window.HAnim;
if (typeof streakDone === "function") streakDone();
const perfect = mistakes === 0;
if (perfect) {
store.set(todayKey(), store.get(todayKey(), 0) + lessonPoints);
lessonPoints *= 2;
if (!isPart && !noMark) markPerfect(lesson.id);
}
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
if (k >= 0 && k + 1 < L.length) store.set("level_" + C.id, k + 1);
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
const finLesson = lesson;
if (finNext) finNext.onclick = () => startLessonPart(lid, pr.next);
if (finAgain) finAgain.onclick = () => isPart ? startLessonPart(lid, lpart)
: lexam && window.startExam && course ? startExam(course.chapters[0])
: lid === "repeat" && window.WordMarks ? WordMarks.startRepeat() : startLesson(lid);
if (finAgain && lpractice) finAgain.remove();
if (window.WordMarks) { try { WordMarks.finishBox(lesson, document.getElementById("wmBox")); } catch (e) {} }
setTimeout(() => playSound("finish"), 900);
if (window.HAnim) {
const fb = document.getElementById("finBird");
if (fb) { const m = HAnim.mascot(fb, "idle", { size: 120 }); setTimeout(() => { if (fb.isConnected) m.set("happy", { size: 120 }); }, 2300); }
HAnim.play("lessonEnd", { cards: false, title: String(lesson.id).startsWith("exam-") ? lesson.title + " сдан!" : partTitle || (pr.gold ? "Идеальный урок!" : "Урок пройден!") })
.then(() => perfect ? HAnim.play("perfect", { xp: lessonPoints / 2, onPeak: () => playSound("combo") }) : null)
.then(() => window.WordMarks && WordMarks.askSheet ? WordMarks.askSheet(finLesson) : null)
.then(() => { window.streakHold = false; return window.streakShow ? streakShow() : null; })
.catch(() => { window.streakHold = false; });
}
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
function shuffle(list) {
for (let i = list.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
[list[i], list[j]] = [list[j], list[i]];
}
return list;
}
function random(list) { return list[Math.floor(Math.random() * list.length)]; }
let currentAudio = null;
let ttsIndex = null;
const ttsReady = fetch(`content/${COURSE_LANG}/audio/tts/index.json?v=${Math.floor(Date.now() / 4194304)}`).then(r => r.ok ? r.json() : null)
.then(j => { if (j) ttsIndex = { v: j.v, m: new Set(j.m || []), f: new Set(j.f || []), r: j.r || {} }; }).catch(() => {});
const ttsPlayer = typeof Audio === "function" ? new Audio() : null;
let ttsReq = 0;
if (ttsPlayer) {
ttsPlayer.preload = "auto";
const unlock = () => {
document.removeEventListener("pointerdown", unlock, true);
if (ttsPlayer.src && !ttsPlayer.paused) return;
ttsPlayer.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
ttsPlayer.play().then(() => ttsPlayer.pause()).catch(() => {});
};
document.addEventListener("pointerdown", unlock, true);
}
function ttsPreload(texts) {
ttsReady.then(() => (texts || []).forEach(t => { const s = ttsFile(t); if (s) fetch(s).catch(() => {}); }));
}
function ttsName(s) {
s = String(s).trim().replace(/\s+/g, " ");
let h = 2166136261;
for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
return h.toString(16).padStart(8, "0") + "-" + s.length;
}
function ttsFile(text, voice) {
if (!ttsIndex || !text) return null;
const v = voice || (profile && profile.gender === "f" ? "f" : "m"), n = ttsName(text);
if (!ttsIndex[v].has(n)) return null;
const r = ttsIndex.r[v] && ttsIndex.r[v][n];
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
if (req !== ttsReq) return;
const src = audio ? `content/${COURSE_LANG}/audio/${audio}` : ttsFile(text, opts && opts.voice);
if (!src || !ttsPlayer) { ttsFallback(text); return; }
ttsPlayer.src = (window.HPack && HPack.get(src)) || src;
ttsPlayer.volume = settings.voice / 100;
currentAudio = ttsPlayer;
ttsPlayer.play().catch(e => { if (req === ttsReq && !(e && e.name === "AbortError")) ttsFallback(text); });
setTimeout(() => {
if (req !== ttsReq || currentAudio !== ttsPlayer) return;
if (ttsPlayer.currentTime > 0 || (!ttsPlayer.paused && ttsPlayer.readyState >= 3)) return;
ttsPlayer.pause(); ttsFallback(text);
}, 2000);
};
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
function vibrate(kind) {
if (!settings.vibro) return;
if (!tg || !tg.HapticFeedback) return;
try {
if (["light", "medium", "heavy", "rigid", "soft"].includes(kind)) tg.HapticFeedback.impactOccurred(kind);
else tg.HapticFeedback.notificationOccurred(kind);
} catch (e) {}
}
let audioCtx = null;
const SOUNDS = {
right:  { wave: "sine",     notes: [[660, 0, .12], [880, .1, .2]] },
wrong:  { wave: "triangle", notes: [[220, 0, .18], [180, .14, .25]] },
finish: { wave: "sine",     notes: [[523, 0, .15], [659, .15, .15], [784, .3, .15], [1047, .45, .35]] },
pop:    { wave: "sine",     notes: [[520, 0, .07], [780, .05, .09]] },
combo:  { wave: "triangle", notes: [[784, 0, .1], [988, .08, .1], [1175, .16, .1], [1568, .24, .3]] }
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
gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), now + start + 0.02);
gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
osc.connect(gain).connect(audioCtx.destination);
osc.start(now + start);
osc.stop(now + start + dur + 0.05);
});
} catch (e) {  }
}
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
function autoMode() { return store.get("testmode", false) === true && store.get("autoplay", false) === true; }
function ruMode() { return store.get("testmode", false) === true && store.get("allru", false) === true; }
function testHash(t) { let h = 7; for (const c of String(t)) h = (h * 31 + c.charCodeAt(0)) % 1000003; return h; }
function afterTestToggle() {
openSettings();
if (!document.getElementById("path").hidden && typeof renderPath === "function") renderPath();
}
function closeSettings() { const b = document.getElementById("settings"); if (b) b.className = ""; }
function askTranslit(then) {
if (settings.translit !== null) { then(); return; }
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
const RISK_FROM = 19 * 60 + 30;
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
if (window.HAnim && m.startsWith("❄️") && typeof streakInfo === "function") HAnim.play("freeze", { day: streakInfo().count, text: m.replace("❄️ ", "") });
else showToast(m);
}, 900);
updateToday();
}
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
/* ===== lipsync.js ===== */
try {
(function () {
if (typeof ttsPlayer === "undefined" || !ttsPlayer) return;
const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
if (!OAC) return;
const STEP = 0.025;
const cache = new Map();
let decoder = null;
let env = null, timer = 0, linger = 0, targets = [], since = 0, open = false;
function decode(buf) {
if (!decoder) decoder = new OAC(1, 22050, 22050);
return new Promise((ok, bad) => {
const p = decoder.decodeAudioData(buf, ok, bad);
if (p && p.catch) p.catch(bad);
});
}
function envelope(ab) {
const d = ab.getChannelData(0), n = Math.max(1, Math.round(ab.sampleRate * STEP)), out = new Float32Array(Math.ceil(d.length / n));
for (let i = 0; i < out.length; i++) {
let s = 0; const a = i * n, b = Math.min(d.length, a + n);
for (let j = a; j < b; j += 2) s += d[j] * d[j];
out[i] = Math.sqrt(s / Math.max(1, (b - a) / 2));
}
for (let i = 1; i < out.length - 1; i++) out[i] = (out[i - 1] + 2 * out[i] + out[i + 1]) / 4;
const loud = Array.from(out).sort((x, y) => x - y)[Math.floor(out.length * 0.9)] || 1;
for (let i = 0; i < out.length; i++) out[i] = Math.min(1, out[i] / loud);
return out;
}
function remember(src, e) { if (cache.size > 80) cache.delete(cache.keys().next().value); cache.set(src, e); return e; }
function load(src) {
if (cache.has(src)) return Promise.resolve(cache.get(src));
return fetch(src).then(r => r.ok ? r.arrayBuffer() : Promise.reject("net"))
.then(buf => decode(buf).then(envelope).then(e => remember(src, e), () => remember(src, null)))
.catch(() => null);
}
const speakers = () => [...document.querySelectorAll(".talking .ci, .act-talk .ci, .ci.talking")].filter(el => !el.closest("[hidden]"));
function setOpen(on) {
if (on === open) return;
open = on;
targets.forEach(el => el.classList.toggle("lip-open", on));
}
function stop() {
clearTimeout(timer); timer = 0; clearInterval(linger); linger = 0;
env = null; open = false; targets = [];
document.querySelectorAll(".ci.lip-on, .ci.lip-open").forEach(el => { el.classList.remove("lip-on", "lip-open"); delete el.dataset.lv; });
document.body.classList.remove("lipsync");
}
function finish() {
clearTimeout(timer); timer = 0;
setOpen(false); env = null;
targets.forEach(el => { el.dataset.lv = "0"; });
clearInterval(linger);
linger = setInterval(() => {
const now = speakers();
document.querySelectorAll(".ci.lip-on").forEach(el => { if (!now.includes(el)) { el.classList.remove("lip-on", "lip-open"); delete el.dataset.lv; } });
if (!document.querySelector(".ci.lip-on")) stop();
}, 200);
}
function tick() {
timer = 0;
if (!env || ttsPlayer.paused) return;
if (performance.now() - since < 600) speakers().forEach(el => { if (!targets.includes(el)) { targets.push(el); el.classList.add("lip-on"); if (open) el.classList.add("lip-open"); } });
const v = env[Math.floor(ttsPlayer.currentTime / STEP)] || 0;
setOpen(open ? v > 0.18 : v > 0.32);
const lv = !open ? "0" : v > 0.8 ? "3" : v > 0.55 ? "2" : "1";
targets.forEach(el => { if (el.dataset.lv !== lv) el.dataset.lv = lv; });
timer = setTimeout(tick, 33);
}
ttsPlayer.addEventListener("loadstart", () => {
const src = ttsPlayer.currentSrc || ttsPlayer.src;
if (!src || src.startsWith("data:")) return;
stop();
speakers().forEach(el => el.classList.add("lip-on"));
const same = () => (ttsPlayer.currentSrc || ttsPlayer.src) === src;
setTimeout(() => { if (!env && same()) speakers().forEach(el => el.classList.add("lip-on")); }, 120);
setTimeout(() => { if (!env && same() && ttsPlayer.paused) stop(); }, 2500);
});
ttsPlayer.addEventListener("error", stop);
ttsPlayer.addEventListener("playing", () => {
const src = ttsPlayer.currentSrc || ttsPlayer.src;
if (!src || src.startsWith("data:")) return;
load(src).then(e => {
if ((ttsPlayer.currentSrc || ttsPlayer.src) !== src) return;
if (!e || ttsPlayer.paused) { stop(); return; }
stop();
env = e; since = performance.now();
speakers().forEach(el => { targets.push(el); el.classList.add("lip-on"); });
document.body.classList.add("lipsync");
tick();
});
});
ttsPlayer.addEventListener("ended", finish);
ttsPlayer.addEventListener("pause", () => { if (!ttsPlayer.ended) stop(); });
ttsPlayer.addEventListener("emptied", stop);
window.HLip = { load, stop };
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== motion.js ===== */
try {
(function () {
const reduced = () => (window.HAnim && HAnim.reduced) || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
function enter(sec) {
if (reduced()) return;
sec.classList.remove("sec-in"); void sec.offsetWidth; sec.classList.add("sec-in");
clearTimeout(sec._secT); sec._secT = setTimeout(() => sec.classList.remove("sec-in"), 450);
}
const mo = new MutationObserver(list => list.forEach(m => { if (m.oldValue !== null && !m.target.hidden) enter(m.target); }));
document.querySelectorAll("body > section").forEach(sec => mo.observe(sec, { attributes: true, attributeFilter: ["hidden"], attributeOldValue: true }));
const oldToast = window.showToast;
window.showToast = function (text) {
if (!window.HAnim) return oldToast(text);
document.querySelectorAll(".ha-toast").forEach(t => t.remove());
HAnim.play("toast", { text: String(text), pos: "top", ms: 1900 }).catch(() => oldToast(text));
};
let lastPts = null;
const oldToday = window.updateToday;
window.updateToday = function () {
oldToday();
const home = document.getElementById("home");
if (window.HAnim && home && !reduced()) HAnim.play("homeSky", { el: home }).catch(() => {});
const pts = store.get(todayKey(), 0);
const b = [...document.querySelectorAll("#today span b")].find(x => !x.closest("#hStreak"));
if (b && window.HAnim && lastPts !== null && lastPts !== pts && !reduced()) {
b.textContent = lastPts;
setTimeout(() => HAnim.play("flip", { el: b, to: pts }).catch(() => { b.textContent = pts; }), 350);
}
lastPts = pts;
};
window.showLoading = function (el, text) {
if (!el) return;
if (window.HAnim) { HAnim.play("loading", { el, text: text || "Загружаем" }); return; }
el.textContent = "Загрузка…";
};
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== quest.js ===== */
;
const questView = document.getElementById("quest");
let quest = null, qStep = 0, qMistakes = 0, qBag = [], qHinted = false;
let stage = null;
let qCombo = 0, qPoints = 0;
const QUEST_RATIO = 1.5;
function perfectRaw(n) { let s = 0; for (let i = 1; i <= n; i++) s += FIRE[fireLevel(i)].points; return s; }
function questSize() { return quest.steps.reduce((n, st) => n + (st.shop ? st.shop.list.length : 1), 0); }
function questFactor() { return QUEST_RATIO * perfectRaw(10) / perfectRaw(questSize()); }
function updateQuestFire(bump) {
const box = document.getElementById("stFire");
if (!box) return;
if (qCombo < 1) { box.innerHTML = ""; box.className = "combo st-fire"; return; }
box.className = "combo st-fire lvl" + fireLevel(qCombo);
box.innerHTML = `${flameSVG(fireLevel(qCombo))}<span>${qCombo}</span>`;
if (bump) { box.classList.remove("bump"); void box.offsetWidth; box.classList.add("bump"); }
}
let stageToken = 0;
function itemName(x) { return (quest && quest.items && quest.items[x]) || x; }
function questLevel(qid) {
if (typeof course === "undefined" || !course) return null;
for (const ch of course.chapters) for (let i = 0; i < ch.levels.length; i++)
if (ch.levels[i].quest && "q-" + ch.levels[i].quest === qid) return { ch, lvl: ch.levels[i], n: i + 1 };
return null;
}
function openQuestSection() {
stopHomeBird();
closeStage();
document.querySelectorAll("body > section").forEach(sec => sec.hidden = sec.id !== "quest");
document.getElementById("quest").classList.remove("q2-host");
if (tg && tg.BackButton) tg.BackButton.show();
}
function closeStage() {
stageToken++;
if (stage) { stage.destroy(); stage = null; }
}
function renderStageShell(place, title, icon) {
questView.innerHTML = `
    <div class="st-wrap">
      <div class="st-view" id="stView">
        <div class="q-prog" id="qProg"></div>
        <button class="st-order" id="stOrder" hidden>🧾 Мой заказ</button>
        <div class="combo st-fire" id="stFire"></div>
        <div class="q-tray" id="qTray" hidden></div>
        <div class="st-tap" id="stTap">нажми, чтобы дальше ›</div>
      </div>
      <div class="st-panel">
        <div class="st-hint" id="qHint" hidden></div>
        <div class="q-options" id="qOpts"></div>
      </div>
    </div>`;
const make = place === "makolet" && window.createStore ? window.createStore
: (window.PLACES && window.PLACES[place] && window.createPlace) ? window.createPlace : window.createStage;
stage = make(document.getElementById("stView"), { gender: profile ? profile.gender : "m", profile, place });
return stageToken;
}
function waitOrTap(ms, token) {
return new Promise(res => {
const view = document.getElementById("stView");
const tap = document.getElementById("stTap");
const t2 = setTimeout(() => tap && tap.classList.add("show"), 2500);
const done = () => { clearTimeout(t1); clearTimeout(t2); if (tap) tap.classList.remove("show"); if (view) view.onclick = null; if (token === stageToken) res(); };
const t1 = setTimeout(done, ms);
if (view) view.onclick = done;
});
}
const readTime = (text) => 2000 + String(text).replace(/<[^>]+>/g, "").length * 60;
const nameTag = (n) => `<div class="hs-who">${n}</div>`;
function friendSays(text) { stage.say("friend", nameTag(friendName()) + `<div>${text}</div>`); }
function meSays(html) { stage.say("me", nameTag(profile && profile.name ? profile.name : "Я") + html); }
function showTaxi(onDone) {
if (window.playCutscene) {
const pv = document.getElementById("path");
if (pv && !pv.hidden && typeof renderPath === "function" && typeof course !== "undefined" && course) renderPath();
playCutscene("intro", (shown) => {
if (shown === false) { showTaxiOld(onDone); return; }
store.set("taxiSeen", true); store.set("arrivalSeen", true); onDone();
}, true);
return;
}
showTaxiOld(onDone);
}
function showTaxiOld(onDone) {
openQuestSection();
const run = () => fetch(`content/${COURSE_LANG}/scenes/taxi.json`).then(r => r.json()).then(sc => playTaxi(sc, onDone))
.catch(() => { if (typeof showToast === "function") showToast("Нет сети — сцену покажем позже"); onDone(); });
if (window.playArrivalScene && !store.get("arrivalSeen", false)) {
questView.innerHTML = `<div id="sceneBox"></div>`;
window.playArrivalScene(document.getElementById("sceneBox"), { gender: profile ? profile.gender : "m", profile, part: "arrival" }, () => {
store.set("arrivalSeen", true); run();
});
} else run();
}
async function playTaxi(sc, onDone) {
const token = renderStageShell("taxi", sc.title, "🚕");
const opts = document.getElementById("qOpts");
const alive = () => token === stageToken;
await waitOrTap(1500, token);
const lines = sc.lines;
for (let k = 0; k < lines.length - 1; k++) { if (!alive()) return; friendSays(g(lines[k].ru)); await waitOrTap(readTime(g(lines[k].ru)), token); }
if (!alive()) return;
friendSays(g(lines[lines.length - 1].ru));
await waitOrTap(1200, token); if (!alive()) return;
sc.choice.forEach(ch => {
const b = document.createElement("button");
b.className = "option q-opt"; b.textContent = g(ch.ru);
b.onclick = async () => {
opts.innerHTML = "";
playSound("pop");
meSays(`<div>${g(ch.ru)}</div>`);
await waitOrTap(2200, token); if (!alive()) return;
friendSays(g(ch.reply)); await waitOrTap(readTime(g(ch.reply)), token);
for (const l of sc.after) { if (!alive()) return; friendSays(g(l.ru)); await waitOrTap(readTime(g(l.ru)), token); }
if (!alive()) return;
opts.innerHTML = `<button class="btn blue">${sc.button}</button>`;
opts.firstChild.onclick = () => { store.set("taxiSeen", true); closeStage(); onDone(); };
};
opts.appendChild(b);
});
}
startQuest.preludeShown = {};
function startQuest(id) {
openQuestSection();
questView.innerHTML = `<div class="q-loading">Загрузка…</div>`;
fetch(`content/${COURSE_LANG}/quests/${id}.json`)
.then(r => r.json())
.then(d => {
const pre = d.prelude;
if (pre && window.playArrivalScene && !startQuest.preludeShown[id] && !(pre.once && store.get("quest_" + d.id, false))) {
startQuest.preludeShown[id] = true;
questView.innerHTML = `<div id="sceneBox"></div>`;
window.playArrivalScene(document.getElementById("sceneBox"), { gender: profile ? profile.gender : "m", profile, part: pre.scene }, () => startQuest(id));
return;
}
quest = d; qStep = 0; qMistakes = 0; qBag = []; qCombo = 0; qPoints = 0; qTalk = { clean: 0, withHint: 0, misses: 0, hints: 0 };
quest._ended = false;
if (window.track) track("quest_start", d.id);
const token = renderStageShell(d.place || "counter", d.placeTitle || d.title, d.icon || "⭐");
const ob = document.getElementById("stOrder"), tray = document.getElementById("qTray");
ob.hidden = false;
ob.onclick = (e) => { e.stopPropagation(); tray.hidden = !tray.hidden; };
tray.onclick = (e) => { e.stopPropagation(); tray.hidden = true; };
tray.dataset.empty = d.emptyOrder || "Пока пусто";
const introDone = new Promise(r => setTimeout(r, (stage && stage.introMs) ? stage.introMs + 300 : 1500));
const opts = document.getElementById("qOpts");
opts.innerHTML = `<div class="q-goal"><div class="q-goal-k">🎯 Твоя цель</div><div class="q-goal-t">${g(d.goal || d.title)}</div>
        <div class="q-goal-s">${stepsWord(d.steps.length)} · отвечай кнопками${canSpeakNow() ? ", а фразы можно сказать вслух 🎤" : ""}</div>
        <button class="btn blue q-goal-go" id="qGoalGo">Начать</button></div>`;
questProgress();
document.getElementById("qGoalGo").onclick = () => { playSound("pop"); opts.innerHTML = ""; introDone.then(() => { if (token === stageToken) showQuestStep(); }); };
})
.catch(() => { questView.innerHTML = `<p class="task">Не удалось загрузить квест 😕</p>`; });
}
function sellerHTML(s, who) {
const he = g(s.he), tr = g(s.tr);
const id = "ru" + Math.floor(Math.random() * 1e6);
const name = who || (stage && stage.hostName) || "Продавец";
if (typeof ruMode === "function" && ruMode()) return `${nameTag(name)}<div class="ru-only">${g(s.ru)}</div>`;
return `${nameTag(name)}<div class="he" dir="rtl">${he}</div>
    <div class="tr">${tr}</div>
    <div class="ru q-ru-line" id="${id}">${g(s.ru)}</div>
    <div class="q-tools">
      <button class="q-tool" onclick="event.stopPropagation();speak(${JSON.stringify(he).replace(/"/g, "&quot;")})">${SPK} Ещё раз</button>
    </div>`;
}
function stepsWord(n) { const a = n % 10, b = n % 100; return n + (a === 1 && b !== 11 ? " шаг" : a >= 2 && a <= 4 && (b < 12 || b > 14) ? " шага" : " шагов"); }
function questProgress() {
const box = document.getElementById("qProg");
if (!box || !quest) return;
box.innerHTML = quest.steps.map((_, i) => `<i class="${i < qStep ? "on" : i === qStep ? "now" : ""}"></i>`).join("");
}
function showQuestStep() {
questProgress();
if (qStep >= quest.steps.length) { finishQuest(); return; }
const st = quest.steps[qStep];
qHinted = false;
if (st.shop) { startShopping(st); return; }
if (st.ride) { startRide(st); return; }
if (st.walk) { startWalkStep(st); return; }
if (st.go) { startGoStep(st); return; }
if (st.catch) { startCatch(st); return; }
if (st.game) { if (window.closePhone) closePhone(); startGame(st); return; }
if (st.ui && window.phoneStep) { document.getElementById("qHint").hidden = true; document.getElementById("qOpts").innerHTML = ""; stage.hide(); phoneStep(st); return; }
if (window.closePhone) closePhone();
if (st.family) { startFamily(st); return; }
document.getElementById("qHint").hidden = true;
if (st.seller) { stage.say("seller", sellerHTML(st.seller)); speak(g(st.seller.he), { audio: st.seller.audio }); }
else if (st.npc) { stage.say("npc", sellerHTML(st.npc, st.npc.name || (stage && stage.npcName) || "Прохожий")); speak(g(st.npc.he), { audio: st.npc.audio }); }
else if (st.friend) friendSays(g(st.friend));
const opts = document.getElementById("qOpts");
opts.innerHTML = "";
const token = stageToken;
setTimeout(() => { if (token === stageToken) addQuestOptions(st, opts); }, 1100);
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function canSpeakNow() { return !!SR && !ruMode() && !(window.autoMode && autoMode()) && Date.now() >= store.get("nospeak_until", 0); }
function heNorm(t) {
return String(t || "").replace(/[\u0591-\u05C7]/g, "").replace(/[־\-]/g, " ").replace(/[^\u05D0-\u05EA ]/g, "")
.replace(/ך/g, "כ").replace(/ם/g, "מ").replace(/ן/g, "נ").replace(/ף/g, "פ").replace(/ץ/g, "צ").replace(/\s+/g, " ").trim();
}
function lev(a, b) {
const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
for (let j = 1; j <= b.length; j++) d[0][j] = j;
for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
return d[a.length][b.length];
}
function heSim(a, b) { a = heNorm(a); b = heNorm(b); if (!a || !b) return 0; return 1 - lev(a, b) / Math.max(a.length, b.length); }
let qRec = null;
function listenHe(onText, onFail) {
try { if (qRec) qRec.abort(); } catch (e) {}
const r = new SR();
qRec = r;
r.lang = "he-IL"; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
let got = false;
r.onresult = (e) => { got = true; const alts = [...e.results[0]].map(x => x.transcript); onText(alts); };
r.onerror = (e) => { got = true; onFail(e.error || "error"); };
r.onend = () => { if (!got) onFail("no-speech"); if (qRec === r) qRec = null; };
try { r.start(); } catch (e) { onFail("start"); }
}
function addQuestOptions(st, opts) {
if (window.autoMode && autoMode()) {
addTapOptions(st, opts);
const good = st.options.find(o => o.ok), token = stageToken;
setTimeout(() => {
if (token !== stageToken) return;
const b = [...opts.querySelectorAll(".q-opt:not([disabled])")].find(x => { const h = x.querySelector(".he"); return h && h.textContent === g(good.he); });
if (b) b.click();
}, 1200);
return;
}
addTapOptions(st, opts);
}
function addTapOptions(st, opts) {
shuffle([...st.options]).forEach(o => {
const b = document.createElement("button");
b.className = "option q-opt";
b.innerHTML = ruMode() ? `<span class="ru-only">${g(o.ru)}</span><span class="he" hidden>${g(o.he)}</span>`
: `<span class="he" dir="rtl">${g(o.he)}</span><span class="tr">${g(o.tr)}</span><span class="q-opt-ru">${g(o.ru)}</span>`;
b.onclick = () => chooseOption(b, o, st);
opts.appendChild(b);
});
}
function addSpeakTask(st, opts) {
const oks = st.options.filter(o => o.ok);
const task = st.say ? g(st.say) : oks.length > 1 ? `Ответь сам{m:}{f:а} — например: ${oks.map(o => `«${g(o.ru)}»`).join(" или ")}` : `Скажи на иврите: «${g(oks[0].ru)}»`;
const box = document.createElement("div");
box.className = "q-speak";
box.innerHTML = `<div class="q-speak-task">🗣️ ${g(task)}</div>
    <div class="q-speak-field" dir="rtl"><span class="q-speak-text"></span><i class="q-caret"></i><span class="q-speak-ph">…</span></div>
    <div class="q-speak-hint" hidden></div>
    <button class="q-mic" type="button"><span>🎤</span><b>Нажми и говори</b></button>
    <div class="q-speak-row"><button class="q-mini" data-a="hint" type="button">💡 Подсказка</button><button class="q-mini" data-a="tap" type="button">🙊 Не могу говорить</button></div>`;
opts.appendChild(box);
const field = box.querySelector(".q-speak-field"), text = box.querySelector(".q-speak-text"), hint = box.querySelector(".q-speak-hint"), mic = box.querySelector(".q-mic");
const fake = document.createElement("button"); fake.className = "q-opt"; fake.hidden = true; box.appendChild(fake);
let misses = 0, hinted = false, typer = 0;
const showHint = () => {
if (!hinted) { hinted = true; qTalk.hints++; }
hint.hidden = false;
hint.innerHTML = oks.map(o => `<div><span class="he" dir="rtl">${g(o.he)}</span> <span class="tr">${g(o.tr)}</span> <button class="q-tool" onclick="event.stopPropagation();speak(${JSON.stringify(g(o.he)).replace(/"/g, "&quot;")})">${SPK}</button></div>`).join("");
};
box.querySelector('[data-a="hint"]').onclick = showHint;
box.querySelector('[data-a="tap"]').onclick = () => { store.set("nospeak_until", Date.now() + 15 * 60000); showToast("Хорошо, 15 минут — кнопками"); box.remove(); addTapOptions(st, opts); };
const type = (t, done) => {
clearInterval(typer); text.textContent = ""; field.classList.add("typing"); field.classList.remove("ok", "bad");
let i = 0; typer = setInterval(() => { text.textContent = t.slice(0, ++i); if (i >= t.length) { clearInterval(typer); field.classList.remove("typing"); done(); } }, 45);
};
mic.onclick = () => {
if (mic.classList.contains("on")) { try { qRec && qRec.stop(); } catch (e) {} return; }
mic.classList.add("on"); mic.querySelector("b").textContent = "Слушаю… говори";
field.classList.add("listen");
listenHe((alts) => {
mic.classList.remove("on"); mic.querySelector("b").textContent = "Нажми и говори"; field.classList.remove("listen");
let best = null, bs = 0, bt = alts[0] || "";
oks.forEach(o => alts.forEach(t => { const sim = heSim(t, g(o.he)); if (sim > bs) { bs = sim; best = o; bt = t; } }));
type(bt, () => {
if (best && bs >= 0.6) {
field.classList.add("ok");
if (hinted) qTalk.withHint++; else qTalk.clean++;
chooseOption(fake, best, st);
} else {
field.classList.add("bad");
misses++; qTalk.misses++;
rememberWeak(oks[0]);
qMistakes++; qCombo = 0; updateQuestFire(false);
playSound("wrong"); vibrate("error");
if (misses >= 2) showHint();
showToast(misses >= 2 ? "Не похоже. Посмотри подсказку и скажи ещё раз" : "Не похоже на нужную фразу. Ещё раз!");
}
});
}, (err) => {
mic.classList.remove("on"); mic.querySelector("b").textContent = "Нажми и говори"; field.classList.remove("listen");
if (err === "not-allowed" || err === "service-not-allowed" || err === "start" || err === "network" || err === "language-not-supported") {
store.set("nospeak_until", Date.now() + 24 * 3600000);
showToast("Голос на этом телефоне не работает — пока кнопками");
box.remove(); addTapOptions(st, opts);
} else showToast("Ничего не услышал 🙉 Нажми 🎤 и скажи погромче");
});
};
}
let qTalk = { clean: 0, withHint: 0, misses: 0, hints: 0 };
function rememberWeak(o) {
if (!o || !quest) return;
const key = "weak_" + quest.id, arr = store.get(key, []);
if (!arr.some(x => x.he === o.he)) { arr.push({ he: o.he, tr: o.tr, ru: o.ru }); store.set(key, arr.slice(-30)); }
}
function chooseOption(btn, o, st) {
const token = stageToken;
if (o.ok) {
document.querySelectorAll(".q-opt").forEach(b => b.disabled = true);
btn.classList.add("right");
playSound("right"); vibrate("success");
document.getElementById("qHint").hidden = true;
const before = fireLevel(qCombo);
qCombo++;
const lvl = fireLevel(qCombo);
qPoints += FIRE[lvl].points;
updateQuestFire(true);
if (lvl > before) setTimeout(() => showMilestone(lvl), 400);
if (!(window.phoneMe && phoneMe(o))) meSays(ruMode() ? `<div class="ru-only">${g(o.ru)}</div>` : `<div class="he" dir="rtl">${g(o.he)}</div><div class="tr2"><span class="tr">${g(o.tr)} — </span>${g(o.ru)}</div>`);
speak(g(o.he), { audio: o.audio });
if (o.add) addToTray([].concat(o.add));
qStep++;
questProgress();
const proceed = () => { if (token !== stageToken) return; document.getElementById("qOpts").innerHTML = ""; stage.hide(); setTimeout(() => { if (token === stageToken) showQuestStep(); }, 500); };
const phone = window.phoneOpen && phoneOpen();
if (canSpeakNow() && !ruMode() && !phone) setTimeout(() => { if (token === stageToken) sayAloud(o, proceed); }, 1200);
else setTimeout(proceed, 2500);
} else {
btn.classList.remove("wrong"); void btn.offsetWidth; btn.classList.add("wrong");
btn.disabled = true;
rememberWeak(st.options.find(x => x.ok));
qMistakes++;
if (qCombo >= 5) showToast(`Серия из ${qCombo} прервалась — начнём новую!`);
qCombo = 0; updateQuestFire(false);
playSound("wrong"); vibrate("error");
if (!qHinted) {
const h = document.getElementById("qHint");
h.innerHTML = `💡 <b>${friendName()}:</b> ${st.hint}`;
h.hidden = false; qHinted = true;
}
}
}
function sayAloud(o, proceed) {
const opts = document.getElementById("qOpts");
const he = g(o.he);
opts.innerHTML = `<div class="q-aloud">
      <div class="q-say-k">🗣️ А теперь скажи вслух</div>
      <div class="q-say-he" dir="rtl">${he}</div>
      <div class="q-say-tr">${g(o.tr)}</div>
      <button class="q-mic q-say-mic" type="button"><span>🎤</span><b>Нажми и скажи</b></button>
      <button class="q-say-skip" type="button">Дальше без голоса →</button>
    </div>`;
const mic = opts.querySelector(".q-say-mic"), lab = mic.querySelector("b");
let tries = 0, done = false;
const finish = () => { if (done) return; done = true; try { qRec && qRec.abort(); } catch (e) {} proceed(); };
opts.querySelector(".q-say-skip").onclick = finish;
mic.onclick = () => {
if (mic.classList.contains("on")) { try { qRec && qRec.stop(); } catch (e) {} return; }
mic.classList.add("on"); lab.textContent = "Слушаю… говори";
listenHe((alts) => {
mic.classList.remove("on");
const sim = Math.max(0, ...alts.map(t => heSim(t, he)));
if (sim >= 0.55) {
qTalk.clean++; qPoints += 5;
lab.textContent = "Отлично сказано! +5"; mic.classList.add("ok");
playSound("right"); vibrate("success");
if (window.HAnim) HAnim.sparkle(mic, { count: 8 });
setTimeout(finish, 900);
} else {
tries++; qTalk.misses++;
lab.textContent = tries >= 2 ? "Почти! Можно идти дальше" : "Почти! Ещё раз";
vibrate("warning");
if (tries >= 2) opts.querySelector(".q-say-skip").classList.add("big");
}
}, (err) => {
mic.classList.remove("on");
if (err === "not-allowed" || err === "service-not-allowed" || err === "start" || err === "network" || err === "language-not-supported") {
store.set("nospeak_until", Date.now() + 24 * 3600000);
showToast("Голос на этом телефоне не работает — идём дальше");
finish();
} else lab.textContent = "Ничего не слышно 🙉 Ещё раз";
});
};
}
const VIEW_NAMES = ["Овощи и фрукты", "Касса и хлеб", "Холодильник"];
function startShopping(st) {
const token = stageToken, sh = st.shop;
const need = sh.list.map(x => x.item), got = [];
friendSays(g(sh.intro));
const opts = document.getElementById("qOpts");
opts.innerHTML = `
    <div class="mk-list">${sh.list.map(x => `<button class="mk-chip" data-item="${x.item}">${ruMode() ? `<span class="ru-only">${g(x.ru)}</span>` : `<span class="he" dir="rtl">${g(x.he)}</span><span class="tr">${g(x.tr)}</span>`}</button>`).join("")}</div>
    <div class="mk-where" id="mkWhere">${(stage.viewNames || VIEW_NAMES)[stage.current()]}</div>
    <div class="mk-nav"><button class="btn ghost" id="mkL">◀ Налево</button><button class="btn ghost" id="mkR">Направо ▶</button></div>`;
opts.querySelectorAll(".mk-chip").forEach(c => c.onclick = () => {
const x = sh.list.find(y => y.item === c.dataset.item);
speak(g(x.he), { audio: x.audio });
});
const go = (d) => {
stage.look(stage.current() + d);
const i = stage.current();
document.getElementById("mkWhere").textContent = (stage.viewNames || VIEW_NAMES)[i];
document.getElementById("mkL").disabled = i === 0;
document.getElementById("mkR").disabled = i === stage.views - 1;
stage.hide();
};
document.getElementById("mkL").onclick = () => go(-1);
document.getElementById("mkR").onclick = () => go(1);
stage.onSwipe = go;
go(0);
stage.onPick = listPicker(st, sh, need, got, opts, token, () => {
stage.onSwipe = null;
setTimeout(() => {
if (token !== stageToken) return;
friendSays(g(sh.done));
opts.innerHTML = "";
setTimeout(() => {
if (token !== stageToken) return;
stage.look(1); stage.hide();
got.forEach((k, i) => setTimeout(() => { if (token === stageToken) stage.food(k); }, 900 + i * 350));
qStep++;
setTimeout(() => { if (token === stageToken) showQuestStep(); }, 1300 + got.length * 350);
}, 1800);
}, 900);
});
}
function listPicker(st, sh, need, got, opts, token, onAll) {
return (kind, el) => {
if (token !== stageToken) return;
const x = sh.list.find(y => y.item === kind);
if (x && !got.includes(kind)) {
got.push(kind);
stage.pick(el);
const before = fireLevel(qCombo);
qCombo++;
const lvl = fireLevel(qCombo);
qPoints += FIRE[lvl].points;
updateQuestFire(true);
if (lvl > before) setTimeout(() => showMilestone(lvl), 400);
playSound("right"); vibrate("success");
speak(g(x.he), { audio: x.audio });
document.getElementById("qHint").hidden = true;
const chip = opts.querySelector(`.mk-chip[data-item="${kind}"]`); if (chip) chip.classList.add("got");
addToTray([kind], true);
if (got.length === need.length) { stage.onPick = null; onAll(); }
} else {
if (x) { showToast("Это уже есть 🙂"); return; }
stage.shake(el);
qMistakes++;
if (qCombo >= 5) showToast(`Серия из ${qCombo} прервалась — начнём новую!`);
qCombo = 0; updateQuestFire(false);
playSound("wrong"); vibrate("error");
const h = document.getElementById("qHint");
h.innerHTML = `💡 <b>${friendName()}:</b> ${(sh.wrong && sh.wrong[kind]) ? g(sh.wrong[kind]) : st.hint}`;
h.hidden = false;
}
};
}
function startRide(st) {
const token = stageToken, sh = st.ride;
const need = sh.list.map(x => x.item), got = [];
stage.hide();
stage.startRide();
friendSays(g(sh.intro));
const opts = document.getElementById("qOpts");
opts.innerHTML = `<div class="mk-list">${sh.list.map(x => `<button class="mk-chip" data-item="${x.item}">${ruMode() ? `<span class="ru-only">${g(x.ru)}</span>` : `<span class="he" dir="rtl">${g(x.he)}</span><span class="tr">${g(x.tr)}</span>`}</button>`).join("")}</div>
    <div class="mk-where">🚌 Едем… нажимай в окне, пока проезжаешь</div>`;
opts.querySelectorAll(".mk-chip").forEach(c => c.onclick = () => {
const x = sh.list.find(y => y.item === c.dataset.item);
speak(g(x.he), { audio: x.audio });
});
stage.onPick = listPicker(st, sh, need, got, opts, token, () => {
setTimeout(() => {
if (token !== stageToken) return;
stage.stopRide(false);
friendSays(g(sh.done));
opts.innerHTML = "";
qStep++;
setTimeout(() => { if (token === stageToken) { stage.hide(); showQuestStep(); } }, 2400);
}, 900);
});
}
function startWalkStep(st) {
const token = stageToken, sh = st.walk;
const need = sh.list.map(x => x.item), got = [];
stage.hide();
stage.startWalk();
friendSays(g(sh.intro));
const opts = document.getElementById("qOpts");
opts.innerHTML = `<div class="mk-list">${sh.list.map(x => `<button class="mk-chip" data-item="${x.item}">${ruMode() ? `<span class="ru-only">${g(x.ru)}</span>` : `<span class="he" dir="rtl">${g(x.he)}</span><span class="tr">${g(x.tr)}</span>`}</button>`).join("")}</div>
    <div class="mk-where">🕹️ Иди джойстиком · подойди к вещи и нажми «Взять» · отнеси к столу</div>`;
opts.querySelectorAll(".mk-chip").forEach(c => c.onclick = () => {
const x = sh.list.find(y => y.item === c.dataset.item);
speak(g(x.he), { audio: x.audio });
});
stage.onPick = listPicker(st, sh, need, got, opts, token, () => {});
stage.onPlaced((k, n) => {
if (token !== stageToken) return;
const chip = opts.querySelector(`.mk-chip[data-item="${k}"]`); if (chip) chip.classList.add("placed");
if (n < need.length) { friendSays(g(sh.placed || "На стол! Дальше.")); return; }
setTimeout(() => {
if (token !== stageToken) return;
friendSays(g(sh.done));
opts.innerHTML = "";
qStep++;
setTimeout(() => { if (token === stageToken) { stage.hide(); showQuestStep(); } }, 2400);
}, 700);
});
}
function startCatch(st) {
const token = stageToken, c = st.catch;
stage.hide();
document.getElementById("qHint").hidden = true;
friendSays(g(c.intro));
const opts = document.getElementById("qOpts");
const chip = (x) => `<button class="mk-chip q-catch" data-id="${x.id}">${x.he ? `<span class="he" dir="rtl">${g(x.he)}</span>` : ""}${x.tr ? `<span class="tr">${g(x.tr)}</span>` : ""}${!x.he && x.ru ? `<span class="q-catch-ru">${g(x.ru)}</span>` : ""}</button>`;
const receipt = c.receipt ? `<div class="q-receipt"><div class="q-receipt-h">🧾 Чек</div>${c.receipt.map(r => `<div class="q-receipt-row"><span class="he" dir="rtl">${g(r.he)}</span><b>${r.price} ₪</b></div>`).join("")}
    <div class="q-receipt-row sum"><span>Итого</span><b>${c.receipt.reduce((a, r) => a + r.price, 0)} ₪</b></div></div>` : "";
opts.innerHTML = `${receipt}<div class="mk-where">👂 ${g(c.task || "Слушай! Что она перепутала? Нажми это.")}</div>
    <div class="mk-list">${c.chips.map(chip).join("")}</div>`;
let answered = false;
setTimeout(() => {
if (token !== stageToken) return;
const he = g(c.say.he), id = "cs" + Math.floor(Math.random() * 1e6);
stage.say("seller", `${nameTag(stage.hostName || "Официантка")}
      <div class="q-hidden-say" id="${id}"><div class="he" dir="rtl">${he}</div><div class="tr">${g(c.say.tr)}</div></div>
      <div class="q-tools"><button class="q-tool" onclick="event.stopPropagation();speak(${JSON.stringify(he).replace(/"/g, "&quot;")})">${SPK} Ещё раз</button>
      <button class="q-tool" onclick="event.stopPropagation();document.getElementById('${id}').classList.add('open');this.remove()">Показать текст</button></div>`);
speak(he, { audio: c.say.audio });
}, 2200);
opts.querySelectorAll(".q-catch").forEach(b => b.onclick = () => {
if (answered || token !== stageToken) return;
if (b.dataset.id === c.right) {
answered = true;
b.classList.add("got");
const before = fireLevel(qCombo); qCombo++; const lvl = fireLevel(qCombo);
qPoints += FIRE[lvl].points; updateQuestFire(true);
if (lvl > before) setTimeout(() => showMilestone(lvl), 400);
playSound("right"); vibrate("success");
document.getElementById("qHint").hidden = true;
const hs = document.querySelector(".q-hidden-say"); if (hs) hs.classList.add("open");
setTimeout(() => {
if (token !== stageToken) return;
stage.hide(); friendSays(g(c.done)); opts.innerHTML = "";
qStep++;
setTimeout(() => { if (token === stageToken) { stage.hide(); showQuestStep(); } }, 2600);
}, 1100);
} else {
b.classList.remove("wrong"); void b.offsetWidth; b.classList.add("wrong");
qMistakes++;
if (qCombo >= 5) showToast(`Серия из ${qCombo} прервалась — начнём новую!`);
qCombo = 0; updateQuestFire(false);
playSound("wrong"); vibrate("error");
const h = document.getElementById("qHint");
h.innerHTML = `💡 <b>${friendName()}:</b> ${g((c.wrong && c.wrong[b.dataset.id]) || c.hint || "Послушай ещё раз — нажми «Ещё раз»")}`;
h.hidden = false;
}
});
}
function startGoStep(st) {
const token = stageToken, go = st.go;
stage.hide();
document.getElementById("qHint").hidden = true;
const opts = document.getElementById("qOpts");
opts.innerHTML = `<div class="mk-where">🕹️ ${g(go.how || "Иди джойстиком и нажми на дверь")}</div>`;
stage.startWalk({ onGo: () => {
if (token !== stageToken) return;
opts.innerHTML = "";
stage.hide();
if (go.scene) stage.showFamily(null, null, go.scene);
if (go.done) friendSays(g(go.done));
qStep++;
setTimeout(() => { if (token === stageToken) { stage.hide(); showQuestStep(); } }, go.done ? 2200 : 600);
} });
friendSays(g(go.intro));
}
function startFamily(st) {
const token = stageToken, fm = st.family, gk = profile && profile.gender === "f" ? "f" : "m";
const members = fm.members[gk], quiz = fm.quiz[gk];
const opts = document.getElementById("qOpts");
opts.innerHTML = "";
let q = -1, answering = false;
stage.hide();
stage.showFamily(members, (id, el) => {
if (token !== stageToken || !answering) return;
const cur = quiz[q];
if (id === cur.id) {
answering = false;
stage.famHappy(el); el.classList.add("pl-ok");
const before = fireLevel(qCombo); qCombo++; const lvl = fireLevel(qCombo);
qPoints += FIRE[lvl].points; updateQuestFire(true);
if (lvl > before) setTimeout(() => showMilestone(lvl), 400);
playSound("right"); vibrate("success");
document.getElementById("qHint").hidden = true;
const m = members.find(x => x.id === id);
speak(g(cur.he));
friendSays(`Да! ${m.name} — ${g(cur.ru)} 👏`);
setTimeout(() => { if (token === stageToken) { el.classList.remove("pl-ok"); nextQ(); } }, 1900);
} else {
stage.famShake(el);
qMistakes++;
if (qCombo >= 5) showToast(`Серия из ${qCombo} прервалась — начнём новую!`);
qCombo = 0; updateQuestFire(false);
playSound("wrong"); vibrate("error");
const h = document.getElementById("qHint");
h.innerHTML = `💡 <b>${friendName()}:</b> ${g(cur.he)} — это «${g(cur.ru)}».`;
h.hidden = false;
}
});
friendSays(g(fm.intro));
let i = 0;
const hello = () => {
if (token !== stageToken) return;
if (i >= members.length) { stage.hide(); setTimeout(nextQ, 500); return; }
const m = members[i++];
stage.say(m.id, sellerHTML(m, m.name));
speak(g(m.he), { audio: m.audio });
setTimeout(hello, Math.max(2600, readTime(g(m.ru)) + 900));
};
setTimeout(hello, 2200);
function nextQ() {
if (token !== stageToken) return;
q++;
if (q >= quiz.length) {
friendSays(g(fm.done));
opts.innerHTML = "";
qStep++;
setTimeout(() => { if (token === stageToken) { stage.hide(); showQuestStep(); } }, 2400);
return;
}
const cur = quiz[q];
friendSays(`Покажи, кто здесь <b dir="rtl">${g(cur.he)}</b>?`);
opts.innerHTML = `<div class="q-fam-ask">${ruMode() ? `Нажми на того, кто «${g(cur.ru)}»` : `<span class="he" dir="rtl">${g(cur.he)}</span> <span class="tr">${g(cur.tr)}</span> — нажми на этого человека за столом`} <button class="q-tool" id="famSay">${SPK}</button></div>`;
document.getElementById("famSay").onclick = (e) => { e.stopPropagation(); speak(g(cur.he)); };
speak(g(cur.he));
answering = true;
}
}
function addToTray(items, noStage) {
const tray = document.getElementById("qTray");
items.forEach((it, k) => setTimeout(() => {
if (!tray.isConnected) return;
qBag.push(it);
const el = document.createElement("div");
el.className = "q-ing";
el.innerHTML = `${stage && stage.itemIcon ? `<i class="q-ing-svg">${stage.itemIcon(it, 40)}</i>` : `<img src="assets/ing-${it}.png" alt="">`}<span>${itemName(it)}</span>`;
tray.appendChild(el);
if (stage && stage.food && !noStage) stage.food(it);
playSound("pop");
}, k * 250));
}
function finishQuest() {
if (window.closePhone) closePhone();
if (quest && !quest._ended && window.track) track("quest_end", quest.id);
if (quest) quest._ended = true;
if (typeof streakDone === "function") streakDone();
const token = stageToken;
const o = quest.outro;
stage.say("seller", sellerHTML(o.seller)); speak(g(o.seller.he), { audio: o.seller.audio });
document.getElementById("qOpts").innerHTML = "";
const perfect = qMistakes === 0;
const pts = Math.round(qPoints * questFactor() * (perfect ? 2 : 1));
store.set(todayKey(), store.get(todayKey(), 0) + pts);
store.set("quest_" + quest.id, true);
if (perfect) store.set("questGold_" + quest.id, true);
const where = questLevel(quest.id);
const lvlInfo = where ? where.lvl : null;
const goldN = lvlInfo ? lvlInfo.lessons.filter(id => perfectLessons().includes(id)).length : 0;
const totalN = lvlInfo ? lvlInfo.lessons.length : 7;
const fin = quest.final || {};
const rule = (fin.imgIf || []).find(r => qBag.includes(r.has));
const finalImg = rule ? rule.img : (fin.img || "gift-shawarma");
const order = qBag.map(itemName).join(", ");
const talked = qTalk.clean + qTalk.withHint;
const weakTalk = qTalk.misses >= 3 || qTalk.hints >= 2 || qMistakes >= 4;
if (weakTalk && lvlInfo) store.set("review_" + lvlInfo.id, true);
const talkHTML = `<div class="q-talk${weakTalk ? " weak" : ""}"><b>🗣️ Разговор</b><br>${talked
? `Сам${g("{m:}{f:а}")} сказал${g("{m:}{f:а}")}: <b>${qTalk.clean}</b> · с подсказкой: <b>${qTalk.withHint}</b> · промахов: <b>${qTalk.misses}</b>`
: "В этот раз — кнопками. В следующий попробуй голосом 🎤"}
    ${weakTalk ? `<br>Пока говорить тяжело — это нормально! Я собрал${g("")} для тебя <b>${window.reviewCount || 4} урока повторения</b> по словам уровня и твоим ошибкам.` : talked ? "<br>Ты по-настоящему разговариваешь на иврите 💪" : ""}</div>
    ${weakTalk && lvlInfo ? `<button class="btn orange" onclick="startReview('${lvlInfo.id}')">🔁 Начать повторение</button>` : ""}`;
setTimeout(() => { if (token === stageToken && stage) stage.wrap(finalImg); }, 2600);
setTimeout(() => {
if (token !== stageToken) return;
closeStage();
playSound("finish"); vibrate("success");
questView.innerHTML = `
      <div class="q-final">
        ${window.placeGift && placeGift(finalImg) ? `<div class="q-final-img q-final-svg">${placeGift(finalImg)}</div>` : `<img class="q-final-img" src="assets/${finalImg}.png" alt="${fin.alt || quest.title}">`}
        <h2 class="done${perfect ? " gold" : ""}">${perfect ? "Идеальный квест! 🏆" : "Квест пройден! 🎉"}</h2>
        ${lvlInfo && levelGold(lvlInfo) ? `<div class="lvl-gold">🏅 Уровень золотой! ${where.ch.levels.every(levelGold) ? "Все уровни главы золотые 🥇" : `Ещё ${where.ch.levels.length - where.ch.levels.filter(levelGold).length} — и золотая медаль главы 🥇`}</div>` : ""}
        <div class="lvl-done">
          <div class="lvl-badge">🏁</div>
          <div><b>Уровень ${where ? where.n : 1} «${lvlInfo ? lvlInfo.title : quest.title}» пройден!</b><br>
          <span>Золотых уроков: ★ ${goldN} из ${totalN}${perfect ? " · квест золотой 🏆" : ""}</span></div>
        </div>
        <p class="task">Твой заказ: ${order}</p>
        <div class="points-row" style="animation-delay:.3s">
          <div class="pts-big">+${pts}</div>
          <div class="pts-label">очков за квест${perfect ? " (×2)" : ""}<br>Ошибок: ${qMistakes}</div>
        </div>
        <div class="q-friend-say"><b>${friendName()}:</b> ${g(qMistakes ? o.friend_mistakes : o.friend)}</div>
        ${talkHTML}
        <button class="btn blue" onclick="showPath()">К уровню</button>
        <button class="btn ghost" onclick="startQuest('${quest.id.replace("q-", "")}')">Пройти ещё раз</button>
      </div>`;
window.scrollTo(0, 0);
}, 6600);
}
/* ===== quest2.js ===== */
try {
(function () {
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
let Q = null, k = 0, token = 0, root = null, placed = [], points = 0, mistakes = 0, curWho = "";
let voiceMiss = 0;
function setScene(st) {
const sc = document.getElementById("q2Scene"), b = document.getElementById("q2Board");
if (!sc || !b) return;
if (st.bg) { const u = st.bg.includes("/") ? st.bg : pic(st.bg); if (sc.dataset.bg !== u) { sc.dataset.bg = u; if (root) root.dataset.bg = u; sc.style.backgroundImage = `url('${u}')`; sc.classList.remove("swap"); void sc.offsetWidth; sc.classList.add("swap"); } }
if (st.who) curWho = st.who;
const nb = document.getElementById("q2Npc");
if (nb && Q.npc) placeNpc(nb, npcFor(st, sc.dataset.bg));
const z = st.board || Q.board;
if (z) { b.style.left = z[0] + "%"; b.style.top = z[1] + "%"; b.style.right = z[2] + "%"; b.style.bottom = z[3] + "%"; }
if (st.clear && !st._cleared) { b.innerHTML = ""; st._cleared = true; if (st.base) put(st.base, true); }
}
function npcFor(st, bgUrl) {
const key = String(bgUrl || "").split("/").pop().replace(/\.webp$/, "");
return Object.assign({}, Q.npc, (Q.npcAt || {})[key] || {}, (st && st.npc) || {});
}
function placeNpc(box, n) {
if (Q.npcAt || n.hide !== undefined) box.style.display = n.hide ? "none" : "";
const b = n.bottom ?? 24, h = n.h ?? 52;
box.style.right = (n.right ?? 6) + "%"; box.style.bottom = b + "%"; box.style.height = h + "%";
const clip = n.cut ? `inset(0 0 ${Math.max(0, (100 - b - n.cut) / h * 100).toFixed(1)}% 0)` : "";
box.style.clipPath = clip; box.style.webkitClipPath = clip; box.dataset.cut = n.cut || "";
}
const alive = (t) => t === token && root && root.isConnected && !document.getElementById("quest").hidden;
function hush() {
try { if (typeof qRec !== "undefined" && qRec) qRec.abort(); } catch (e) {}
if (typeof ttsReq !== "undefined") ttsReq++;
try { if (typeof ttsPlayer !== "undefined" && ttsPlayer) ttsPlayer.pause(); } catch (e) {}
try { if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) {}
}
const leave = () => { hush(); token++; if (ro) ro.disconnect(); if (mo) mo.disconnect(); const a = document.getElementById("q2Ask"); if (a) a.remove(); showPath(); };
const he = (x) => g(x.he), tr = (x) => g(x.tr || "");
const pic = (id) => `${Q.img}${id}.webp`;
const micOK = () => typeof canSpeakNow === "function" && canSpeakNow();
function bestAnswer(alts, list) {
const hits = list.filter(a => matches(alts, a));
if (hits.length <= 1) return hits[0] || null;
const W = list.map(a => heNorm(he(a)).split(" "));
let k = 0;
while (W.every(w => w.length > k + 1 && w[k] === W[0][k])) k++;
const pre = W[0].slice(0, k);
const tail = (s) => { const w = heNorm(s).split(" "); let i = 0; while (i < pre.length && w[i] && heSim(w[i], pre[i]) >= 0.7) i++; return w.slice(i).join(" "); };
const score = (a) => Math.max(...alts.map(x => Math.max(...[he(a)].concat((a.also || []).map(g)).map(f => {
const t = tail(x), F = tail(f);
return Math.max(heSim(t, F), F.length >= 3 && t.includes(F) ? 1 : 0);
}))));
const sc = hits.map(a => ({ a, s: score(a) })).sort((p, q) => q.s - p.s);
return sc[0].s - sc[1].s >= 0.1 ? sc[0].a : "tie";
}
function matches(alts, ans) {
const forms = [he(ans)].concat((ans.also || []).map(g));
return alts.some(a => forms.some(f => {
if (typeof heSim !== "function") return false;
if (heSim(a, f) >= 0.6) return true;
const A = heNorm(a), F = heNorm(f);
return F.length >= 3 && A.includes(F);
}));
}
function namedItems(alts, items) {
const out = [];
const clean = (a) => (" " + heNorm(a) + " ").replace(/ (בלי|לא|בלעדי|ובלי|ולא) [^ ]+( אדומ)?/g, " ").trim();
items.forEach(it => {
const f = heNorm(he(it));
const syn = (it.also || []).map(x => heNorm(g(x)));
const hit = alts.some(a0 => {
const A = clean(a0);
if (!A) return false;
if (syn.some(s => s && A.includes(s))) return true;
if (A.includes(f)) return true;
return A.split(" ").some(w => w.replace(/^ו/, "") && heSim(w.replace(/^ו/, ""), f) >= 0.7) || heSim(A, f) >= 0.7;
});
if (hit) out.push(it);
});
return out;
}
const union = (a, b) => !a ? b : !b ? a : { l: Math.min(a.l, b.l), t: Math.min(a.t, b.t), r: Math.max(a.r, b.r), b: Math.max(a.b, b.b) };
function focusParts(sc) {
const st = Q && Q.steps[k], f = (st && st.focus) || (Q && Q.focus);
if (f) return { must: { l: f[0] / 100, t: f[1] / 100, r: 1 - f[2] / 100, b: 1 - f[3] / 100 }, npc: null, head: null };
const S = sc.getBoundingClientRect();
if (!S.width || !S.height) return { must: null, npc: null, head: null };
const rel = (el) => {
if (!el || !sc.contains(el) || !el.offsetWidth || !el.offsetHeight) return null;
const cs = getComputedStyle(el);
if (cs.display === "none" || cs.visibility === "hidden") return null;
const r = el.getBoundingClientRect();
return { l: Math.max(0, (r.left - S.left) / S.width), t: Math.max(0, (r.top - S.top) / S.height), r: Math.min(1, (r.right - S.left) / S.width), b: Math.min(1, (r.bottom - S.top) / S.height) };
};
const bd = document.getElementById("q2Board");
const boardMatters = bd && (bd.children.length || (st && (st.type === "fill" || st.type === "ask" || st.type === "pay" || st.receipt || (st.answers || []).some(a => a.put))));
let must = boardMatters ? rel(bd) : null;
sc.querySelectorAll(".q2-focus").forEach(el => { must = union(must, rel(el)); });
const nEl = document.getElementById("q2Npc"), full = rel(nEl);
if (!full) return { must, npc: null, head: null };
const fh = full.b - full.t;
const head = { l: full.l, r: full.r, t: full.t + fh * 0.11, b: full.t + fh * 0.3 };
const npc = Object.assign({}, full);
if (nEl.dataset.cut) npc.b = Math.max(head.b, Math.min(npc.b, +nEl.dataset.cut / 100));
return { must, npc, head };
}
const PANEL_FADE = 12;
let lastCam = "";
function fit() {
const sc = document.getElementById("q2Scene");
if (!root || !root.isConnected || !sc) return;
const cw = root.clientWidth, ch = root.clientHeight;
if (!cw || !ch) return;
const top = document.getElementById("q2Top"), head = document.getElementById("q2Head"), panel = document.getElementById("q2Panel");
let yTop = top ? top.offsetTop + top.offsetHeight : 0;
if (head && head.offsetHeight > 0) yTop = head.offsetTop + head.offsetHeight;
yTop += 6;
const yBot = panel && panel.offsetHeight ? ch - panel.offsetHeight + PANEL_FADE : ch;
const free = Math.max(60, yBot - yTop);
const W0 = Math.max(cw, ch * 2 / 3);
const sizeFor = (f, tight) => {
const want = Math.min(free / (1.5 * Math.max(0.05, f.b - f.t)), cw / Math.max(0.05, f.r - f.l));
return Math.min(W0, Math.max(tight ? cw * 0.8 : Math.max(cw, yBot / 1.5), want));
};
const P = focusParts(sc);
const tries = (P.head ? [union(P.must, P.npc), union(P.must, P.head)] : [P.must]).filter(Boolean);
let f = null, W = W0, fits = false;
for (let i = 0; i < tries.length; i++) {
const c = tries[i]; f = c; W = sizeFor(c, P.head && P.must && i === tries.length - 1);
fits = (c.b - c.t) * W * 1.5 <= free + 1; if (fits) break;
}
const H = W * 1.5;
let x, y;
if (f) {
x = cw / 2 - (f.l + f.r) / 2 * W;
y = fits ? (yTop + yBot) / 2 - (f.t + f.b) / 2 * H
: yTop - f.t * H;
} else { x = (cw - W) / 2; y = Math.min(0, (yTop + yBot) / 2 - H / 2); }
x = W < cw ? (cw - W) / 2 : Math.min(0, Math.max(cw - W, x));
let yMax = Math.max(0, yTop - 50);
if (P.head && f && f.t <= P.head.t + 1e-6) yMax = Math.max(yMax, yTop - P.head.t * H);
y = Math.min(yMax, Math.max(Math.min(0, yBot - H), y));
const cam = [W, H, x, y].map(v => Math.round(v * 10) / 10).join();
if (cam === lastCam && sc.style.width) return;
lastCam = cam;
sc.style.width = W + "px"; sc.style.height = H + "px"; sc.style.left = x + "px"; sc.style.top = y + "px";
if (!sc.classList.contains("q2-cam")) requestAnimationFrame(() => sc.classList.add("q2-cam"));
}
let fitRaf = 0, fitLate = 0;
const refit = () => { cancelAnimationFrame(fitRaf); fitRaf = requestAnimationFrame(fit); };
const refitSoon = () => { refit(); clearTimeout(fitLate); fitLate = setTimeout(refit, 450); };
let fitHooked = false, ro = null, mo = null;
function shell() {
openQuestSection();
document.getElementById("quest").classList.add("q2-host");
questView.innerHTML = `<div class="q2" id="q2">
      <div class="q2-scene" id="q2Scene" style="background-image:url('${Q.bg}')">
        <div class="q2-npc" id="q2Npc"></div>
        <div class="q2-board" id="q2Board"></div>
      </div>
      <div class="q2-top" id="q2Top"><button class="q2-x" id="q2X" aria-label="Выйти">✕</button><div class="q2-bar"><i id="q2Bar"></i></div></div>
      <div class="q2-head" id="q2Head"><div class="q2-say" id="q2Say" hidden></div></div>
      <div class="q2-panel" id="q2Panel"></div>
    </div>`;
root = document.getElementById("q2");
document.getElementById("q2Scene").dataset.bg = Q.bg;
root.dataset.bg = Q.bg;
lastCam = "";
if (ro) ro.disconnect();
if (mo) mo.disconnect();
if (window.ResizeObserver) { ro = new ResizeObserver(refit); ["q2Panel", "q2Head"].forEach(id => ro.observe(document.getElementById(id))); ro.observe(root); }
const sc0 = document.getElementById("q2Scene");
mo = new MutationObserver(list => {
if (list.some(m => m.type === "childList" ? !(m.target.closest && m.target.closest(".ci")) : m.target.matches && m.target.matches("#q2Npc, #q2Board, .q2-focus"))) refitSoon();
});
mo.observe(sc0, { childList: true, subtree: true, attributes: true, attributeFilter: ["style", "class", "hidden"] });
if (!fitHooked) { fitHooked = true; window.addEventListener("resize", refit); }
const n = Q.npc, box = document.getElementById("q2Npc"), nid = n ? g(n.id) : "";
if (n && window.HirbisChars && HirbisChars.has(nid)) {
box.innerHTML = charImgHTML(nid);
placeNpc(box, npcFor(Q.steps[0], Q.bg));
} else box.remove();
window.scrollTo(0, 0);
fit();
document.getElementById("q2X").onclick = () => { if (!askExit()) exitNow(); };
}
function exitNow() {
const a = document.getElementById("q2Ask"); if (a) a.remove();
if (window.track && !(quest && quest._ended)) track("quest_exit", quest ? quest.id : Q.id);
leave();
}
function askExit() {
if (document.getElementById("q2Ask")) return false;
if (!Q || (quest && quest._ended) || k === 0) return false;
const w = document.createElement("div");
w.className = "tip-wrap"; w.id = "q2Ask";
w.innerHTML = `<div class="tip-card"><div class="tip-badge">🚪 Выйти из квеста?</div>
      <p>Квест начнётся заново — пройденные шаги не сохранятся.</p>
      <button class="btn blue tip-go" type="button" id="q2Stay">Остаться</button>
      <button class="btn ghost" type="button" id="q2Leave" style="margin-top:8px;width:100%">Выйти</button></div>`;
document.body.appendChild(w);
w.classList.add("show");
w.querySelector("#q2Stay").onclick = () => w.remove();
w.querySelector("#q2Leave").onclick = exitNow;
return true;
}
window.q2AskExit = askExit;
function progress() { const b = document.getElementById("q2Bar"); if (b) b.style.width = Math.round(k / Q.steps.length * 100) + "%"; }
function sellerSays(line) {
const box = document.getElementById("q2Say");
if (!box || !line) return;
box.hidden = false;
box.innerHTML = `<div class="q2-who">${esc(g(curWho || Q.seller))}</div><div class="q2-he" dir="rtl">${esc(he(line))}</div>
      <div class="q2-tr">${esc(tr(line))}</div><button class="q2-ru" type="button">перевод</button>`;
box.classList.remove("in"); void box.offsetWidth; box.classList.add("in");
const ru = box.querySelector(".q2-ru");
ru.onclick = () => { ru.textContent = g(line.ru); ru.classList.add("open"); };
box.querySelector(".q2-he").onclick = () => speak(he(line));
speak(he(line));
const npc = document.querySelector("#q2Npc .ci");
if (npc && (!curWho || g(curWho) === g(Q.seller))) { npc.classList.add("talking"); clearTimeout(npc._tt); npc._tt = setTimeout(() => npc.classList.remove("talking"), 900 + he(line).length * 60); }
}
function npcAct(name, ms) {
const ci = document.querySelector("#q2Npc .ci");
if (!ci) return;
ci.classList.remove("ci-happy", "ci-oops", "ci-hop"); void ci.offsetWidth;
ci.classList.add("ci-" + name); if (name === "happy") ci.classList.add("ci-hop");
clearTimeout(ci._a); ci._a = setTimeout(() => ci.classList.remove("ci-happy", "ci-oops", "ci-hop"), ms || 1500);
}
function put(id, big, upright) {
const b = document.getElementById("q2Board");
if (!b) return;
const el = document.createElement("img");
el.src = pic(id); el.alt = ""; el.draggable = false;
if (big) { el.className = "q2-bread"; b.innerHTML = ""; }
else {
const n = placed.length, ang = n * 2.4, r = 6 + (n % 4) * 5;
el.className = "q2-piece";
el.style.left = (50 + Math.cos(ang) * r * 1.6) + "%"; el.style.top = (52 + Math.sin(ang) * r) + "%";
el.style.setProperty("--rot", upright ? "0deg" : (Math.round(Math.random() * 50) - 25) + "deg");
}
b.appendChild(el);
placed.push(id);
if (typeof playSound === "function") playSound("pop");
if (typeof vibrate === "function") vibrate("light");
}
function micBtn(label, onAlts) {
const btn = document.createElement("button");
btn.className = "q2-mic"; btn.type = "button";
btn.innerHTML = `<span class="q2-mic-ic">🎤</span><span>${esc(label)}</span>`;
btn.onclick = () => {
if (btn.classList.contains("on")) return;
hush();
btn.classList.add("on");
const t = token;
listenHe(alts => { btn.classList.remove("on"); if (alive(t)) onAlts(alts); },
err => { btn.classList.remove("on"); if (!alive(t)) return;
if (err === "no-speech" || err === "aborted") { hint("Не расслышал — нажми 🎤 и скажи ещё раз"); return; }
store.set("nospeak_until", Date.now() + 86400000);
if (typeof showToast === "function") showToast(err === "not-allowed" || err === "service-not-allowed" ? "Микрофон не разрешён — пока отвечай кнопками" : "Голос тут не работает — пока отвечай кнопками");
render(); });
};
return btn;
}
function hint(text, bad) {
const h = document.getElementById("q2Hint");
if (!h) return;
h.textContent = text; h.className = "q2-hint" + (bad ? " bad" : "");
}
function noSpeakLink(panel) {
if (!micOK()) return;
const a = document.createElement("button");
a.className = "q2-nospeak"; a.type = "button"; a.textContent = "🙊 Не могу сейчас говорить";
a.onclick = () => { store.set("nospeak_until", Date.now() + 15 * 60000); render(); };
panel.appendChild(a);
}
function render() {
const t = ++token;
const st = Q.steps[k];
progress();
const panel = document.getElementById("q2Panel");
if (!panel) return;
panel.innerHTML = "";
panel.scrollTop = 0;
setTimeout(() => { if (alive(t)) fit(); }, 0); setTimeout(() => { if (alive(t)) fit(); }, 450);
if (!st) { finish(t); return; }
setScene(st);
if (window.Q2_STEPS && typeof Q2_STEPS[st.type] === "function") {
if (st.seller) sellerSays(st.seller); else if (st.seller === null) { const sb = document.getElementById("q2Say"); if (sb) sb.hidden = true; }
return Q2_STEPS[st.type](stepApi(st, panel, t));
}
if (st.type === "ask") return renderAsk(st, panel, t);
if (st.receipt) { showReceipt(st); st.answers = receiptAnswers(st); }
else if (st.fixReceipt && receiptLines) showReceipt(Q.steps.find(s => s.receipt), true);
if (st.type === "wrap") {
sellerSays(st.seller);
setTimeout(() => {
if (!alive(t)) return;
const b = document.getElementById("q2Board");
b.classList.add("rolling");
setTimeout(() => { if (!alive(t)) return; b.classList.remove("rolling"); b.innerHTML = `<img class="q2-bread done" src="${pic(placed[0] === "pita" ? "pita_done" : "wrap_done")}" alt="">`; if (typeof playSound === "function") playSound("right"); }, 900);
setTimeout(() => { if (alive(t)) { k++; render(); } }, 2600);
}, 1200);
panel.innerHTML = `<div class="q2-wait">Продавец заворачивает… 🌯</div>`;
return;
}
if (st.seller) sellerSays(st.seller);
else if (st.seller === null) { const sb = document.getElementById("q2Say"); if (sb) sb.hidden = true; }
if (st.type === "fill") return renderFill(st, panel, t);
panel.innerHTML = `<div class="q2-task">${esc(g(st.hint || (st.type === "pay" ? "Заплати и поблагодари" : micOK() ? "Ответь вслух на иврите 🎤" : "Ответь")))}</div><div class="q2-hint" id="q2Hint"></div><div class="q2-chips" id="q2Chips"></div>`;
const chips = panel.querySelector("#q2Chips");
const payId = st.payWith || "bill50";
let paid = st.type !== "pay" || placed.includes(payId);
const done = (ans) => {
if (!alive(t)) return;
if (ans.ok === false) { mistakes++; npcAct("oops", 1300); hint(g(ans.why || "Не совсем — подумай ещё 🙂"), true); return; }
if (!paid) { hint(payId === "bill50" ? "Сначала заплати — нажми на купюру 💵" : payId === "card" ? "Сначала заплати — нажми на карту 💳" : "Сначала нажми на картинку над фразой 👆", true); return; }
points += 10;
setTimeout(() => npcAct("happy", 1400), 250);
if (ans.put) put(ans.put, ans.put === "lafa" || ans.put === "pita", st.upright);
panel.querySelectorAll("button").forEach(b => b.disabled = true);
hint("✓ " + he(ans));
setTimeout(() => { if (alive(t)) { k++; render(); } }, 1300);
};
if (st.type === "pay") {
const bill = document.createElement("button");
bill.className = "q2-bill"; bill.type = "button";
bill.innerHTML = `<img src="${pic(payId)}" alt="оплата">`;
if (paid) bill.classList.add("gone");
bill.onclick = () => {
if (paid) return; paid = true; bill.classList.add("gone");
const b = document.getElementById("q2Board"); const el = document.createElement("img");
el.src = pic(payId); el.className = "q2-piece q2-money"; b.appendChild(el); placed.push(payId);
if (typeof playSound === "function") playSound("right");
if (st.silent) {
points += 10; hint(g(st.silentHint || "✓"));
setTimeout(() => { if (alive(t)) { k++; render(); } }, 2200);
return;
}
hint(micOK() ? "Теперь скажи фразу 🎤" : "Теперь нажми на фразу");
};
chips.before(bill);
if (st.silent) {
if (paid) setTimeout(() => { if (alive(t)) { k++; render(); } }, 600);
return;
}
}
const mic = micOK();
const shown = (st.answers || []).map(fillAns).filter(a => !mic || a.ok !== false);
shown.forEach(ans => {
const c = document.createElement("button");
c.className = "q2-chip"; c.type = "button";
c.innerHTML = `<b dir="rtl">${esc(he(ans))}</b><span>${esc(tr(ans))} · ${esc(g(ans.ru))}</span>`;
c.onclick = () => { speak(he(ans)); if (!mic) done(ans); };
chips.appendChild(c);
});
if (mic) {
chips.hidden = true;
const ok = shown[0], words = ok ? he(ok).split(/\s+/) : [], trw = ok ? tr(ok).split(/\s+/) : [];
let level = 0;
const hb = document.createElement("button");
hb.className = "q2-hintbtn"; hb.type = "button"; hb.textContent = "💡 Подсказка";
hb.onclick = () => {
if (!ok) return;
level++;
if (level === 1 && words.length > 1) {
const n = Math.max(1, Math.ceil(words.length / 3));
hint(`Начни так: ⁨${words.slice(0, n).join(" ")} …⁩ (${trw.slice(0, n).join(" ")} …)`);
speak(words.slice(0, n).join(" "));
hb.textContent = "💡 Ещё подсказка";
} else { chips.hidden = false; hb.remove(); hint("Послушай (нажми на фразу) — и скажи сам" + g("{m:}{f:а}") + " 🎤"); }
};
panel.appendChild(micBtn("Нажми и скажи", alts => {
const b = bestAnswer(alts, st.answers.map(fillAns));
if (b === "tie") hint("Скажи целиком один вариант 🙂", true);
else if (b) done(b);
else { voiceMiss++; hint(`Я услышал «${alts[0] || "…"}». Скажи ещё раз — или возьми подсказку 💡`, true); }
}));
panel.appendChild(hb);
noSpeakLink(panel);
}
}
function stepApi(st, panel, t) {
return {
st, panel, Q, root,
alive: () => alive(t),
next: (delay) => setTimeout(() => { if (alive(t)) { root.classList.remove("q2-filling", "q2-asking"); k++; render(); } }, delay == null ? 1200 : delay),
redraw: () => render(),
mistake: () => { mistakes++; npcAct("oops", 1300); },
voiceMiss: () => { voiceMiss++; },
good: (pts) => { points += pts == null ? 10 : pts; npcAct("happy", 1400); },
put: (id, big, upright) => put(id, big, upright), placed: () => placed.slice(),
board: () => document.getElementById("q2Board"), scene: () => document.getElementById("q2Scene"),
fit: () => refitSoon(),
hint, say: (line) => sellerSays(line), speak: (x) => speak(typeof x === "string" ? x : he(x)), hush,
micOK, micBtn: (label, onAlts) => micBtn(label, onAlts), noSpeakLink: () => noSpeakLink(panel),
matches, namedItems, heSim: (a, b) => heSim(a, b), heNorm: (a) => heNorm(a),
he, tr, g, esc, pic, npcAct,
word: (w) => { (Q._words || (Q._words = [])).push(w); }
};
}
function renderFill(st, panel, t) {
const chosen = new Set(st.items.filter(it => placed.includes(it.id)).map(it => it.id));
panel.innerHTML = `<div class="q2-task">${esc(g(st.task || "Скажи, что положить. Можно несколько сразу!"))} Потом скажи <bdi dir="rtl">${esc(he(st.done))}</bdi> (${esc(g(st.done.ru)).toLowerCase()})</div>
      <div class="q2-hint" id="q2Hint">${esc(st.trayHint || "Не знаешь слово — нажми на лоток 👇")}</div>
      <div class="q2-trays${micOK() ? " quiet" : ""}" id="q2Trays">${st.items.map(it => `<button class="q2-tray" type="button" data-id="${it.id}"><img src="${pic(it.id)}" alt=""><span class="q2-tray-he" dir="rtl">${esc(he(it))}</span></button>`).join("")}</div>
      <div class="q2-row" id="q2Row"></div>`;
const trays = panel.querySelector("#q2Trays"), row = panel.querySelector("#q2Row");
root.classList.add("q2-filling");
chosen.forEach(id => { const tb = trays.querySelector(`[data-id="${id}"]`); if (tb) tb.classList.add("used"); });
const add = (it) => {
if (chosen.has(it.id)) return false;
chosen.add(it.id); points += 5;
put(it.id, false);
const tb = trays.querySelector(`[data-id="${it.id}"]`); if (tb) tb.classList.add("used");
return true;
};
const finishFill = () => {
if (chosen.size < (st.min || 1)) { hint(`Положи хотя бы ${st.min || 1} — назови, что хочешь`, true); return false; }
panel.querySelectorAll("button").forEach(b => b.disabled = true);
hint("✓ " + he(st.done));
setTimeout(() => { if (alive(t)) { root.classList.remove("q2-filling"); k++; render(); } }, 1200);
return true;
};
trays.querySelectorAll(".q2-tray").forEach(b => b.onclick = () => {
const it = st.items.find(x => x.id === b.dataset.id);
speak(he(it));
trays.querySelectorAll(".q2-tray").forEach(x => x.classList.toggle("open", x === b));
if (micOK()) hint(`«${he(it)}» — ${tr(it)} (${g(it.ru)}). Теперь скажи это 🎤`);
else if (add(it)) hint(`✓ ${he(it)} — ${g(it.ru)}`);
});
const doneChip = document.createElement("button");
doneChip.className = "q2-chip q2-done"; doneChip.type = "button";
doneChip.innerHTML = `<b dir="rtl">${esc(he(st.done))}</b><span>${esc(tr(st.done))} · ${esc(g(st.done.ru))}</span>`;
doneChip.onclick = () => { speak(he(st.done)); if (!micOK()) finishFill(); };
row.appendChild(doneChip);
if (micOK()) {
row.appendChild(micBtn(st.micLabel || "Скажи начинку", alts => {
const got = namedItems(alts, st.items).filter(add);
if (matches(alts, st.done)) { if (finishFill()) return; if (!got.length) return; }
if (got.length) hint("✓ " + got.map(he).join(", ") + " — ещё что-то? Или: " + he(st.done));
else { voiceMiss++; hint(`Я услышал «${alts[0] || "…"}». Нажми на лоток — послушай — и скажи`, true); }
}));
noSpeakLink(panel);
}
}
let asked = new Set();
function renderAsk(st, panel, t) {
if (st.seller) sellerSays(st.seller);
const mic = micOK(), revealed = st._rev || (st._rev = new Set());
const list = () => st.items.map(it => {
const on = asked.has(it.id), quiet = mic && !on && !revealed.has(it.id);
return `<button class="q2-ask${on ? " done " + (it.yes ? "yes" : "no") : ""}" type="button" data-id="${it.id}">
        <span class="q2-ask-mark">${on ? (it.yes ? "✓" : "✗") : "?"}</span>
        <span class="q2-ask-t">${quiet ? `<b>${esc(g(it.q.ru))}</b><small>💡 нажми — подсказка</small>`
: `<b dir="rtl">${esc(he(it.q))}</b><small>${esc(tr(it.q))} · ${esc(g(it.q.ru))}</small>`}${on ? `<em><bdi dir="rtl">${esc(he(it.a))}</bdi> — ${esc(g(it.a.ru))}</em>` : ""}</span></button>`;
}).join("");
const need = Math.min(st.min || st.items.length, st.items.length);
const left = () => Math.max(0, need - st.items.filter(it => asked.has(it.id)).length);
panel.innerHTML = `<div class="q2-task">${esc(g(st.task || "Спроси хозяина"))}</div><div class="q2-hint" id="q2Hint">${left() ? `Задай ещё ${left()} ${left() === 1 ? "вопрос" : left() < 5 ? "вопроса" : "вопросов"}` : ""}</div>
      <div class="q2-asks" id="q2Asks">${list()}</div><div class="q2-row" id="q2Row"></div>`;
const box = panel.querySelector("#q2Asks"), row = panel.querySelector("#q2Row");
root.classList.add("q2-filling", "q2-asking");
const nextBtn = () => {
if (left() || row.querySelector(".q2-next")) return;
const b = document.createElement("button"); b.className = "btn blue q2-next"; b.type = "button"; b.textContent = "Дальше";
b.onclick = () => { if (!alive(t)) return; root.classList.remove("q2-filling", "q2-asking"); k++; render(); };
row.prepend(b);
b.scrollIntoView && b.scrollIntoView({ block: "nearest", behavior: "smooth" });
};
const ask = (it, byVoice) => {
if (!it || asked.has(it.id)) return;
asked.add(it.id); points += 5;
setTimeout(() => { if (!alive(t)) return;
sellerSays(it.a);
if (it.put) put(it.put, false);
box.innerHTML = list(); bind();
const l = left(); hint(l ? `Ещё ${l}` : "Можно спросить ещё или нажать «Дальше»");
nextBtn();
}, byVoice ? 350 : 700 + he(it.q).length * 70);
};
const bind = () => box.querySelectorAll(".q2-ask").forEach(b => b.onclick = () => {
const it = st.items.find(x => x.id === b.dataset.id);
if (asked.has(it.id)) { speak(he(it.a)); return; }
speak(he(it.q));
if (!micOK()) ask(it);
else { revealed.add(it.id); box.innerHTML = list(); bind(); hint(`Скажи: ⁨${he(it.q)}⁩ 🎤`); }
});
bind(); nextBtn();
const b0 = document.getElementById("q2Board");
st.items.forEach(it => { if (asked.has(it.id) && it.put && b0 && !b0.querySelector(`img[src$="/${it.put}.webp"]`)) put(it.put, false); });
if (micOK()) {
row.appendChild(micBtn(st.micLabel || "Спроси", alts => {
const score = (it) => Math.max(...alts.map(a => heSim(a, he(it.q))), ...alts.map(a => heNorm(a).includes(heNorm(he(it.q))) ? 1 : 0));
const hit = st.items.filter(it => !asked.has(it.id) && matches(alts, it.q)).sort((x, y) => score(y) - score(x));
if (hit.length > 1 && score(hit[0]) === score(hit[1])) hint("Спроси что-то одно 🙂", true);
else if (hit.length) ask(hit[0], true);
else { voiceMiss++; hint(`Я услышал «${alts[0] || "…"}». Нажми на вопрос — послушай — и спроси`, true); }
}));
noSpeakLink(panel);
}
}
let receiptExtra = null, receiptLines = null;
function showReceipt(st, fixed) {
const R = st.receipt, b = document.getElementById("q2Board");
if (!receiptLines) {
const ordered = Q.steps.filter(s => s.type === "fill").flatMap(s => s.items).filter(it => placed.includes(it.id));
const pool = (R.extra || []).filter(x => !placed.includes(x.id)); receiptExtra = pool[Math.floor(Math.random() * pool.length)] || null;
receiptLines = ordered.map(it => ({ it, p: (R.prices || {})[it.id] || 20 }));
if (receiptExtra) receiptLines.splice(Math.floor(Math.random() * (receiptLines.length + 1)), 0, { it: receiptExtra, p: receiptExtra.price || 30, extra: true });
}
const lines = fixed ? receiptLines.filter(l => !l.extra) : receiptLines;
const sum = lines.reduce((s, l) => s + l.p, 0);
b.innerHTML = `<div class="q2-receipt"><div class="q2-rc-h" dir="rtl">חֶשְׁבּוֹן</div>${lines.map(l =>
`<div class="q2-rc-l"><b dir="rtl">${esc(he(l.it))}</b><span>${l.p} ₪</span></div>`).join("")}<div class="q2-rc-s"><b dir="rtl">סַךְ הַכּוֹל</b><span>${sum} ₪</span></div></div>`;
}
function receiptAnswers(st) {
const tpl = (st._origAnswers || st.answers).find(a => /\{X\}/.test(a.he || "")) || { he: "לֹא הִזְמַנְתִּי {X}.", tr: "ло хизманти {X}.", ru: "Я не заказывал(а): {X}" };
const rest = (st._origAnswers || (st._origAnswers = st.answers)).filter(a => !/\{X\}/.test(a.he || ""));
const per = receiptLines.map(l => Object.assign({}, tpl, { he: tpl.he.replace("{X}", l.it.he), tr: (tpl.tr || "").replace("{X}", l.it.tr || ""), ru: (tpl.ru || "").replace("{X}", l.it.ru || ""),
also: undefined, ok: l.extra ? undefined : false, why: l.extra ? undefined : "Это ты заказывал{m:}{f:а}! Посмотри на другую строку 🙂" }));
return per.concat(rest);
}
function fillAns(a) {
if (!receiptExtra || !/\{X\}/.test(a.he || "")) return a;
return Object.assign({}, a, { he: a.he.replace("{X}", receiptExtra.he), tr: (a.tr || "").replace("{X}", receiptExtra.tr || ""), ru: (a.ru || "").replace("{X}", receiptExtra.ru || "") });
}
function finish(t) {
sellerSays(Q.outro);
const perfect = mistakes === 0;
const base = typeof perfectRaw === "function" && typeof QUEST_RATIO !== "undefined" ? QUEST_RATIO * perfectRaw(10) : points;
const pts = Math.round(base * (perfect ? 2 : 1));
store.set(todayKey(), store.get(todayKey(), 0) + pts);
window.streakHold = !!window.HAnim;
if (typeof streakDone === "function") streakDone();
const qid = qFile ? "q-" + qFile : Q.id;
if (window.track) track("quest_end", qid);
if (typeof quest !== "undefined" && quest) quest._ended = true;
store.set("quest2_" + Q.id, true);
if (qFile) { store.set("quest_q-" + qFile, true); if (perfect) store.set("questGold_q-" + qFile, true); }
const where = typeof questLevel === "function" && qFile ? questLevel("q-" + qFile) : null;
const lvl = where ? where.lvl : null;
const weak = mistakes >= 4 || voiceMiss >= 8;
if (weak && lvl) store.set("review_" + lvl.id, true);
const gold = lvl && typeof levelGold === "function" && levelGold(lvl);
const panel = document.getElementById("q2Panel");
const words = Q.steps.flatMap(s => s.type === "fill" ? s.items.filter(it => placed.includes(it.id)) : s.type === "ask" ? s.items.filter(it => asked.has(it.id) && it.word).map(it => it.word) : []).concat(Q._words || []);
panel.innerHTML = `<div class="q2-end">
      <h2>${perfect ? "Без единой ошибки! ⭐" : esc(Q.finishTitle || "Шаурма твоя! 🌯")}</h2>
      ${where ? `<div class="q2-lvl">${gold ? `🏅 Уровень ${where.n} золотой!` : `✓ Уровень ${where.n} пройден`}</div>` : ""}
      <div class="q2-pts">+${pts} ${pts % 10 === 1 && pts % 100 !== 11 ? "очко" : [2, 3, 4].includes(pts % 10) && ![12, 13, 14].includes(pts % 100) ? "очка" : "очков"}</div>
      ${words.length ? `<div class="q2-words">${words.map(w => `<button class="q2-word" type="button" data-he="${esc(he(w))}"><b dir="rtl">${esc(he(w))}</b><span>${esc(g(w.ru))}</span></button>`).join("")}</div>` : ""}
      ${weak && lvl ? `<div class="q2-weak">Было трудно — это нормально! Я собрал${g("")} для тебя уроки повторения 🔁</div><button class="btn orange" id="q2Rev">🔁 Начать повторение</button>` : ""}
      <button class="btn blue" id="q2Fin">Дальше</button>
      <button class="btn ghost" id="q2Again">Пройти ещё раз</button></div>`;
panel.querySelectorAll(".q2-word").forEach(b => b.onclick = () => speak(b.dataset.he));
document.getElementById("q2Fin").onclick = leave;
document.getElementById("q2Again").onclick = () => { hush(); token++; loadQuest2(qFile || Q.id); };
const rv = document.getElementById("q2Rev");
if (rv) rv.onclick = () => { hush(); token++; startReview(lvl.id); };
if (typeof vibrate === "function") vibrate("success");
if (window.HAnim) HAnim.play("lessonEnd", { cards: false, title: Q.finishTitle || "Шаурма твоя!" })
.then(() => { window.streakHold = false; return window.streakShow ? streakShow() : null; })
.catch(() => { window.streakHold = false; });
if (typeof playSound === "function") setTimeout(() => playSound("finish"), 300);
}
window.q2Hush = hush;
window.Q2_READY = ["shawarma", "dira", "makolet", "bus", "shabbat", "cafe", "shuk", "rofe", "avoda"];
window.q2Test = { matches, namedItems, go: (n) => { k = n; render(); }, steps: () => Q ? Q.steps.length : 0 };
let qFile = "";
window.startQuest2 = function (id) {
if (window.playCutscene) playCutscene(id, () => loadQuest2(id)); else loadQuest2(id);
};
let loadSeq = 0;
function loadQuest2(id) {
const my = ++loadSeq;
const shown = () => { const s = document.querySelector("body > section:not([hidden])"); return s ? s.id : ""; };
const from = shown();
fetch(`content/${COURSE_LANG}/quests2/${id}.json`).then(r => r.json()).then(d => {
if (my !== loadSeq || shown() !== from) return;
qFile = id; Q = d; k = 0; placed = []; points = 0; mistakes = 0; voiceMiss = 0; curWho = ""; asked = new Set(); receiptExtra = null; receiptLines = null;
quest = { id: "q-" + id, _ended: false };
if (window.HPack) HPack.background(null, d.steps, false);
shell();
if (window.track) track("quest_start", "q-" + id);
const panel = document.getElementById("q2Panel");
panel.innerHTML = `<div class="q-goal"><div class="q-goal-k">🎯 Твоя цель</div><div class="q-goal-t">${esc(g(d.goal))}</div>
        <div class="q-goal-s">${micOK() ? "Отвечай голосом 🎤 — не знаешь слово, нажми на подсказку" : "Нажимай на фразы на иврите"}</div>
        <button class="btn blue q-goal-go" id="q2Go">Начать</button></div>`;
document.getElementById("q2Go").onclick = () => { if (typeof playSound === "function") playSound("pop"); render(); };
}).catch(() => showToast("Не получилось загрузить квест 😕"));
}
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== cutscene.js ===== */
try {
(function () {
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
let DATA = null;
const NAMES = { david: "Давид", tzila: "Циля" };
function load() {
return DATA ? Promise.resolve(DATA) : fetch(`content/${COURSE_LANG}/scenes/scenes.json`).then(r => r.json()).then(j => (DATA = j.scenes || {}));
}
window.playCutscene = function (id, done, force) {
const seen = store.get("scenesSeen", []);
if (!force && seen.includes(id)) { done(false); return; }
load().then(S => {
const sc = S[id];
if (!sc || !sc.frames || !sc.frames.length) { done(false); return; }
run(id, sc, () => { if (!seen.includes(id)) store.set("scenesSeen", seen.concat(id)); done(true); });
}).catch(() => done(false));
};
function run(id, sc, done) {
const old = document.getElementById("csPlay"); if (old) old.remove();
const w = document.createElement("div");
w.id = "csPlay"; w.className = "cs-wrap";
w.innerHTML = `<div class="cs-stage"><div class="cs-cam" id="csCam"><div class="cs-bg" id="csBg"></div><div class="cs-chars" id="csChars"></div></div></div>
      <div class="cs-top"><div class="cs-dots" id="csDots"></div><button class="cs-skip" id="csSkip" type="button">Пропустить ›</button></div>
      <div class="cs-head"><div class="cs-bubble" id="csBubble" hidden></div><div class="cs-say" id="csSay" hidden></div></div>
      <div class="cs-tap">нажми, чтобы продолжить</div>`;
document.body.appendChild(w);
requestAnimationFrame(() => w.classList.add("show"));
let i = -1, finished = false, lastBg = "";
const hushIt = () => {
try { if (typeof ttsReq !== "undefined") ttsReq++; if (typeof ttsPlayer !== "undefined" && ttsPlayer) ttsPlayer.pause(); } catch (e) {}
try { if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) {}
};
const end = () => {
if (finished) return; finished = true; hushIt();
w.classList.remove("show"); setTimeout(() => { w.remove(); if (!w._dead) done(); }, 260);
};
w._end = end;
w._stop = () => { finished = true; w._dead = true; hushIt(); };
const show = () => {
const f = sc.frames[i];
document.getElementById("csDots").innerHTML = sc.frames.map((_, k) => `<i class="${k <= i ? "on" : ""}"></i>`).join("");
const bg = document.getElementById("csBg"), cam = document.getElementById("csCam");
const st = w.querySelector(".cs-stage"), s = Math.max(1, (f.cam || [])[2] || 1);
const fx = Math.min(1, w.clientWidth / (st.clientWidth || 1)), fy = Math.min(1, w.clientHeight / (st.clientHeight || 1));
const clampC = (v, fr) => Math.max(50 * fr / s, Math.min(100 - 50 * fr / s, v));
const feet = Math.max(0, ...(f.chars && f.chars.length ? (f.pos || []).map(p => p[1]) : []));
const cy = feet ? feet - 40 * fy / s : ((f.cam || [])[1] || 50);
const c3 = f.cam || feet ? [clampC((f.cam || [])[0] || 50, fx), clampC(cy, fy), s] : [50, 50, 1], camKey = (f.bg || lastBg) + c3.join();
if (f.bg) bg.style.backgroundImage = `url('${f.bg}')`;
if (camKey !== lastBg) {
lastBg = camKey;
cam.style.setProperty("--cx", c3[0] + "%"); cam.style.setProperty("--cy", c3[1] + "%"); cam.style.setProperty("--cs", c3[2]);
cam.classList.remove("zoom"); void cam.offsetWidth; cam.classList.add("zoom");
}
const who = f.who ? g(f.who) : "";
const ids = (f.chars || []).filter(c => window.HirbisChars && HirbisChars.has(c));
const box = document.getElementById("csChars");
const entering = box.dataset.bg !== (f.bg || "");
box.dataset.bg = f.bg || "";
box.innerHTML = ids.map((c, k) => {
const p = (f.pos || [])[k] || [ids.length === 1 ? 50 : 26 + k * 48, 98, 45];
return `<div class="cs-ch${c === who ? " speak" : ""}${entering ? (p[0] < 50 ? " in-l" : " in-r") : ""}" style="left:${p[0]}%;bottom:${100 - p[1]}%;height:${p[2]}%">${charImgHTML(c)}</div>`;
}).join("");
const ACT_OK = /^(wave|point|happy|think|listen|surprised|oops)$/;
[...box.querySelectorAll(".cs-ch")].forEach((el, k) => {
const ci = el.querySelector(".ci"); if (!ci) return;
const act = (f.acts || [])[k], has = (a) => a && ACT_OK.test(a) && (HirbisChars.CHARS[ids[k]] || []).includes(a);
const doAct = () => { if (!has(act) || !ci.isConnected) return; ci.classList.add("ci-" + act); setTimeout(() => ci.classList.remove("ci-" + act), 2400); };
if (ids[k] === who) { ci.classList.add("talking"); setTimeout(() => { ci.classList.remove("talking"); doAct(); }, 1500); }
else setTimeout(doAct, entering ? 700 : 250 + k * 300);
});
const bub = document.getElementById("csBubble");
if (f.line) {
bub.hidden = false;
bub.innerHTML = `<button class="cs-spk" type="button" aria-label="Послушать">${window.SPK || "🔊"}</button><div class="cs-who">${esc(NAMES[who] || "")}</div><div class="cs-he" dir="rtl">${esc(g(f.line.he))}</div><div class="cs-tr tr">${esc(g(f.line.tr || ""))}</div><div class="cs-ru">${esc(g(f.line.ru || ""))}</div>`;
bub.classList.remove("in"); void bub.offsetWidth; bub.classList.add("in");
speak(g(f.line.he));
} else bub.hidden = true;
const say = document.getElementById("csSay");
if (f.say) { say.hidden = false; say.textContent = g(f.say); say.classList.remove("in"); void say.offsetWidth; say.classList.add("in"); }
else say.hidden = true;
};
let lastTap = 0;
const next = () => { if (finished) return; const now = Date.now(); if (now - lastTap < 400) return; lastTap = now; i++; if (i >= sc.frames.length) { end(); return; } if (typeof playSound === "function" && i > 0) playSound("pop"); show(); };
w.onclick = (e) => { if (e.target.closest("#csSkip")) return; if (e.target.closest(".cs-spk") && sc.frames[i] && sc.frames[i].line) { speak(g(sc.frames[i].line.he)); return; } next(); };
document.getElementById("csSkip").onclick = (e) => { e.stopPropagation(); end(); };
next();
}
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== q2-makolet.js ===== */
try {
(function () {
window.Q2_STEPS = window.Q2_STEPS || {};
const P = "q2makolet-";
const state = (Q) => Q._mk || (Q._mk = { cart: [], extras: 0, words: {}, miss: 0 });
const own = (sc, cls) => [...sc.children].filter(el => el.classList.contains(P + cls));
const H = (s) => "\u2068" + s + "\u2069";
const snd = (n) => { if (typeof playSound === "function") playSound(n); };
const strip = (w) => (w.length > 3 ? w.replace(/^(וה|ו|ה)(?=...)/, "") : w);
function words(api, a) {
const t = (" " + api.heNorm(a) + " ").replace(/ (בלי|לא|ובלי|ולא) [^ ]+/g, " ");
return t.trim().split(" ").filter(Boolean).map(strip);
}
const formsOf = (api, x) => [api.he(x)].concat((x.also || []).map(api.g))
.map(f => api.heNorm(f).split(" ").filter(Boolean).map(strip).join(" ")).filter(Boolean);
function findGoods(api, alts, ids) {
const G = api.Q.goods, forms = [];
ids.forEach(id => G[id] && formsOf(api, G[id]).forEach(f => forms.push({ id, f })));
forms.sort((x, y) => y.f.length - x.f.length);
for (const a of alts) {
const out = [];
let s = " " + words(api, a).join(" ") + " ";
forms.forEach(({ id, f }) => {
if (s.includes(" " + f + " ")) { if (!out.includes(id)) out.push(id); s = s.split(" " + f + " ").join(" # "); }
});
s.trim().split(" ").forEach(w => {
if (w === "#" || w.length < 3) return;
let best = null, bs = 0;
forms.forEach(({ id, f }) => { if (f.includes(" ")) return; const v = api.heSim(w, f); if (v > bs) { bs = v; best = id; } });
if (best && bs >= 0.75 && !out.includes(best)) out.push(best);
});
if (out.length) return out;
}
return [];
}
function findDir(api, alts) {
const D = api.Q.dirs;
for (const a of alts) {
const ws = words(api, a), line = " " + ws.join(" ") + " ";
const sc = Object.keys(D).map(k => ({ k, v: Math.max(0, ...formsOf(api, D[k]).map(f =>
f.includes(" ") ? (line.includes(" " + f + " ") ? 1 : 0) : Math.max(0, ...ws.map(w => api.heSim(w, f))))) }))
.sort((x, y) => y.v - x.v);
if (sc[0].v >= 0.6 && sc[0].v - sc[1].v > 0.05) return sc[0].k;
}
return null;
}
function miss(api, M, alts, what) {
api.voiceMiss(); M.miss++;
api.hint(`Я услышал «${alts[0] || "…"}». ${what}` + (M.miss >= 3 ? " Не выходит? Ниже есть «🙊 Не могу сейчас говорить»" : ""), true);
}
function word(api, M, w) { const key = api.he(w); if (M.words[key]) return; M.words[key] = 1; api.word(w); }
const heStart = (s, n) => { let c = 0, out = ""; for (const ch of s) { if (/[א-ת]/.test(ch) && ++c > n) break; out += ch; } return out + "…"; };
function bestAnswer(api, alts, answers) {
for (const x of alts) {
const hits = answers.filter(a => api.matches([x], a));
if (!hits.length) continue;
const score = (a) => Math.max(...[api.he(a)].concat((a.also || []).map(api.g)).map(f => {
const A = api.heNorm(x), F = api.heNorm(f);
return F.length >= 3 && (" " + A + " ").includes(" " + F + " ") ? Math.max(api.heSim(x, f), 0.9) : api.heSim(x, f);
}));
return hits.sort((p, q) => score(q) - score(p) || (p.ok === false) - (q.ok === false))[0];
}
return null;
}
function sayPanel(api, M, o) {
const p = api.panel, mic = api.micOK();
p.innerHTML = `<div class="q2-task">${api.esc(api.g(o.task || "Ответь"))}</div><div class="q2-hint" id="q2Hint"></div><div class="q2-chips" id="mkChips"></div>`;
const chips = p.querySelector("#mkChips");
const shown = o.answers.filter(a => !mic || a.ok !== false);
const pick = (a) => { if (a.ok === false) (o.onWrong || (() => {}))(a); else o.onDone(a); };
shown.forEach(a => {
const c = document.createElement("button");
c.className = "q2-chip"; c.type = "button";
c.innerHTML = `<b dir="rtl">${api.esc(api.he(a))}</b><span>${api.esc(api.tr(a))} · ${api.esc(api.g(a.ru))}</span>`;
c.onclick = () => { api.speak(a); if (!mic) pick(a); };
chips.appendChild(c);
});
if (!mic) { api.hint(o.tapHint || "Нажми на фразу"); return; }
chips.hidden = true;
api.hint(api.g(o.micHint || "Скажи на иврите 🎤 Не знаешь как — возьми подсказку 💡"));
p.appendChild(api.micBtn(o.label || "Нажми и скажи", alts => {
const a = o.match ? o.match(alts) : bestAnswer(api, alts, o.answers);
if (a) { M.miss = 0; pick(a); return; }
if (o.onOther && o.onOther(alts)) return;
miss(api, M, alts, "Скажи ещё раз — или возьми подсказку 💡");
}));
const ok = shown.find(a => a.ok !== false), w = ok ? api.he(ok).split(/\s+/) : [], tw = ok ? api.tr(ok).split(/\s+/) : [];
let level = 0;
const hb = document.createElement("button");
hb.className = "q2-hintbtn"; hb.type = "button"; hb.textContent = "💡 Подсказка";
hb.onclick = () => {
if (!ok) return;
level++;
if (level === 1 && w.length > 1) {
const n = Math.max(1, Math.ceil(w.length / 3));
api.hint(`Начни так: ${H(w.slice(0, n).join(" ") + " …")} (${tw.slice(0, n).join(" ")} …)`);
api.speak(w.slice(0, n).join(" "));
hb.textContent = "💡 Ещё подсказка";
} else { chips.hidden = false; hb.remove(); api.hint(api.g("Послушай (нажми на фразу) — и скажи сам{m:}{f:а} 🎤")); }
};
p.appendChild(hb);
api.noSpeakLink();
}
const lockPanel = (api) => api.panel.querySelectorAll("button").forEach(b => b.disabled = true);
Q2_STEPS.mk_say = function (api) {
const { st } = api, M = state(api.Q);
if (st._done) return api.next(300);
sayPanel(api, M, {
task: st.hint, answers: st.answers || [],
onDone: (a) => {
if (!api.alive() || st._done) return;
st._done = true; api.good(10); lockPanel(api);
if (a.put) api.put(a.put, false, st.upright);
api.hint("✓ " + H(api.he(a)));
api.next(1300);
},
onWrong: (a) => { api.mistake(); api.hint(api.g(a.why || "Не совсем — подумай ещё 🙂"), true); }
});
};
function npcShow(on, pos) {
const n = document.getElementById("q2Npc");
if (!n) return;
n.style.display = on ? "" : "none";
if (on && pos) { n.style.right = pos.right + "%"; n.style.bottom = pos.bottom + "%"; n.style.height = pos.h + "%"; }
}
const clearAisle = (sc) => {
["view", "cart", "list"].forEach(c => own(sc, c).forEach(el => el.remove()));
const hd = document.getElementById("q2Head"); if (hd) own(hd, "list").forEach(el => el.remove());
};
const clearBelt = (sc) => ["front", "belt"].forEach(c => own(sc, c).forEach(el => el.remove()));
const anim = (el) => typeof el.animate === "function";
Q2_STEPS.mk_aisle = function (api) {
const { st, Q } = api, M = state(Q), G = Q.goods, sc = api.scene();
if (!sc) return;
const sides = { left: st.left, right: st.right };
const first = !st._init;
if (first) { st._init = true; st._v = "c"; st._asked = !st.ask; st._found = !st.ask; st._turned = false; }
clearBelt(sc);
const board = api.board(); if (board) board.style.display = "none";
const say = document.getElementById("q2Say");
let busy = false;
let voice = api.micOK();
const bgOf = (key) => api.pic(key === "c" ? st.bg : sides[key].bg);
function makeView(key) {
const v = document.createElement("div");
v.className = P + "view" + (key !== "c" ? " q2-focus" : ""); v.dataset.key = key;
v.style.backgroundImage = `url('${bgOf(key)}')`;
if (key !== "c") sides[key].items.forEach(it => {
const g = G[it.id]; if (!g) return;
const b = document.createElement("button");
b.type = "button"; b.className = P + "item" + (M.cart.includes(it.id) ? " taken" : ""); b.dataset.id = it.id;
b.style.left = it.x + "%"; b.style.top = it.y + "%"; b.style.width = (it.w || 16) + "%";
b.innerHTML = `<img src="${api.pic(it.id)}" alt="" draggable="false"><span class="${P}tag" dir="rtl">${api.esc(api.he(g))}</span>`;
b.onclick = () => tapItem(it.id, b);
v.appendChild(b);
});
return v;
}
function setView(key, how) {
const old = own(sc, "view"), v = makeView(key), last = old[old.length - 1];
sc.insertBefore(v, last ? last.nextSibling : sc.firstChild);
if (how === "l" || how === "r") { v.classList.add("in-" + how); old.forEach(o => o.classList.add(how === "l" ? "out-r" : "out-l")); }
else if (how === "f") v.classList.add("fwd");
if (how) setTimeout(() => old.forEach(o => o.remove()), 520); else old.forEach(o => o.remove());
}
const curView = () => { const a = own(sc, "view"); return a[a.length - 1]; };
let cart = own(sc, "cart")[0];
if (!cart) {
cart = document.createElement("div");
cart.className = P + "cart enter";
cart.innerHTML = `<img class="${P}hands" src="${api.pic("hands_cart")}" alt="" draggable="false"><div class="${P}pile"></div>`;
sc.appendChild(cart);
setTimeout(() => cart.classList.remove("enter"), 700);
}
const pile = cart.querySelector("." + P + "pile");
function pileItem(i, id) {
const row = Math.floor(i / 4), col = i % 4;
const sp = document.createElement("span");
sp.className = P + "pi" + (Q.list.includes(id) ? "" : " star");
sp.style.left = Math.min(74, 1 + col * 24 + (row % 2) * 10) + "%"; sp.style.bottom = row * 26 + "%";
sp.style.zIndex = 10 - row;
sp.style.setProperty("--rot", ((i * 37) % 29 - 14) + "deg");
sp.innerHTML = `<img src="${api.pic(id)}" alt="" draggable="false">`;
pile.appendChild(sp);
return sp;
}
if (pile.children.length !== M.cart.length) { pile.innerHTML = ""; M.cart.forEach((id, i) => pileItem(i, id)); }
const cartLow = (on) => cart.classList.toggle("low", on);
const hd = document.getElementById("q2Head");
let list = (hd && own(hd, "list")[0]) || own(sc, "list")[0];
if (!list) {
list = document.createElement("div"); list.className = P + "list in";
if (hd) hd.appendChild(list); else if (say && say.parentNode === sc) sc.insertBefore(list, say); else sc.appendChild(list);
setTimeout(() => list.classList.remove("in"), 600);
}
const listMini = (on) => list.classList.toggle("mini", on);
function drawList() {
list.innerHTML = `<div class="${P}lh">📝 Мамин список</div><div class="${P}rows">${Q.list.map(id =>
`<button type="button" class="${P}row${M.cart.includes(id) ? " done" : ""}" data-id="${id}"><i></i><span dir="rtl">${api.esc(api.he(G[id]))}</span></button>`).join("")}</div>`;
list.querySelectorAll("." + P + "row").forEach(r => r.onclick = () => {
const g = G[r.dataset.id]; api.speak(g);
api.hint(`«${H(api.he(g))}» — ${api.tr(g)} · ${api.g(g.ru)}`);
});
list.classList.toggle("all", Q.list.every(id => M.cart.includes(id)));
}
const need = () => Q.list.filter(id => [...sides.left.items, ...sides.right.items].some(it => it.id === id) && !M.cart.includes(id));
const dirWord = (d) => voice ? ({ left: "«налево»", right: "«направо»", fwd: "«прямо»" })[d] : `«${H(api.he(Q.dirs[d]))}»`;
const fwdHint = () => `✓ Тут всё по списку! Скажи ${dirWord("fwd")}${voice ? " на иврите" : ""} — ${st.last ? "и на кассу 🧾" : "идём дальше ⬆"}`;
function defaultHint() {
if (!need().length && st._found) return fwdHint();
if (st._v === "c") {
if (voice) return st._turned ? "Скажи на иврите: налево, направо — или прямо, если всё нашёл{m:}{f:а} 🎤" : "Куда смотреть? Скажи на иврите: налево или направо 🎤";
return st._turned ? `Налево, направо — или ${dirWord("fwd")}, если всё нашёл{m:}{f:а}` : `Скажи ${dirWord("left")} — налево или ${dirWord("right")} — направо 👀`;
}
return voice ? "Назови товар из списка — он поедет в тележку. Не знаешь слово — нажми на товар 👆" : "Нажми на товар — он поедет в тележку 👆";
}
const turnHint = () => voice ? "Куда повернуть? Послушай хозяина и скажи на иврите 🎤" : `Хозяин говорит: «${H(api.he(st.ask.a))}». Куда повернуть? 🤔`;
function panel(hintText) {
const p = api.panel;
voice = api.micOK();
if (!st._asked) return askPanel();
p.innerHTML = `<div class="q2-task">${api.esc(api.g(st._v === "c" ? (st.task || "Куда смотреть? Налево или направо?") : "Что взять? 🛒"))}</div>
        <div class="q2-hint" id="q2Hint"></div><div class="${P}dirs" id="mkDirs"></div>`;
drawDirs();
if (voice) { p.appendChild(api.micBtn("Скажи", onAlts)); p.appendChild(aisleHintBtn()); api.noSpeakLink(); }
api.hint(api.g(hintText || defaultHint()));
}
function drawDirs() {
const box = api.panel.querySelector("#mkDirs"); if (!box) return;
const v = st._v, opts = v === "c" ? ["left", "fwd", "right"] : v === "left" ? ["fwd", "right"] : ["left", "fwd"];
const AR = { left: "⬅", fwd: "⬆", right: "➡" };
box.classList.toggle("mute", voice);
box.innerHTML = opts.map(d => { const x = Q.dirs[d], h = api.he(x), t = api.tr(x);
return `<button type="button" class="${P}dir" data-d="${d}"><span class="${P}ar">${AR[d]}</span><b class="f" dir="rtl">${api.esc(h)}</b><small class="f">${api.esc(t)}</small><b class="p" dir="rtl">${api.esc(heStart(h, 2))}</b><small class="p">${api.esc(t.slice(0, 3))}…</small></button>`; }).join("");
box.querySelectorAll("button").forEach(b => b.onclick = () => {
const d = b.dataset.d;
if (!voice) { api.speak(Q.dirs[d]); return go(d, false); }
if (box.classList.contains("h2")) { api.speak(Q.dirs[d]); api.hint(api.g("Послушал{m:}{f:а}? Теперь скажи сам{m:}{f:а} 🎤")); }
else api.hint("Скажи это на иврите 🎤 Не помнишь слово — нажми 💡");
});
}
function aisleHintBtn() {
let level = 0;
const hb = document.createElement("button");
hb.className = "q2-hintbtn"; hb.type = "button"; hb.textContent = "💡 Подсказка";
hb.onclick = () => {
const box = api.panel.querySelector("#mkDirs"), view = curView(), side = st._v !== "c";
const mine = view ? [...view.querySelectorAll("." + P + "item")].filter(b => Q.list.includes(b.dataset.id) && !M.cart.includes(b.dataset.id)) : [];
level++;
if (level === 1) {
if (box) box.classList.add("h1");
mine.forEach(b => b.classList.add("glow"));
api.hint(side && mine.length ? "Товары из списка мигают ✨ Назови их на иврите. На стрелках — первые буквы" : "На стрелках — первые буквы слов 👆 Скажи слово целиком 🎤");
hb.textContent = "💡 Ещё подсказка";
} else {
if (box) { box.classList.remove("h1"); box.classList.add("h2"); }
mine.forEach(b => b.classList.add("show"));
api.hint(api.g("Нажми — послушай — и скажи сам{m:}{f:а} 🎤"));
hb.remove();
}
};
return hb;
}
function askPanel() {
const A = st.ask, p = api.panel;
npcShow(true, A.npc);
const it = G[A.item], key = it ? api.heNorm(api.he(it)) : "";
sayPanel(api, M, {
task: A.task || "Спроси хозяина", answers: [A.q], label: "Спроси",
micHint: `Спроси на иврите, где ${it ? api.g(it.ru) : "это"} 🎤 Не знаешь как — возьми подсказку 💡`,
match: (alts) => api.matches(alts, A.q) || alts.some(a => { const w = words(api, a); return w.some(x => api.heSim(x, "איפה") >= 0.75) && w.some(x => key && api.heSim(x, key) >= 0.75); }) ? A.q : null,
onOther: (alts) => { if (!findDir(api, alts)) return false; api.hint("Сначала спроси хозяина 🙋"); return true; },
onDone: () => asked(voice)
});
}
function asked(byVoice) {
if (st._asked) return;
st._asked = true; api.good(5);
api.panel.querySelectorAll("button").forEach(b => b.disabled = true);
setTimeout(() => {
if (!api.alive()) return;
api.say(st.ask.a);
panel(turnHint());
}, byVoice ? 300 : 900 + api.he(st.ask.q).length * 60);
}
function go(d, byVoice) {
if (busy || !st._asked) return;
if (d === "fwd") return forward();
const v = st._v;
if (!st._found && v === "c" && d !== st.ask.dir) {
const reveal = `Хозяин сказал «${H(api.he(Q.dirs[st.ask.dir]))}» — это ${api.g(Q.dirs[st.ask.dir].ru)} 🙂`;
if (!byVoice) { api.mistake(); api.hint(reveal, true); return; }
api.voiceMiss(); M.wrongDir = (M.wrongDir || 0) + 1;
if (M.wrongDir === 1) { api.say(st.ask.a); api.hint("Точно? Послушай хозяина ещё раз 🙂", true); }
else api.hint(reveal, true);
return;
}
const to = v === "c" ? d : v === d ? null : "c";
if (!to) { api.hint(`${d === "left" ? "Левее" : "Правее"} — только стена 🙂 ` + (voice ? "Повернись в другую сторону" : `Скажи «${H(api.he(Q.dirs[d === "left" ? "right" : "left"]))}»`)); return; }
word(api, M, Q.dirs[d]);
busy = true; st._v = to; st._turned = true;
if (to === (st.ask && st.ask.dir)) st._found = true;
npcShow(false); if (say) say.hidden = true;
setView(to, d === "left" ? "l" : "r");
cartLow(to !== "c"); listMini(to !== "c");
cart.classList.remove("roll"); void cart.offsetWidth; cart.classList.add("roll");
setTimeout(() => { busy = false; if (api.alive()) panel(); }, 470);
}
function forward() {
const left = need();
if (left.length || !st._found) {
api.hint(`В списке ещё: ${left.map(id => H(api.he(G[id]))).join(", ")} — поищи здесь 👀`);
return;
}
word(api, M, Q.dirs.fwd);
busy = true;
api.panel.querySelectorAll("button").forEach(b => b.disabled = true);
npcShow(false); if (say) say.hidden = true;
cartLow(false); listMini(false);
const v = curView(); if (v) v.classList.add("go");
cart.classList.remove("roll"); void cart.offsetWidth; cart.classList.add("roll");
api.next(650);
}
function tapItem(id, b) {
if (busy) return;
const g = G[id];
api.speak(g);
if (M.cart.includes(id)) { api.hint(`✓ ${H(api.he(g))} — уже в тележке`); return; }
if (!voice) return take([id]);
own(sc, "view").forEach(v => v.querySelectorAll("." + P + "item.open").forEach(x => x !== b && x.classList.remove("open")));
b.classList.add("open");
api.hint(`«${H(api.he(g))}» — ${api.tr(g)} · ${api.g(g.ru)}. Скажи это 🎤`);
}
function take(ids) {
const msgs = [], max = Q.extraMax || 2;
ids.forEach(id => {
const g = G[id];
if (M.cart.includes(id)) { msgs.push(`✓ ${H(api.he(g))} — уже в тележке`); return; }
const onList = Q.list.includes(id);
if (!onList && M.extras >= max) { msgs.push(`Мама разрешила взять себе только ${max} вещи 🙂 «${H(api.he(g))}» — в другой раз`); return; }
if (!onList) M.extras++;
M.cart.push(id); word(api, M, g);
api.good(onList ? 5 : 3);
fly(id);
msgs.push(onList ? `✓ ${H(api.he(g))} — ${api.g(g.ru)}` : `⭐ ${H(api.he(g))} — это тебе!` + (M.extras < max ? " Можно ещё одну вещь" : ""));
});
drawList();
if (Q.list.every(id => M.cart.includes(id)) && !M.allDone) { M.allDone = true; snd("right"); }
api.hint(!need().length && st._found ? msgs.filter(m => !m.startsWith("✓")).map(m => m.replace(/ Можно ещё одну вещь$/, "")).concat([`Всё по списку ✓ ${st.last ? "На кассу" : "Дальше"} — скажи ${dirWord("fwd")}${voice ? " на иврите" : ""} ⬆`]).join(" · ") : msgs.join(" · "));
}
function fly(id) {
const b = curView() && curView().querySelector(`.${P}item[data-id="${id}"]`);
const el = pileItem(M.cart.length - 1, id);
const land = () => { el.classList.remove("wait"); el.classList.add("pop"); snd("pop"); if (typeof vibrate === "function") vibrate("light"); };
if (!b || !anim(b)) { if (b) b.classList.add("taken"); land(); return; }
el.classList.add("wait");
const a = b.getBoundingClientRect(), t = el.getBoundingClientRect();
b.classList.add("taken");
const f = document.createElement("img");
f.src = api.pic(id); f.className = P + "fly"; f.alt = "";
Object.assign(f.style, { left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.width + "px" });
document.body.appendChild(f);
const dx = t.left + t.width / 2 - (a.left + a.width / 2), dy = t.top + t.height / 2 - (a.top + a.width / 2), s = t.width / a.width;
let landed = false;
const end = () => { if (landed) return; landed = true; f.remove(); land(); };
try {
f.animate([{ transform: "translate(0,0) scale(1)" },
{ transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 70}px) scale(1.15)`, offset: 0.45 },
{ transform: `translate(${dx}px, ${dy}px) scale(${s})` }], { duration: 640, easing: "cubic-bezier(.45,0,.35,1)" }).onfinish = end;
} catch (e) { end(); }
setTimeout(end, 1000);
}
function onAlts(alts) {
if (busy) return;
const v = st._v;
if (v !== "c") {
const got = findGoods(api, alts, sides[v].items.map(it => it.id));
if (got.length) { M.miss = 0; take(got); return; }
}
const d = findDir(api, alts);
if (d) { M.miss = 0; go(d, true); return; }
const other = findGoods(api, alts, Object.keys(G));
if (other.length) {
M.miss = 0;
api.hint(v === "c" ? "Сначала посмотри на полки — налево или направо (на иврите) 👀" : `«${H(api.he(G[other[0]]))}» тут нет — поищи в другом месте 👀`);
return;
}
miss(api, M, alts, v === "c" ? "Скажи ещё раз — или возьми подсказку 💡" : "Назови товар ещё раз. Не знаешь слово — нажми на товар или 💡");
}
if (!st._asked || (!st._found && st._v === "c")) npcShow(true, st.ask && st.ask.npc); else npcShow(false);
setView(st._v, first ? "f" : "");
cartLow(st._v !== "c"); listMini(st._v !== "c");
drawList();
panel(st._asked && !st._found && st._v === "c" ? turnHint() : "");
};
Q2_STEPS.mk_belt = function (api) {
const { st, Q } = api, M = state(Q), sc = api.scene(), p = api.panel;
if (!sc) return;
clearAisle(sc);
const board = api.board(); if (board) board.style.display = "";
npcShow(true, st.npc);
let front = own(sc, "front")[0];
if (!front) {
front = document.createElement("div"); front.className = P + "front";
const n = document.getElementById("q2Npc");
n && n.parentNode === sc ? sc.insertBefore(front, n.nextSibling) : sc.insertBefore(front, sc.firstChild);
}
front.style.backgroundImage = `url('${api.pic(st.bg)}')`;
front.style.clipPath = front.style.webkitClipPath = `inset(${st.front || 58}% 0 0 0)`;
let belt = own(sc, "belt")[0];
if (!belt) { belt = document.createElement("div"); belt.className = P + "belt"; sc.appendChild(belt); }
const items = M.cart.length ? M.cart : Q.list;
const fill = (withAnim) => {
belt.innerHTML = "";
items.forEach((id, i) => {
const img = document.createElement("img");
img.src = api.pic(id); img.alt = ""; img.draggable = false;
const back = i < 5;
img.style.left = (back ? 12 + i * 19 : 21 + (i - 5) * 19) + "%"; img.style.top = (back ? 69 : 77) + "%";
if (withAnim) img.style.animationDelay = (i * 0.28) + "s"; else img.style.animation = "none";
belt.appendChild(img);
});
};
function ask() {
if (!api.alive()) return;
belt.classList.add("run");
api.say(st.ask);
sayPanel(api, M, {
task: st.hint, answers: st.answers || [],
onDone: (a) => {
if (!api.alive() || st._done) return;
st._done = true; api.good(10); lockPanel(api);
api.hint("✓ " + H(api.he(a)));
api.next(1300);
},
onWrong: (a) => { api.mistake(); api.hint(api.g(a.why || "Не совсем — подумай ещё 🙂"), true); }
});
}
if (st._done) return api.next(300);
if (!st._belt) {
st._belt = true;
fill(true);
const sb = document.getElementById("q2Say"); if (sb) sb.hidden = true;
p.innerHTML = `<div class="q2-wait">Выкладываешь покупки на ленту… 🛒</div>`;
items.forEach((_, i) => setTimeout(() => { if (api.alive()) snd("pop"); }, 280 * i + 200));
setTimeout(ask, 280 * items.length + 600);
} else { fill(false); ask(); }
};
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== q2-bus.js ===== */
try {
(function () {
window.Q2_STEPS = window.Q2_STEPS || {};
const NUM = { 0: "אפס", 1: "אחת", 2: "שתיים", 3: "שלוש", 4: "ארבע", 5: "חמש", 6: "שש", 7: "שבע", 8: "שמונה", 9: "תשע", 10: "עשר" };
const digits = (s) => String(s || "").replace(/\d+/g, d => " " + (NUM[d] || "") + " ");
const later = (api, ms, fn) => setTimeout(() => { if (api.alive()) fn(); }, ms);
const sfx = (n) => { if (typeof playSound === "function") playSound(n); };
const buzz = (n) => { if (typeof vibrate === "function") vibrate(n); };
const strip = (api, s) => api.heNorm(s).split(" ").map(w => w.length > 2 ? w.replace(/^[הלבו]/, "") : w).join(" ");
function score(api, alts, x) {
const forms = [api.he(x)].concat((x.also || []).map(api.g)).filter(Boolean);
let best = 0;
alts.forEach(a0 => {
const a = digits(a0), A = api.heNorm(a), As = strip(api, a);
if (!A) return;
forms.forEach(f => {
const F = api.heNorm(f), Fs = strip(api, f);
if (!F) return;
best = Math.max(best, api.heSim(A, F), api.heSim(As, Fs));
if (F.length >= 3 && (" " + A + " ").includes(" " + F + " ")) best = Math.max(best, 0.95);
const aw = As.split(" "), n = Fs.split(" ").length;
for (let i = 0; i + n <= aw.length; i++) best = Math.max(best, api.heSim(aw.slice(i, i + n).join(" "), Fs));
});
});
return best;
}
function bestOf(api, alts, items) {
const all = items.map(it => ({ it, s: score(api, alts, it) })).sort((a, b) => b.s - a.s);
const top = all[0];
if (!top || top.s < 0.62) return null;
if (all[1] && all[1].s >= 0.62 && top.s - all[1].s < 0.1 && (top.it.ok === false) !== (all[1].it.ok === false)) return { tie: true };
return top;
}
function person(api, P) {
const sc = api.scene();
if (!sc) return null;
let el = sc.querySelector(".q2bus-p");
const id = P ? api.g(P.id) : "";
if (!P || !window.HirbisChars || !HirbisChars.has(id) || typeof charImgHTML !== "function") { if (el) el.remove(); return null; }
if (!el || el.dataset.id !== id) {
if (el) el.remove();
el = document.createElement("div");
el.className = "q2bus-p q2-focus"; el.dataset.id = id;
el.innerHTML = charImgHTML(id);
sc.appendChild(el);
}
const pos = [P.x, P.bottom, P.h].join(",");
if (el.dataset.pos !== pos) {
el.dataset.pos = pos;
el.style.left = (P.x ?? 50) + "%"; el.style.bottom = (P.bottom ?? 10) + "%"; el.style.height = (P.h ?? 40) + "%";
el.classList.remove("in"); void el.offsetWidth; el.classList.add("in");
}
return el;
}
function talk(el, text) {
if (!el) return;
el.classList.add("talking");
clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("talking"), 900 + String(text || "").length * 60);
}
function act(el, name) {
const ci = el && el.querySelector(".ci");
if (!ci) return;
ci.classList.remove("ci-happy", "ci-oops", "ci-hop"); void ci.offsetWidth;
ci.classList.add("ci-" + name); if (name === "happy") ci.classList.add("ci-hop");
clearTimeout(ci._a); ci._a = setTimeout(() => ci.classList.remove("ci-happy", "ci-oops", "ci-hop"), 1500);
}
function words(api, st) {
if (st._w) return;
st._w = true;
(st.words || []).forEach(w => api.word(w));
}
function rideOff(api) {
const sc = api.scene();
if (!sc) return;
sc.querySelectorAll(".q2bus-led, .q2bus-map, .q2bus-speed, .q2bus-ding").forEach(x => x.remove());
if (api.root) api.root.querySelectorAll(".q2bus-led").forEach(x => x.remove());
sc.classList.remove("q2bus-moving");
}
Q2_STEPS.bus_talk = function (api) {
const st = api.st, panel = api.panel;
rideOff(api);
const p = person(api, st.person);
if (st.seller) talk(p, api.he(st.seller));
panel.innerHTML = `<div class="q2-task">${api.esc(api.g(st.hint || "Ответь"))}</div><div class="q2-hint" id="q2Hint"></div><div class="q2-chips" id="q2Chips"></div>`;
const chips = panel.querySelector("#q2Chips");
const answers = st.answers || [];
if (st._done) {
api.hint("✓ " + api.he(st._done));
api.next(500);
return;
}
const done = (ans) => {
if (st._done || !api.alive()) return;
if (ans.ok === false) { api.mistake(); act(p, "oops"); sfx("wrong"); api.hint(api.g(ans.why || "Не совсем — подумай ещё 🙂"), true); return; }
st._done = ans;
api.good(10); setTimeout(() => act(p, "happy"), 250);
if (ans.put) api.put(ans.put, false, st.upright);
words(api, st);
panel.querySelectorAll("button").forEach(b => b.disabled = true);
api.hint("✓ " + api.he(ans));
api.next(1300);
};
const mic = api.micOK();
const shown = answers.filter(a => !mic || a.ok !== false);
shown.forEach(ans => chips.appendChild(chip(api, ans, () => { api.speak(ans); if (!mic) done(ans); })));
if (mic) {
chips.hidden = true;
panel.appendChild(api.micBtn(st.micLabel || "Нажми и скажи", alts => {
const top = bestOf(api, alts, answers);
if (top && top.tie) api.hint("Скажи фразу целиком 🙂", true);
else if (top && (top.it.ok !== false || top.s >= 0.8)) done(top.it);
else { api.voiceMiss(); api.hint(`Я услышал «${alts[0] || "…"}». Скажи ещё раз — или возьми подсказку 💡`, true); }
}));
panel.appendChild(hintBtn(api, chips, shown[0]));
api.noSpeakLink();
}
};
function chip(api, it, onclick) {
const c = document.createElement("button");
c.className = "q2-chip"; c.type = "button";
c.innerHTML = `<b dir="rtl">${api.esc(api.he(it))}</b><span>${api.esc(api.tr(it))} · ${api.esc(api.g(it.ru))}</span>`;
c.onclick = onclick;
return c;
}
function hintBtn(api, chips, ok, again) {
const hb = document.createElement("button");
hb.className = "q2-hintbtn"; hb.type = "button"; hb.textContent = "💡 Подсказка";
let level = 0;
hb.onclick = () => {
if (!ok || !api.alive()) return;
level++;
const words = api.he(ok).split(/\s+/), trw = api.tr(ok).split(/\s+/);
if (level === 1) {
if (words.length > 1) {
const n = Math.max(1, Math.ceil(words.length / 3));
api.hint(`Начни так: ⁨${words.slice(0, n).join(" ")} …⁩ (${trw.slice(0, n).join(" ")} …)`);
api.speak(words.slice(0, n).join(" "));
} else {
const t = api.tr(ok);
api.hint(`Начинается так: ${t.slice(0, Math.max(2, Math.ceil(t.length / 2)))}…`);
if (again) again(); else api.speak(ok);
}
hb.textContent = "💡 Ещё подсказка";
} else { chips.hidden = false; hb.remove(); api.hint("Послушай (нажми на фразу) — и скажи сам" + api.g("{m:}{f:а}") + " 🎤"); }
};
return hb;
}
function setBg(api, st, name) {
const sc = api.scene(), u = api.pic(name);
st.bg = name;
if (!sc || sc.dataset.bg === u) return;
sc.dataset.bg = u; sc.style.backgroundImage = `url('${u}')`;
if (api.root) api.root.dataset.bg = u;
sc.classList.remove("swap"); void sc.offsetWidth; sc.classList.add("swap");
}
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
Q2_STEPS.bus_ride = function (api) {
const st = api.st, Q = api.Q, R = Q.route || [], panel = api.panel, sc = api.scene();
if (!sc || R.length < 2) { api.next(0); return; }
const S = Q._bus || (Q._bus = { named: {}, passed: { 0: true }, opts: {} });
if (S.step !== st) { S.step = st; S.i = st.from || 1; S.phase = "name"; S.fresh = true; }
if (S.phase === "done" || S.phase === "stop") { rideOff(api); panel.innerHTML = `<div class="q2-hint" id="q2Hint">✓</div>`; api.next(400); return; }
const to = Math.min(st.to || R.length - 1, R.length - 1);
const target = R.find(r => r.target) || R[R.length - 1];
const stop = R[S.i];
person(api, null);
words(api, st);
setBg(api, st, stop.bg || st.bg);
api.root.classList.add("q2-filling");
const redo = () => { if (api.alive()) Q2_STEPS.bus_ride(api); };
if (!sc.querySelector(".q2bus-speed")) { const s = document.createElement("div"); s.className = "q2bus-speed"; sc.appendChild(s); }
const hd = document.getElementById("q2Head") || sc;
let led = hd.querySelector(".q2bus-led"), map = sc.querySelector(".q2bus-map");
if (!led) { led = document.createElement("button"); led.type = "button"; led.className = "q2bus-led"; led.setAttribute("aria-label", "Послушать табло"); hd.appendChild(led); }
if (!map) { map = document.createElement("div"); map.className = "q2bus-map q2-focus"; sc.appendChild(map); }
const N = R.length + 1;
const pos = (k) => 90 - k * (80 / (N - 1));
const mid = pos(S.i - 1) + (pos(S.i) - pos(S.i - 1)) * 0.55;
map.innerHTML = `<div class="q2bus-line"></div>` + Array.from({ length: N }, (_, k) => {
const lb = k === 0 ? "🏠" : k >= R.length ? "" : S.named[k] ? api.he(R[k]) : "?";
const cls = k >= R.length ? " end" : S.passed[k] ? " on" : k === S.i ? " next" : "";
return `<i class="q2bus-st${cls}" style="left:${pos(k)}%"></i><span class="q2bus-lb${S.named[k] ? " named" : ""}" dir="rtl" style="left:${pos(k)}%">${api.esc(lb)}</span>`;
}).join("") + `<img class="q2bus-bus" src="${api.pic("bus_icon")}" alt="" style="left:${S.phase === "name" && !S.named[S.i] ? pos(S.i - 1) : mid}%">`;
const bus = map.querySelector(".q2bus-bus");
if (S.phase === "name") later(api, 60, () => { bus.style.left = mid + "%"; });
const deaf = () => typeof settings === "object" && settings && +settings.voice === 0;
const ledShow = (mode) => {
const open = S.named[S.i] || deaf();
const name = mode === "stop" ? "עוֹצֵר" : open ? api.he(stop) : "• • •";
led.className = "q2bus-led" + (mode === "stop" ? " stop" : "");
led.innerHTML = `<small dir="rtl">${mode === "stop" ? "🔔" : "הַתַּחֲנָה הַבָּאָה"}</small><b dir="rtl" class="${open || mode === "stop" ? "" : "hid"}">${name}</b><span class="q2bus-spk">${window.SPK || "🔊"}</span>`;
};
const announce = () => { if (!document.querySelector(".q2-mic.on")) api.speak(stop.ann || stop); };
led.onclick = () => { if (S.phase !== "stop") { api.hush(); api.speak(stop.ann || stop); } };
const arrive = (then) => {
S.passed[S.i] = true;
bus.style.left = pos(S.i) + "%";
const c = map.querySelectorAll(".q2bus-st")[S.i];
if (c) { c.classList.remove("next"); c.classList.add("on"); }
later(api, 1300, () => { sc.classList.remove("q2bus-moving"); sfx("pop"); then(); });
};
function phaseName() {
sc.classList.add("q2bus-moving");
ledShow();
if (!S.opts[S.i]) {
const pool = R.slice(1).concat(Q.places || []).filter(r => r.he && api.heNorm(api.he(r)) !== api.heNorm(api.he(stop)));
S.opts[S.i] = shuffle([stop].concat(shuffle(pool.slice()).slice(0, 2)));
}
const opts = S.opts[S.i];
panel.innerHTML = `<div class="q2-task">${api.esc(api.g(st.task || (api.micOK() ? "Слушай табло 🔊 и скажи вслух: какая следующая остановка?" : "Слушай табло 🔊 Какая следующая остановка?")))}</div>
        <div class="q2-hint" id="q2Hint">${S.fresh ? api.esc(api.g(st.start || "Поехали! 🚌")) : ""}</div><div class="q2-chips" id="q2Chips"></div>`;
const chips = panel.querySelector("#q2Chips");
let over = false;
const said = (it) => {
if (over || !api.alive()) return;
if (it !== stop) {
if (deaf()) api.voiceMiss(); else api.mistake();
sfx("wrong");
api.hint(api.g(st.wrongName || "Нет, табло сказало другое. Послушай ещё раз 🔊"), true);
later(api, 900, announce);
return;
}
over = true;
S.named[S.i] = true; S.phase = "decide";
api.good(5); sfx("right"); buzz("light");
api.word({ he: stop.he, tr: stop.tr, ru: stop.ru });
ledShow();
const lb = map.querySelectorAll(".q2bus-lb")[S.i];
if (lb) { lb.textContent = api.he(stop); lb.classList.add("named", "new"); }
panel.querySelectorAll("button").forEach(b => b.disabled = true);
api.hint("✓ " + api.he(stop) + " — " + api.g(stop.ru));
later(api, 1200, phaseDecide);
};
const mic = api.micOK();
if (!mic) opts.forEach(it => chips.appendChild(chip(api, it, () => { api.speak(it); said(it); })));
else {
chips.appendChild(chip(api, stop, () => api.speak(stop)));
chips.hidden = true;
const all = R.slice(1).concat(Q.places || []);
panel.appendChild(api.micBtn(st.micLabel || "Скажи остановку", alts => {
const top = bestOf(api, alts, all);
if (top && top.it === stop) said(stop);
else if (top && top.s >= 0.8) said(top.it);
else { api.voiceMiss(); api.hint(`Я услышал «${alts[0] || "…"}». Нажми 🔊 на табло, послушай — и скажи ещё раз`, true); }
}));
panel.appendChild(hintBtn(api, chips, stop, () => { api.hush(); api.speak(stop.ann || stop); }));
api.noSpeakLink();
}
later(api, S.fresh ? 1500 : 900, announce);
S.fresh = false;
}
function phaseDecide() {
if (!api.alive()) return;
sc.classList.add("q2bus-moving");
ledShow();
panel.innerHTML = `<div class="q2-task">Тебе выходить на <bdi dir="rtl">${api.esc(api.he(stop))}</bdi>?</div>
        <div class="q2bus-need">Тебе нужно: <bdi dir="rtl">${api.esc(api.he(target))}</bdi> — ${api.esc(api.g(target.ru))}</div>
        <div class="q2-hint" id="q2Hint"></div>
        <div class="q2bus-go"><button class="q2bus-bell" type="button"><img src="${api.pic("bell")}" alt=""><span>Нажать 🔔 «Стоп»</span></button>
        <button class="q2bus-on" type="button"><span class="q2bus-arrow">➜</span><span>Еду дальше</span></button></div>`;
const bell = panel.querySelector(".q2bus-bell"), on = panel.querySelector(".q2bus-on");
let over = false;
bell.onclick = () => {
if (over || !api.alive()) return;
if (!stop.target) {
api.mistake(); sfx("wrong");
bell.classList.remove("shake"); void bell.offsetWidth; bell.classList.add("shake");
api.hint(api.g(Q.notYet || "Это ещё не твоя остановка!"), true);
return;
}
over = true; S.phase = "stop";
panel.querySelectorAll("button").forEach(b => b.disabled = true);
ledShow("stop"); sfx("pop"); buzz("success");
const d = document.createElement("img"); d.className = "q2bus-ding"; d.src = api.pic("bell"); d.alt = ""; sc.appendChild(d);
api.good(10);
api.hint("🔔 Табло: «оцер» — автобус остановится");
arrive(() => { api.hint(api.g(st.doneHint || "✓ Приехали!")); sfx("right"); api.next(1400); });
};
on.onclick = () => {
if (over || !api.alive()) return;
if (stop.target) {
api.mistake(); sfx("wrong");
api.hint(api.g(Q.missStop || "Стой! Это же твоя остановка — жми 🔔"), true);
return;
}
over = true;
panel.querySelectorAll("button").forEach(b => b.disabled = true);
api.hint("➜ Едем дальше");
arrive(() => {
if (S.i >= to) { S.phase = "done"; api.next(400); return; }
S.i++; S.phase = "name";
redo();
});
};
}
if (S.phase === "decide") phaseDecide(); else phaseName();
};
window.q2BusTest = { score, bestOf, strip };
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== q2-shuk.js ===== */
try {
(function () {
const S = window.Q2_STEPS = window.Q2_STEPS || {};
const FRIEND = "{m:david}{f:tzila}";
const ARROW = { left: "⬅", straight: "⬆", right: "➡" };
const play = (n) => { if (typeof playSound === "function") playSound(n); };
const buzz = (n) => { if (typeof vibrate === "function") vibrate(n); };
function state(api) {
const Q = api.Q;
if (!Q._shuk) Q._shuk = { money: Q.shuk.wallet, bag: [], got: [], words: {}, turn: "" };
return Q._shuk;
}
function addWord(api, w) {
const s = state(api), key = w && api.he(w);
if (!key || s.words[key]) return;
s.words[key] = 1; api.word(w);
}
function layers(api) {
const sc = api.scene();
api.root.classList.add("q2shuk-on", "q2-filling");
if (!sc.querySelector(".q2shuk-world")) {
const world = document.createElement("div"); world.className = "q2shuk-world"; sc.prepend(world);
const cart = document.createElement("div"); cart.className = "q2shuk-cart";
cart.innerHTML = `<div class="q2shuk-bag"></div><img class="q2shuk-hands" src="${api.pic("hands")}" alt="" draggable="false">`;
sc.appendChild(cart);
const pal = document.createElement("div"); pal.className = "q2shuk-pal"; pal.hidden = true;
pal.innerHTML = `<div class="q2shuk-face">${typeof charImgHTML === "function" ? charImgHTML(api.g(FRIEND)) : ""}</div><div class="q2shuk-pal-t"></div>`;
sc.appendChild(pal);
drawBag(api);
}
return { sc, world: sc.querySelector(".q2shuk-world"), cart: sc.querySelector(".q2shuk-cart") };
}
function drawBag(api) {
const bag = api.scene() && api.scene().querySelector(".q2shuk-bag");
if (!bag) return;
bag.innerHTML = state(api).bag.map((id, n) =>
`<img src="${api.pic(id)}" alt="" style="left:${[50, 35, 65, 42, 58][n % 5]}%;--r:${[-6, 9, -11, 5, -3][n % 5]}deg">`).join("");
}
function pal(api, text, ms) {
const p = api.scene() && api.scene().querySelector(".q2shuk-pal");
if (!p) return;
p.querySelector(".q2shuk-pal-t").textContent = api.g(text);
p.hidden = false; p.classList.remove("in"); void p.offsetWidth; p.classList.add("in");
clearTimeout(p._t); p._t = setTimeout(() => { p.hidden = true; }, ms || 5000);
}
function palHide(api) { const p = api.scene() && api.scene().querySelector(".q2shuk-pal"); if (p) { clearTimeout(p._t); p.hidden = true; } }
function vendor(api, v) {
const box = api.scene() && api.scene().querySelector("#q2Npc");
if (!box) return;
if (!v) { box.classList.add("q2shuk-off"); return; }
if (box.dataset.char !== v.id && typeof charImgHTML === "function" && window.HirbisChars && HirbisChars.has(v.id)) { box.innerHTML = charImgHTML(v.id); box.dataset.char = v.id; }
const left = v.side === "left", x = (v.x == null ? -18 : v.x) + "%";
box.style.left = left ? x : "auto"; box.style.right = left ? "auto" : x;
box.style.bottom = (v.bottom == null ? 0 : v.bottom) + "%"; box.style.height = (v.h == null ? 66 : v.h) + "%";
if (box.classList.contains("q2shuk-off") || !box.classList.contains("q2shuk-in")) {
box.classList.remove("q2shuk-off", "q2shuk-in"); void box.offsetWidth; box.classList.add("q2shuk-in");
}
}
function hudHTML(api) {
const s = state(api), K = api.Q.shuk;
return `<div class="q2shuk-hud"><div class="q2shuk-list">${K.list.map(it =>
`<button type="button" class="q2shuk-li${s.got.includes(it.id) ? " got" : ""}" data-id="${it.id}"><img src="${api.pic(it.pic)}" alt=""><b dir="rtl">${api.esc(api.he(it))}</b></button>`).join("")}</div>
      <div class="q2shuk-wal"><img src="${api.pic("wallet")}" alt=""><b>${s.money}</b>&nbsp;₪</div></div>`;
}
function bindHud(api, onPick) {
api.panel.querySelectorAll(".q2shuk-li").forEach(b => b.onclick = () => {
const it = api.Q.shuk.list.find(x => x.id === b.dataset.id);
api.speak(it);
if (onPick && onPick(it)) return;
api.hint(`«${api.he(it)}» — ${api.tr(it)} (${api.g(it.ru)})`);
});
}
const taskHTML = (api, t) => `<div class="q2-task">${t}</div><div class="q2-hint" id="q2Hint"></div>`;
const heB = (api, x) => `<bdi dir="rtl">${api.esc(api.he(x))}</bdi>`;
const phraseBtn = (api, cls, data, x, extra) =>
`<button class="q2shuk-p ${cls}" type="button" ${data}>${extra || ""}<b dir="rtl">${api.esc(api.he(x))}</b><span>${api.esc(api.tr(x))} · ${api.esc(api.g(x.ru))}</span></button>`;
function hintBtn(api, s, o, box) {
const showAll = () => {
const arr = o.all();
box.innerHTML = arr.map(x => phraseBtn(api, "", "", x)).join("");
box.hidden = false;
box.querySelectorAll("button").forEach((b, i) => b.onclick = () => api.speak(arr[i]));
};
if ((s.hintLv || 0) >= 2) { showAll(); return null; }
const hb = document.createElement("button");
hb.className = "q2-hintbtn"; hb.type = "button"; hb.textContent = s.hintLv ? "💡 Ещё подсказка" : "💡 Подсказка";
hb.onclick = () => {
if (!s.hintLv) {
const lv1 = o.lv1 && o.lv1();
if (lv1) { s.hintLv = 1; api.hint(lv1.text); if (lv1.say) api.speak(lv1.say); hb.textContent = "💡 Ещё подсказка"; return; }
const x = o.first(), w = api.he(x).split(/\s+/), t = api.tr(x).split(/\s+/);
if (w.length > 1) {
const n = Math.max(1, Math.ceil(w.length / 3));
s.hintLv = 1; api.hint(`Начни так: ⁨${w.slice(0, n).join(" ")} …⁩ (${t.slice(0, n).join(" ")} …)`);
api.speak(w.slice(0, n).join(" ")); hb.textContent = "💡 Ещё подсказка";
return;
}
}
s.hintLv = 2; showAll(); hb.remove();
api.hint(api.g("Послушай (нажми на фразу) — и скажи сам{m:}{f:а} 🎤"));
};
return hb;
}
const hintsBox = `<div class="q2shuk-ph q2shuk-hints" hidden></div>`;
const words = (api, a) => api.heNorm(a).split(" ").filter(Boolean);
function dirOf(api, alts) {
for (const a of alts) {
const f = new Set();
words(api, a).forEach(w0 => {
const w = w0.length > 3 ? w0.replace(/^[ול]/, "") : w0;
if (/^שמאל/.test(w) || /^סמול/.test(w)) f.add("left");
else if (/^ימינ/.test(w)) f.add("right");
else if (w === "ישר" || w === "ישרה" || w === "קדימה") f.add("straight");
});
if (f.size > 1) return "many";
if (f.size) return [...f][0];
}
return "";
}
function colorOf(api, alts) {
const C = api.Q.shuk.colors;
for (const a of alts) for (const w of words(api, a)) for (const c in C) {
const f = api.heNorm(api.he(C[c]));
if (w === f || api.heSim(w, f) >= 0.75) return c;
}
return "";
}
function classify(api, alts) {
for (const a of alts) {
const n = " " + api.heNorm(a) + " ";
if (/ לא תודה /.test(n)) return { k: "walk" };
if (/הנחה|יקר|פחות|לא זול|מבצע/.test(n)) return { k: "haggle", n: /הנחה|מבצע/.test(n) ? 1 : 0 };
if (/לוקח|קונה|בסדר|סבבה|אוקי|מסכימ|עסקה/.test(n)) return { k: "accept" };
if (/זול/.test(n)) return { k: "trap" };
if (/^ לא /.test(n)) return { k: "walk" };
}
return null;
}
function amountOf(api, alts) {
const A = api.Q.shuk.amounts;
for (const a of alts) {
const d = String(a).match(/\d+/);
if (d) return +d[0];
for (const w of words(api, a)) for (const n in A) {
const forms = [words(api, api.he(A[n]))[0]].concat((A[n].also || []).map(x => api.heNorm(x)));
if (forms.includes(w)) return +n;
}
}
return 0;
}
window.q2shukTest = (Q) => {
const api = { Q, heNorm, heSim, he: (x) => g(x.he) };
return { dir: (a) => dirOf(api, a), color: (a) => colorOf(api, a), classify: (a) => classify(api, a), amount: (a) => amountOf(api, a) };
};
S.shuk_walk = function (api) {
const st = api.st, K = api.Q.shuk, L = layers(api), fresh = !st._s;
const s = st._s || (st._s = { walked: false, asked: false, done: false });
if (s.done) { api.next(200); return; }
s.busy = false;
vendor(api, null); palHide(api);
const W = L.world;
if (W._st !== st) {
W._st = st;
W.className = "q2shuk-world walk" + (state(api).turn ? " in-back" : "");
W.onpointerdown = null;
W.innerHTML = `<div class="q2shuk-mir${st.mirror ? " on" : ""}"><div class="q2shuk-bg" style="background-image:url('${api.pic(st.bg)}');transform-origin:${st.vx || 50}% ${st.vy || 55}%"></div></div>
        <div class="q2shuk-sign q2-focus ${st.target}" hidden><img src="${api.pic(st.sign)}" alt=""><b>${ARROW[st.target]}</b></div>`;
L.cart.className = "q2shuk-cart";
}
W.classList.remove("walking", "peek-left", "peek-right", "peek-straight");
L.cart.classList.remove("bob");
const sign = W.querySelector(".q2shuk-sign");
if (s.walked) { W.classList.add("walked"); sign.hidden = false; }
const P = api.panel;
const draw = () => {
const mic = api.micOK();
P.innerHTML = hudHTML(api) + taskHTML(api, s.walked ? "Куда повернуть? Скажи на иврите" : (mic ? "Иди вперёд — скажи на иврите «прямо»" : `Иди вперёд — нажми ${heB(api, K.dirs.straight)}`)) +
`<div class="q2shuk-dirs">${["left", "straight", "right"].map(d => mic
? `<button class="q2shuk-p q2shuk-dir q2shuk-arr" type="button" data-d="${d}" aria-label="${api.esc(api.g(K.dirs[d].ru))}"><i>${ARROW[d]}</i></button>`
: phraseBtn(api, "q2shuk-dir", `data-d="${d}"`, K.dirs[d], `<i>${ARROW[d]}</i>`)).join("")}</div>` + (mic ? hintsBox : "");
bindHud(api);
P.querySelectorAll(".q2shuk-dir").forEach(b => b.onclick = () => {
const d = b.dataset.d;
if (!mic) { api.speak(K.dirs[d]); go(d); } else api.hint("Скажи это на иврите 🎤 Не помнишь слово — 💡", true);
});
if (mic) {
P.appendChild(api.micBtn("Скажи, куда идти", alts => {
const d = dirOf(api, alts);
if (d === "many") api.hint("Скажи одно направление 🙂", true);
else if (d) go(d);
else { api.voiceMiss(); api.hint(`Я услышал «${alts[0] || "…"}». Скажи ещё раз — или возьми подсказку 💡`, true); }
}));
const hb = hintBtn(api, s, { first: () => K.dirs.straight, all: () => s.walked ? ["left", "straight", "right"].map(d => K.dirs[d]) : [K.dirs.straight] }, P.querySelector(".q2shuk-hints"));
if (hb) P.appendChild(hb);
api.noSpeakLink();
}
api.hint(s.walked ? "Посмотри на знак 👀" : (mic ? "Нажми 🎤 и скажи" : "Нажми на стрелку"));
};
const go = (d) => {
if (s.done || s.busy) return;
if (!s.walked) {
if (d !== "straight") { api.hint(api.micOK() ? "Сначала — вперёд ⬆ Скажи «прямо» на иврите" : `Сначала вперёд — нажми «${api.he(K.dirs.straight)}» ⬆`, true); return; }
s.walked = true; s.busy = true; s.hintLv = 0; api.good(5);
W.classList.add("walking", "walked"); L.cart.classList.add("bob"); play("pop");
api.hint("✓ " + api.he(K.dirs.straight) + " — идём…");
setTimeout(() => {
if (!api.alive()) return;
s.busy = false; W.classList.remove("walking"); L.cart.classList.remove("bob");
sign.hidden = false; play("pop");
s.asked = true; api.say(st.ask);
draw();
}, 1900);
return;
}
if (d === st.target) {
s.done = true; state(api).turn = d;
api.good(5); play("right");
W.classList.add("turn-" + d); L.cart.classList.add("turn-" + d);
P.querySelectorAll("button").forEach(b => b.disabled = true);
api.hint("✓ " + api.he(K.dirs[d]));
api.next(750);
return;
}
api.mistake(); play("wrong");
W.classList.remove("peek-left", "peek-right", "peek-straight"); void W.offsetWidth; W.classList.add("peek-" + d);
api.hint(`Не туда 🙂 «${api.he(K.dirs[d])}» — это ${api.g(K.dirs[d].ru)}. Посмотри на знак`, true);
pal(api, "Смотри на знак 👀");
};
draw();
if (s.walked && !s.asked) { s.asked = true; api.say(st.ask); }
else if (fresh) api.say(st.intro);
};
function pileHTML(api, p) {
const K = api.Q.shuk, g = K.goods[p.g], col = p.c && K.colors[p.c], f = col ? col.f : "";
const img = `<span><img src="${api.pic(g.pic)}" alt=""${f ? ` style="filter:${f}"` : ""}>${col && col.stem ? `<img class="q2shuk-stem" src="${api.pic(g.pic)}" alt="">` : ""}</span>`;
return `<div class="q2shuk-pile" data-g="${p.g}"${p.c ? ` data-c="${p.c}"` : ""}${p.main ? ' data-main="1"' : ""} data-x="${p.x}" data-y="${p.y}" data-w="${p.w}"
      style="left:${p.x}%;bottom:${100 - p.y}%;width:${p.w}%">${img}${img}${img}</div>`;
}
S.shuk_stall = function (api) {
const st = api.st, Q = api.Q, K = Q.shuk, L = layers(api), fresh = !st._s;
const lad = st.ladder, last = lad.length - 1, at = st.at == null ? 1 : st.at;
const s = st._s || (st._s = { phase: "name", i: at, walked: false, tip: false, pan: null });
if (s.phase === "done") { api.next(300); return; }
s.busy = false;
Q.seller = st.who;
vendor(api, st.vendor);
palHide(api);
const goods = st.goods.map(id => Object.assign({ id }, K.goods[id]));
const want = goods.find(x => x.id === st.want);
const item = K.list.find(x => x.id === st.item);
const mainDef = st.piles.find(p => p.main) || st.piles.find(p => p.g === st.want);
const wantAt = st.vendor && st.vendor.side === "left" ? 58 : 42;
const W = L.world;
const panEl = () => W.querySelector(".q2shuk-pan");
const setPan = (left, smooth) => {
s.pan = Math.max(-125, Math.min(0, left));
const p = panEl(); if (!p) return;
p.classList.toggle("smooth", !!smooth);
p.style.transform = `translateX(${s.pan / 2.25}%)`;
};
const pan = (c, smooth, scr) => setPan((scr == null ? 50 : scr) - 2.25 * c, smooth);
if (W._st !== st) {
W._st = st;
W.className = "q2shuk-world stall in-" + (state(api).turn || "left");
W.innerHTML = `<div class="q2shuk-pan"><img class="q2shuk-view" src="${api.pic(st.view)}" alt="" draggable="false">${st.piles.map(p => pileHTML(api, p)).join("")}<div class="q2shuk-tag" hidden></div></div>`;
L.cart.className = "q2shuk-cart low";
const c = st.center == null ? 50 : st.center;
pan(c + (state(api).turn === "right" ? 9 : -9), false);
setTimeout(() => { if (api.alive()) pan(c, true); }, 60);
} else if (s.pan != null) setPan(s.pan, false);
W.classList.remove("away");
L.cart.classList.remove("away");
const mainEl = () => W.querySelector(".q2shuk-pile[data-main]");
const tag = (price, old) => {
const t = W.querySelector(".q2shuk-tag"); if (!t || !mainDef) return;
t.style.left = mainDef.x + "%"; t.style.top = (mainDef.y + .5) + "%";
t.hidden = false;
t.innerHTML = (old && old !== price ? `<s>${old}</s>` : "") + `<b>${price}&nbsp;₪</b>`;
t.classList.remove("pop", "up", "down"); void t.offsetWidth;
t.classList.add("pop"); if (old && old !== price) t.classList.add(price < old ? "down" : "up");
};
const label = (el, x) => {
const pn = panEl(); if (!pn) return;
pn.querySelectorAll(".q2shuk-lbl").forEach(l => l.remove());
const l = document.createElement("div"); l.className = "q2shuk-lbl";
l.innerHTML = `<span dir="rtl">${api.esc(api.he(x))}</span><small>${api.esc(api.g(x.ru))}</small>`;
l.style.left = el.dataset.x + "%"; l.style.top = (+el.dataset.y - 1.2 * +el.dataset.w) + "%";
pn.appendChild(l); setTimeout(() => l.remove(), 1900);
};
const showWant = () => {
const m = mainEl(); if (m) m.classList.add("want");
if (mainDef) pan(mainDef.x, true, wantAt);
tag(lad[s.i]);
};
if (s.phase === "haggle") showWant();
const P = api.panel;
const draw = (h, bad) => {
const mic = api.micOK(), floor = s.i >= last;
let html = hudHTML(api), def = "";
const ph = K.phrases;
if (s.phase === "name") {
html += taskHTML(api, "Скажи продавцу, что ищешь — смотри список 📝") + (mic ? hintsBox : "");
def = mic ? "Нажми 🎤 и скажи. Прилавок листается пальцем ⇆" : "Нажми на нужное в списке 📝 или на прилавке 👆";
} else if (s.phase === "color") {
html += taskHTML(api, mic ? "Какой цвет нужен? Скажи на иврите 📝" : "Какой цвет? Смотри список 📝") + (mic ? hintsBox :
`<div class="q2shuk-cols">${Object.keys(K.colors).map(c => phraseBtn(api, "q2shuk-col", `data-c="${c}" style="--c:${K.colors[c].css}"`, K.colors[c], "<i></i>")).join("")}</div>`);
def = mic ? "Нажми 🎤 и скажи цвет" : "Выбери цвет";
} else {
html += taskHTML(api, floor ? (mic ? "Это последняя цена — скажи, что берёшь!" : `Это последняя цена — бери! Нажми ${heB(api, ph.accept)}`)
: (st.firm && !s.walked && s.tip) ? "Не уступает… Попробуй трюк шука 😉" : (mic ? "Торгуйся голосом — и цена упадёт!" : "Торгуйся — и цена упадёт 👇")) +
(mic ? hintsBox : `<div class="q2shuk-ph">${[["haggle", 0, ph.haggle[0]], ["haggle", 1, ph.haggle[1]], ["walk", 0, ph.walk], ["trap", 0, ph.trap], ["accept", 0, ph.accept]]
.map(([k, n, x]) => phraseBtn(api, k === "accept" ? "acc" : "", `data-k="${k}" data-n="${n}"`, x)).join("")}</div>`);
def = mic ? "Нажми 🎤 и скажи" : "Выбери, что сказать";
}
P.innerHTML = html;
bindHud(api, (it) => {
if (mic || s.phase !== "name" || s.busy) return false;
if (it.id === st.item) named("");
else { api.hint(`Это не здесь 🙂 Тут нужно: ${api.he(item)}`, true); }
return true;
});
P.querySelectorAll(".q2shuk-col").forEach(b => b.onclick = () => {
const x = K.colors[b.dataset.c]; api.speak(x);
if (!mic) pickColor(b.dataset.c); else api.hint(`«${api.he(x)}» — ${api.g(x.ru)}. Скажи 🎤`);
});
P.querySelectorAll(".q2shuk-ph .q2shuk-p").forEach(b => b.onclick = () => {
const k = b.dataset.k, n = +b.dataset.n, x = k === "haggle" ? K.phrases.haggle[n] : K.phrases[k];
api.speak(x);
if (!mic) act(k, n); else api.hint(`«${api.he(x)}» — ${api.g(x.ru)}. Скажи 🎤`);
});
if (mic) {
const micLabel = s.phase === "name" ? "Скажи, что ищешь" : s.phase === "color" ? "Скажи цвет" : "Торгуйся голосом";
P.appendChild(api.micBtn(micLabel, alts => {
if (s.busy) return;
if (s.phase === "name") {
const hits = api.namedItems(alts, goods), col = colorOf(api, alts);
if (hits.some(h => h.id === st.want)) named(col);
else if (hits.length) { api.voiceMiss(); api.hint(`«${api.he(hits[0])}» — нет в списке 📝`, true); pal(api, `Нам нужно: ${api.he(item)}`); }
else { api.voiceMiss(); api.hint(`Я услышал «${alts[0] || "…"}». Скажи ещё раз — или возьми подсказку 💡`, true); }
} else if (s.phase === "color") {
const c = colorOf(api, alts);
if (c) pickColor(c); else { api.voiceMiss(); api.hint(`Я услышал «${alts[0] || "…"}». Скажи ещё раз — или возьми подсказку 💡`, true); }
} else if (s.phase === "haggle") {
const r = classify(api, alts);
if (r) act(r.k, r.n); else { api.voiceMiss(); api.hint(`Я услышал «${alts[0] || "…"}». Скажи ещё раз — или возьми подсказку 💡`, true); }
}
}));
const hs = (s.h || (s.h = {}))[s.phase] || (s.h[s.phase] = {});
const o = s.phase === "name" ? { first: () => ph.look, all: () => [ph.look, item],
lv1: () => ({ text: `Начни так: ⁨${api.he(ph.look)} …⁩ (${api.tr(ph.look)} …) — и что в списке`, say: ph.look }) }
: s.phase === "color" ? { first: () => K.colors[st.color], all: () => Object.keys(K.colors).map(c => K.colors[c]) }
: { first: () => floor ? ph.accept : (st.firm && !s.walked && s.tip) ? ph.walk : ph.haggle[0],
all: () => floor ? [ph.accept] : [ph.haggle[0], ph.haggle[1], ph.walk, ph.accept] };
const hb = hintBtn(api, hs, o, P.querySelector(".q2shuk-hints"));
if (hb) P.appendChild(hb);
api.noSpeakLink();
}
api.hint(h || def, bad);
};
const tapPile = (el) => {
const g = goods.find(x => x.id === el.dataset.g); if (!g || s.phase === "done") return;
const c = el.dataset.c;
if (s.phase === "color" && c && g.id === st.want) {
const col = K.colors[c]; api.speak(col); label(el, col);
if (!api.micOK()) pickColor(c); else api.hint(`«${api.he(col)}» — ${api.g(col.ru)}. Скажи 🎤`);
return;
}
api.speak(g); label(el, g);
if (s.phase !== "name") return;
if (api.micOK()) { api.hint(`«${api.he(g)}» — ${api.tr(g)} (${api.g(g.ru)}). Скажи продавцу 🎤`); return; }
if (g.id === st.want) named("");
else { api.hint(`«${api.he(g)}» — нет в списке 📝`, true); pal(api, `Нам нужно: ${api.he(item)}`); }
};
W.onpointerdown = (e) => {
if (e.button > 0) return;
const x0 = e.clientX, left0 = s.pan || 0, w = api.scene().clientWidth || 300;
let moved = false;
const mv = (ev) => { const dx = ev.clientX - x0; if (Math.abs(dx) > 8) moved = true; if (moved) setPan(left0 + dx / w * 100, false); };
const up = (ev) => {
W.removeEventListener("pointermove", mv); W.removeEventListener("pointerup", up); W.removeEventListener("pointercancel", up);
if (moved || ev.type === "pointercancel") return;
const t = document.elementFromPoint(ev.clientX, ev.clientY), pile = t && t.closest ? t.closest(".q2shuk-pile") : null;
if (pile && W.contains(pile)) tapPile(pile);
};
W.addEventListener("pointermove", mv); W.addEventListener("pointerup", up); W.addEventListener("pointercancel", up);
try { W.setPointerCapture(e.pointerId); } catch (x) {}
};
function openPrice() {
s.phase = "haggle";
showWant();
api.say(st.open);
}
function named(col) {
api.good(5); play("pop");
if (st.color && col !== st.color) {
if (col) { api.mistake(); pal(api, `Нужен: ${api.he(item)}`); }
s.phase = "color";
pan(st.colorAt == null ? 40 : st.colorAt, true, st.colorScr);
api.say(K.say.color);
draw(col ? "Не тот цвет 🙂" : "", !!col);
return;
}
openPrice();
draw("✓ " + api.he(st.color ? item : want));
}
function pickColor(c) {
if (s.phase !== "color") return;
if (c === st.color) { api.good(5); play("pop"); openPrice(); draw("✓ " + api.he(K.colors[c])); return; }
api.mistake(); play("wrong");
api.hint(`«${api.he(K.colors[c])}» — ${api.g(K.colors[c].ru)}. Не тот цвет 🙂`, true);
pal(api, `Нужен: ${api.he(item)}`);
}
const priceLine = () => (s.i >= last ? K.say.last : K.say.drop)[lad[s.i]];
const trick = () => api.micOK() ? "Трюк: «нет, спасибо» — и уходи 😉" : `Трюк: скажи «${api.he(K.phrases.walk)}» 😉`;
const lowest = () => api.micOK() ? "Ниже не будет — скажи, что берёшь" : `Ниже не будет — нажми «${api.he(K.phrases.accept)}»`;
function act(k, n) {
if (s.phase !== "haggle" || s.busy) return;
const old = lad[s.i];
if (k === "haggle") {
addWord(api, K.phrases.haggle[n || 0]);
if (st.firm && !s.walked) {
api.say(K.say.firm); play("wrong");
if (!s.tip) { s.tip = true; setTimeout(() => { if (api.alive()) pal(api, trick(), 7000); }, 1300); }
draw("Скидки нет…", true);
return;
}
if (s.i >= last) { api.say(K.say.enough); draw(lowest()); return; }
s.i++; api.good(5); play("pop"); buzz("light");
tag(lad[s.i], old); api.say(priceLine());
draw(`✓ ${old} → ${lad[s.i]} ₪`);
return;
}
if (k === "walk") {
if (s.i >= last) { api.say(K.say.enough); draw(lowest()); return; }
addWord(api, K.phrases.walk);
s.walked = true; s.busy = true;
if (st.firm) s.i = last; else s.i++;
W.classList.add("away"); L.cart.classList.add("away");
draw("Уходишь… 🚶");
setTimeout(() => {
if (!api.alive()) return;
W.classList.remove("away"); L.cart.classList.remove("away");
if (st.firm && st.back) api.say(st.back);
else { api.say(K.say.wait); setTimeout(() => { if (api.alive()) api.say(priceLine()); }, 1300); }
tag(lad[s.i], old); api.good(10); play("combo"); buzz("light");
s.busy = false;
draw(`✓ Трюк сработал: ${old} → ${lad[s.i]} ₪`);
}, 1150);
return;
}
if (k === "trap") {
api.mistake(); play("wrong");
if (s.i > 0) s.i--;
tag(lad[s.i], old); api.say(K.say.up[lad[s.i]]);
setTimeout(() => { if (api.alive()) api.npcAct("happy", 1600); }, 350);
pal(api, "Ой, это «дёшево»! Цена выросла 😅", 6000);
draw(`Цена выросла: ${old} → ${lad[s.i]} ₪`, true);
return;
}
if (k === "accept") {
if (lad[s.i] >= lad[at]) {
if (st.firm) pal(api, trick(), 7000);
else pal(api, "Стоп! Тут торгуются 😉", 6000);
draw("Сначала поторгуйся 🙂", true);
return;
}
if (lad[s.i] > state(api).money) { pal(api, "Денег не хватает 👛"); return; }
buy();
}
}
function buy() {
const price = lad[s.i], G = state(api);
s.phase = "done";
G.money -= price; G.got.push(st.item); G.bag.push(want.pic);
addWord(api, K.phrases.accept); addWord(api, item);
api.say(K.say.sold); api.good(10); play("right"); buzz("success");
const sc = api.scene(), rs = sc.getBoundingClientRect(), left = st.vendor && st.vendor.side === "left";
const fly = (src, x0, y0, w0, x1, y1, w1, f, ms) => {
const el = document.createElement("img"); el.className = "q2shuk-fly"; el.src = src; el.alt = "";
if (f) el.style.filter = f;
Object.assign(el.style, { left: x0 + "px", top: y0 + "px", width: w0 + "px" });
sc.appendChild(el);
requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(el.style, { left: x1 + "px", top: y1 + "px", width: w1 + "px" })));
setTimeout(() => el.remove(), ms);
};
fly(api.pic("coins"), rs.width * .5, rs.height * .92, rs.width * .14, rs.width * (left ? .12 : .88), rs.height * .5, rs.width * .08, "", 850);
const m = mainEl();
if (m) {
const r = m.getBoundingClientRect(), md = st.piles.find(p => p.main) || {};
const f = md.c && K.colors[md.c] ? K.colors[md.c].f : "";
m.classList.remove("want"); m.classList.add("taken");
setTimeout(() => {
if (!api.alive()) return;
fly(api.pic(want.pic), r.left - rs.left + r.width / 2, r.top - rs.top + r.height / 2, r.width * .6, rs.width * .5, rs.height * .93, rs.width * .2, f, 900);
setTimeout(() => { if (api.alive()) { drawBag(api); play("pop"); } }, 820);
}, 350);
} else drawBag(api);
const wal = P.querySelector(".q2shuk-wal");
if (wal) {
wal.querySelector("b").textContent = G.money;
wal.classList.remove("pay"); void wal.offsetWidth; wal.classList.add("pay");
const d = document.createElement("span"); d.className = "q2shuk-minus"; d.textContent = "−" + price; wal.appendChild(d);
}
const li = P.querySelector(`.q2shuk-li[data-id="${st.item}"]`); if (li) li.classList.add("got");
P.querySelectorAll(".q2shuk-ph button, .q2-mic, .q2-nospeak").forEach(b => b.disabled = true);
api.hint(api.g(`✓ Купил{m:}{f:а} за ${price} ₪! В кошельке ${G.money} ₪`));
api.next(2600);
}
draw();
if (fresh) setTimeout(() => { if (api.alive() && s.phase === "name") api.say(K.say.ask); }, 650);
};
function cashHTML(m) {
let r = m, out = "";
const notes = [[100, "n100"], [50, "n50"], [20, "n20"]];
notes.forEach(([v, c]) => { while (r >= v) { out += `<span class="q2shuk-note ${c}"><i>₪</i>${v}</span>`; r -= v; } });
while (r >= 10) { out += `<span class="q2shuk-coin">10</span>`; r -= 10; }
while (r >= 5) { out += `<span class="q2shuk-coin s">5</span>`; r -= 5; }
while (r >= 1) { out += `<span class="q2shuk-coin s">1</span>`; r -= 1; }
return out;
}
S.shuk_wallet = function (api) {
const st = api.st, K = api.Q.shuk, L = layers(api), fresh = !st._s;
const money = state(api).money;
const s = st._s || (st._s = { done: false, opts: null });
if (s.done) { api.next(300); return; }
vendor(api, null); palHide(api);
const W = L.world;
if (W._st !== st) {
W._st = st;
W.className = "q2shuk-world walk in-back";
W.onpointerdown = null;
W.innerHTML = `<div class="q2shuk-mir"><div class="q2shuk-bg" style="background-image:url('${api.pic(st.bg)}')"></div></div>
        <div class="q2shuk-wcard q2-focus"><img src="${api.pic("wallet")}" alt=""><div class="q2shuk-cash">${cashHTML(money)}</div></div>`;
L.cart.className = "q2shuk-cart";
}
if (!s.opts) {
const ok = (n) => !!K.amounts[n];
let o = [money - 10, money, money + 10].filter(ok);
if (o.length < 3) o = [money, money + 10, money + 20, money - 20].filter(ok).slice(0, 3);
if (!o.includes(money)) o = [money];
s.opts = o.sort(() => Math.random() - .5);
}
const P = api.panel, mic = api.micOK();
P.innerHTML = hudHTML(api) + taskHTML(api, mic ? "Посчитай деньги и скажи сумму на иврите" : "Посчитай деньги и ответь") +
(mic ? `<div class="q2shuk-ph q2shuk-am q2shuk-hints" hidden></div>`
: `<div class="q2shuk-ph q2shuk-am">${s.opts.map(n => K.amounts[n] ? phraseBtn(api, "", `data-n="${n}"`, K.amounts[n]) : "").join("")}</div>`);
bindHud(api);
const answer = (n) => {
if (s.done) return;
if (n === money) {
s.done = true; api.good(10); play("right");
addWord(api, K.amounts[n]);
P.querySelectorAll("button").forEach(b => b.disabled = true);
api.hint("✓ " + api.he(K.amounts[n]));
setTimeout(() => { if (api.alive()) api.say(st.praise); }, 500);
setTimeout(() => { const c = W.querySelector(".q2shuk-wcard"); if (api.alive() && c) c.classList.add("out"); }, 1900);
api.next(2900);
return;
}
api.mistake(); play("wrong");
api.hint(n ? `${n} ₪? Посчитай купюры и монеты ещё раз 🙂` : "Посчитай ещё раз 🙂", true);
};
if (!mic) P.querySelectorAll(".q2shuk-am .q2shuk-p").forEach(b => b.onclick = () => { api.speak(K.amounts[b.dataset.n]); answer(+b.dataset.n); });
else {
P.appendChild(api.micBtn("Скажи, сколько", alts => {
const n = amountOf(api, alts);
if (n) answer(n); else { api.voiceMiss(); api.hint(`Я услышал «${alts[0] || "…"}». Скажи ещё раз — или возьми подсказку 💡`, true); }
}));
const sh = { he: "שְׁקָלִים", tr: "шкалим" };
const hb = hintBtn(api, s, { first: () => K.amounts[money], all: () => s.opts.filter(n => K.amounts[n]).map(n => K.amounts[n]),
lv1: () => ({ text: `Сложи купюры и монеты — и скажи: «число + ⁨${sh.he}⁩» (${sh.tr})`, say: sh.he }) }, P.querySelector(".q2shuk-hints"));
if (hb) P.appendChild(hb);
api.noSpeakLink();
}
api.hint(mic ? "Нажми 🎤 и скажи сумму" : "Выбери сумму");
if (fresh) api.say(st.ask);
};
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== q2-rofe.js ===== */
try {
(function () {
window.Q2_STEPS = window.Q2_STEPS || {};
const NPC = { clerk: { right: 10, bottom: 30, h: 46 }, doctor: { right: 0, bottom: 6, h: 60 } };
const SPOTS = [[20.7, 44.1], [42.4, 70.9], [29.7, 23.5], [50.9, 47], [70.5, 23.5], [42.4, 81], [8, 57], [50.1, 8], [59.4, 70.9], [80.6, 43.7], [50.9, 31], [61, 91]];
let S = null;
function state(api) {
if (!S || S.Q !== api.Q) {
const R = api.Q.rofe || {}, list = R.injuries || [];
const forced = list.find(x => x.id === window.q2rofeForce);
S = { Q: api.Q, R, inj: forced || list[Math.floor(Math.random() * list.length)] };
}
return S;
}
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sfx = (n) => { if (typeof playSound === "function") playSound(n); };
const buzz = (n) => { if (typeof vibrate === "function") vibrate(n); };
function setNpc(api, id, name) {
if (name) api.Q.seller = name;
const box = document.getElementById("q2Npc");
if (!box) return;
if (!id) { box.style.display = "none"; return; }
box.style.display = "";
if (box.dataset.rofe !== id && window.HirbisChars && HirbisChars.has(id)) { box.innerHTML = charImgHTML(id); box.dataset.rofe = id; }
const p = NPC[id];
if (p) { box.style.right = p.right + "%"; box.style.bottom = p.bottom + "%"; box.style.height = p.h + "%"; }
}
const doc = (api, s) => setNpc(api, "doctor", s.R.doctor || "Врач");
const bare = (w) => w.replace(/^ו(?=..)/, "").replace(/^(ה|ב|ל|ש)(?=..)/, "");
function said(api, alts, forms) {
const F = forms.map(f => api.heNorm(f)).filter(Boolean);
return (alts || []).some(a => {
const A = api.heNorm(a), T = A.split(" ").filter(Boolean);
return F.some(f => f.includes(" ") ? A.includes(f) :
T.some(t => t === f || bare(t) === f || (f.length >= 4 && (api.heSim(t, f) >= 0.75 || api.heSim(bare(t), f) >= 0.75))));
});
}
function yesNo(api, alts, yesForms) {
const Y = ["כן"].concat(yesForms).map(f => api.heNorm(f));
for (const a of alts || []) {
const T = api.heNorm(a).split(" ").map(t => t.replace(/^ו(?=.)/, ""));
if (T.includes("לא")) return false;
if (T.some(t => Y.includes(t))) return true;
}
return null;
}
function addWord(api, w) {
if (!w) return;
const L = api.Q._words || [];
if (!L.some(x => api.he(x) === api.he(w))) api.word(w);
}
const micOn = (api) => !!api.panel.querySelector(".q2-mic.on");
function chip(api, x, cls) {
const c = document.createElement("button");
c.className = "q2-chip " + (cls || ""); c.type = "button";
c.innerHTML = `<b dir="rtl">${api.esc(api.he(x))}</b><span>${api.esc(api.tr(x))} · ${api.esc(api.g(x.ru))}</span>`;
return c;
}
function panelHTML(api, task, hint) {
api.panel.innerHTML = `<div class="q2-task">${api.esc(api.g(task || ""))}</div><div class="q2-hint" id="q2Hint">${api.esc(hint || "")}</div><div class="q2rofe-chips" id="q2rofeChips"></div><div class="q2-row" id="q2rofeRow"></div>`;
return { chips: api.panel.querySelector("#q2rofeChips"), row: api.panel.querySelector("#q2rofeRow") };
}
function clearLayers(api) { const b = api.board(); if (b) b.querySelectorAll(".q2rofe-l").forEach(x => x.remove()); return b; }
function hintBtn(api, where, levels) {
let level = 0;
const hb = document.createElement("button");
hb.className = "q2-hintbtn"; hb.type = "button"; hb.textContent = "💡 Подсказка";
hb.onclick = () => {
if (!api.alive()) return;
const f = levels[level++];
if (f) f();
if (level >= levels.length) hb.remove(); else hb.textContent = "💡 Ещё подсказка";
};
where.appendChild(hb);
return hb;
}
function startOf(api, x) {
const w = api.he(x).split(/\s+/), t = api.tr(x).split(/\s+/), n = Math.max(1, Math.ceil(w.length / 3));
const more = w.length > n ? " …" : "";
api.hint(`Начни так: ⁨${w.slice(0, n).join(" ")}${more}⁩ (${t.slice(0, n).join(" ")}${more})`);
api.speak(w.slice(0, n).join(" "));
}
function showPhrase(api, chips, x) {
chips.innerHTML = ""; chips.classList.remove("two");
const c = chip(api, x);
c.onclick = () => api.speak(x);
chips.appendChild(c); chips.hidden = false;
api.speak(x);
api.hint("Послушай (нажми на фразу) — и скажи сам" + api.g("{m:}{f:а}") + " 🎤");
}
const partCard = (api, s, anim, back) => `<div class="q2rofe-card${anim ? " in" : ""}${back ? " back" : ""}"><img src="${api.pic(s.inj.part)}" alt="" draggable="false">${back ? "<em>вид сзади</em>" : ""}</div>`;
function bodyLayer(api, s, mode) {
const b = clearLayers(api);
if (!b) return null;
const z = s.inj.zone;
const el = document.createElement("div");
el.className = "q2rofe-l q2rofe-body" + (s.bodyShown ? "" : " in");
s.bodyShown = true;
el.innerHTML = `<img class="q2rofe-man" src="${api.pic("body")}" alt="" draggable="false">
      <button type="button" class="q2rofe-spot ${mode}${s.inj.behind ? " behind" : ""}" style="left:${z[0]}%;top:${z[1]}%;width:${z[2]}%;aspect-ratio:${z[3] || 1}" aria-label="Что болит"></button>
      ${s.inj.behind ? `<div class="q2rofe-back" style="left:${z[0]}%;top:${z[1]}%">↩ сзади</div>` : ""}
      ${s.painDone || s.inj.behind ? partCard(api, s, false, s.inj.behind) : ""}`;
b.appendChild(el);
(s.fixGot || []).forEach((id, i) => sticker(api, s, el, id, i, false));
return el;
}
function tag(api, s, el) {
const z = s.inj.zone, w = s.inj.word;
let t = el.querySelector(".q2rofe-tag");
if (!t) { t = document.createElement("div"); t.className = "q2rofe-tag"; el.appendChild(t); }
t.innerHTML = `<b dir="rtl">${api.esc(api.he(w))}</b><span>${api.esc(api.tr(w))} · ${api.esc(api.g(w.ru))}</span>`;
t.style.left = Math.min(78, Math.max(22, z[0])) + "%";
const below = z[1] < 24;
t.style.top = (below ? z[1] + z[2] * 0.75 : z[1] - z[2] * 0.6) + "%";
t.classList.toggle("below", below);
t.classList.remove("in"); void t.offsetWidth; t.classList.add("in");
}
function sticker(api, s, el, id, i, anim) {
const it = s.R.items[id], z = s.inj.zone;
if (!it) return;
const d = document.createElement("div");
d.className = "q2rofe-stick" + (anim ? " in" : "");
const side = (z[0] >= 66 ? -1 : 1) * (i ? -1 : 1);
const x = Math.min(84, Math.max(16, z[0] + side * 26));
let y = Math.min(90, Math.max(10, z[1] + (i ? 6 : -2)));
if (x < 48 && y < 24) y = 28;
d.style.left = x + "%"; d.style.top = y + "%";
d.innerHTML = `<img src="${api.pic(it.img)}" alt="" draggable="false">`;
el.appendChild(d);
}
Q2_STEPS.rofe_queue = function (api) {
const s = state(api), st = api.st, desk = s.R.desk || "Регистратура";
setNpc(api, null, desk);
if (!s.q) {
const mine = 5 + Math.floor(Math.random() * 5);
const before = 1 + Math.floor(Math.random() * 2);
const lower = shuffle([3, 4, 5, 6, 7, 8].filter(n => n < mine)).slice(0, before).sort((a, b) => a - b);
s.q = { mine, seq: lower.concat(mine), i: 0, cur: null, done: false, started: false };
}
const q = s.q, callOf = (n) => st.calls.find(c => c.n === n);
const b = clearLayers(api);
const tk = document.createElement("button");
tk.type = "button"; tk.className = "q2rofe-l q2rofe-ticket";
tk.innerHTML = `<small dir="rtl">מִסְפָּר</small><b>${q.mine}</b><i>твой номер</i>`;
if (b) b.appendChild(tk);
const { chips, row } = panelHTML(api, st.task, api.micOK() ? "Услышишь свой номер — скажи «Это я!» 🎤" : "Услышишь свой номер — нажми «זֶה אֲנִי!»");
tk.onclick = () => { api.speak(callOf(q.mine)); api.hint(`Так звучит твой номер: ${api.he(callOf(q.mine))}`); };
let T = 0;
const me = () => {
if (q.done || !api.alive()) return;
if (q.cur === q.mine) {
q.done = true; clearTimeout(T);
api.panel.querySelectorAll("button").forEach(x => x.disabled = true);
tk.classList.add("ok"); sfx("right");
api.good(10); api.hint("✓ " + api.he(st.me));
api.next(1500);
} else if (q.cur == null) {
api.hint("Подожди — сейчас вызывают номера. Жди свой 🙂", true);
} else {
api.mistake(); buzz("error");
api.hint(`Это не твой номер! У тебя — ${q.mine}. Жди 🙂`, true);
}
};
const c = chip(api, st.me);
c.onclick = () => { api.speak(st.me); if (!api.micOK()) me(); };
chips.appendChild(c);
if (api.micOK()) {
chips.hidden = true;
row.appendChild(api.micBtn("Нажми и скажи", alts => {
if (said(api, alts, [api.he(st.me)].concat(st.me.also || []))) me();
else { api.voiceMiss(); api.hint(`Я услышал «${alts[0] || "…"}». Когда вызовут твой номер, скажи, что это ты — или возьми подсказку 💡`, true); }
}));
hintBtn(api, row, [() => startOf(api, st.me), () => showPhrase(api, chips, st.me)]);
api.noSpeakLink();
}
const call = (i) => {
if (!api.alive() || q.done) return;
if (micOn(api)) { T = setTimeout(() => call(i), 900); return; }
const n = q.seq[i]; if (n == null) return;
q.i = i; q.cur = n;
api.hint(`Слушай номера. Твой — ${q.mine}. Позовут — отзовись 🙂`);
api.Q.seller = s.R.call || "📢";
api.say(callOf(n));
if (n !== q.mine) T = setTimeout(() => { q.cur = null; call(i + 1); }, 4800);
else T = setTimeout(() => call(i), 8000);
};
if (!q.started) { q.started = true; api.Q.seller = desk; api.say(st.line); T = setTimeout(() => call(0), 3600); }
else T = setTimeout(() => call(q.i), 900);
};
Q2_STEPS.rofe_pain = function (api) {
const s = state(api), st = api.st, inj = s.inj;
doc(api, s);
const el = bodyLayer(api, s, s.painDone ? "lit" : "hot");
if (!el) return;
if (s.painDone) { api.next(300); return; }
api.say(st.line);
const { chips, row } = panelHTML(api, st.task, "Не знаешь слово — нажми на красное место 👆");
const fr = document.createElement("div");
fr.className = "q2rofe-frame";
fr.innerHTML = (st.frame || []).map((x, i) => `<button type="button" data-i="${i}"><b dir="rtl">${api.esc(api.he(x))} …</b><small>${api.esc(api.g(x.ru))}</small></button>`).join("");
fr.querySelectorAll("button").forEach(x => x.onclick = () => api.speak(st.frame[+x.dataset.i]));
chips.appendChild(fr);
const spot = el.querySelector(".q2rofe-spot");
const others = (s.R.otherParts || []).filter(f => !inj.forms.includes(f) && !(inj.near || []).includes(f));
const ok = (alts) => {
if (s.painDone || !api.alive()) return;
s.painDone = true;
spot.classList.remove("hot"); spot.classList.add("lit", "burst");
const bc = el.querySelector(".q2rofe-card.back");
if (bc) bc.classList.add("lit", "in"); else el.insertAdjacentHTML("beforeend", partCard(api, s, true));
api.panel.querySelectorAll("button").forEach(x => x.disabled = true);
sfx("right"); buzz("success");
let msg = "✓ " + api.he(inj.say), pts = 15;
if (alts) {
const T = alts.slice(0, 2).map(a => api.heNorm(a).split(" "));
const m = T.some(t => t.includes("כואב")), f = T.some(t => t.includes("כואבת"));
if (inj.fem && m && !f) msg = `✓ Почти! «${api.he(inj.word)}» — она, поэтому: ${api.he(inj.say)}`;
else if (!inj.fem && f && !m) msg = `✓ Почти! «${api.he(inj.word)}» — он, поэтому: ${api.he(inj.say)}`;
else if (m || f) { msg = "✓ Отлично! " + api.he(inj.say); pts = 20; }
}
api.hint(msg); api.good(pts);
addWord(api, inj.word);
setTimeout(() => { if (api.alive()) api.say(inj.echo); }, 1100);
api.next(3900);
};
const bcard = el.querySelector(".q2rofe-card.back");
if (bcard) bcard.onclick = () => spot.click();
spot.onclick = () => {
if (s.painDone) return;
api.speak(inj.word); tag(api, s, el);
if (api.micOK()) { api.hint(`Это «${api.he(inj.word)}». Теперь скажи врачу, что болит 🎤`); return; }
if (!chips.querySelector(".q2rofe-say")) {
const c = chip(api, inj.say, "q2rofe-say");
c.onclick = () => { api.speak(inj.say); ok(null); };
chips.appendChild(c);
}
api.hint("Нажми на фразу — так говорят врачу 👇");
};
if (api.micOK()) {
row.appendChild(api.micBtn("Скажи, что болит", alts => {
if (said(api, alts, inj.forms)) return ok(alts);
if ((inj.near || []).length && said(api, alts, inj.near)) { api.voiceMiss(); api.hint(`Точнее! Болит ${api.g(inj.word.ru)} — нажми на красное место 👆`, true); return; }
if (said(api, alts, others)) {
api.mistake(); buzz("error");
spot.classList.remove("shake"); void spot.offsetWidth; spot.classList.add("shake");
api.hint("Болит не там 🙂 Посмотри на красное место", true); return;
}
api.voiceMiss();
api.hint(`Я услышал «${alts[0] || "…"}». Нажми на красное место — послушай — и скажи`, true);
}));
hintBtn(api, row, [() => startOf(api, inj.say), () => showPhrase(api, chips, inj.say)]);
api.noSpeakLink();
} else api.hint("Нажми на красное место 👆");
};
Q2_STEPS.rofe_here = function (api) {
const s = state(api), st = api.st, inj = s.inj, z = inj.zone;
doc(api, s);
if (!s.here) {
const far = SPOTS.filter(p => Math.hypot((p[0] - z[0]) * 5.89, (p[1] - z[1]) * 12.13) > 170);
const list = shuffle(far).slice(0, 1 + Math.floor(Math.random() * 2)).map(p => ({ x: p[0], y: p[1], hurt: false }));
list.splice(Math.floor(Math.random() * (list.length + 1)), 0, { x: z[0], y: z[1], hurt: true });
s.here = { list, i: 0 };
}
const H = s.here, p = H.list[H.i];
const el = bodyLayer(api, s, "lit");
if (!el || !p) { api.next(300); return; }
const mk = document.createElement("div");
mk.className = "q2rofe-probe"; mk.style.left = p.x + "%"; mk.style.top = p.y + "%";
el.appendChild(mk);
api.say(H.i === 0 ? st.line : st.again);
const { chips, row } = panelHTML(api, st.task, `Нажатие ${H.i + 1} из ${H.list.length}`);
let locked = false;
const answer = (yes) => {
if (locked || !api.alive()) return;
if (yes !== p.hurt) {
api.mistake(); buzz("error");
api.hint(p.hurt ? "Болит же! 😣 Это то самое место — скажи «כֵּן»" : "Здесь не болит 🙂 Скажи «לֹא»", true);
return;
}
locked = true;
api.panel.querySelectorAll("button").forEach(x => x.disabled = true);
api.good(5);
if (p.hurt) {
const o = document.createElement("div"); o.className = "q2rofe-ouch"; o.textContent = "אַי!";
o.style.left = p.x + "%"; o.style.top = p.y + "%"; el.appendChild(o);
buzz("medium");
api.hint("✓ " + api.he(st.yes));
setTimeout(() => { if (api.alive()) api.say(st.found); }, 600);
} else { api.hint("✓ " + api.he(st.no)); sfx("right"); }
H.i++;
const wait = p.hurt ? 2700 : 1300;
if (H.i >= H.list.length) api.next(wait);
else setTimeout(() => { if (api.alive()) api.redraw(); }, wait);
};
const cy = chip(api, st.yes), cn = chip(api, st.no);
cy.onclick = () => { api.speak(st.yes); if (!api.micOK()) answer(true); };
cn.onclick = () => { api.speak(st.no); if (!api.micOK()) answer(false); };
chips.classList.add("two"); chips.append(cy, cn);
if (api.micOK()) {
chips.hidden = true;
const right = p.hurt ? st.yes : st.no;
row.appendChild(api.micBtn("Нажми и скажи", alts => {
const r = yesNo(api, alts, ["פה", "כאן"]);
if (r === null) { api.voiceMiss(); api.hint(`Я услышал «${alts[0] || "…"}». Скажи «да» или «нет» на иврите — или возьми подсказку 💡`, true); }
else answer(r);
}));
hintBtn(api, row, [() => startOf(api, right), () => showPhrase(api, chips, right)]);
api.noSpeakLink();
}
};
Q2_STEPS.rofe_xray = function (api) {
const s = state(api), st = api.st, inj = s.inj;
if (!inj.xray) { api.next(0); return; }
doc(api, s);
const b = clearLayers(api);
const el = document.createElement("div");
el.className = "q2rofe-l q2rofe-xray" + (s.xrayShown ? "" : " dev");
const c = inj.crack;
el.innerHTML = `<div class="q2rofe-film"><img src="${api.pic(inj.xray)}" alt="" draggable="false">
      ${inj.broken && c ? `<svg class="q2rofe-crack" viewBox="0 0 60 20" style="left:${c[0]}%;top:${c[1]}%;transform:translate(-50%,-50%) rotate(${c[2]}deg)"><path d="M2 10 L14 4 L22 15 L32 5 L40 14 L50 6 L58 11"/></svg>` : ""}
      <i class="q2rofe-scan"></i></div>`;
if (b) b.appendChild(el);
const { chips, row } = panelHTML(api, st.task, "");
if (!s.xrayShown) {
s.xrayShown = true;
api.say(st.intro);
setTimeout(() => { if (api.alive()) api.say(st.line); }, 2600);
} else api.say(st.line);
let locked = false;
const answer = (broken) => {
if (locked || !api.alive()) return;
if (broken !== !!inj.broken) {
api.mistake(); buzz("error");
el.classList.remove("look"); void el.offsetWidth; el.classList.add("look");
api.hint(inj.broken ? "Посмотри: красная трещина ⚡ — значит, сломано" : "Трещины нет — кость целая 🙂", true);
return;
}
locked = true;
api.panel.querySelectorAll("button").forEach(x => x.disabled = true);
api.good(10); sfx("right");
api.hint("✓ " + api.he(broken ? st.yes : st.no));
(st.words || []).forEach(w => addWord(api, w));
setTimeout(() => { if (api.alive()) api.say(st.right); }, 500);
api.next(2300);
};
const cy = chip(api, st.yes), cn = chip(api, st.no);
cy.onclick = () => { api.speak(st.yes); if (!api.micOK()) answer(true); };
cn.onclick = () => { api.speak(st.no); if (!api.micOK()) answer(false); };
chips.classList.add("two"); chips.append(cy, cn);
if (api.micOK()) {
chips.hidden = true;
const right = inj.broken ? st.yes : st.no;
row.appendChild(api.micBtn("Нажми и скажи", alts => {
const r = yesNo(api, alts, ["שבור"]);
if (r === null) { api.voiceMiss(); api.hint(`Я услышал «${alts[0] || "…"}». Скажи врачу: сломано или нет — или возьми подсказку 💡`, true); }
else answer(r);
}));
hintBtn(api, row, [() => startOf(api, right), () => showPhrase(api, chips, right)]);
api.noSpeakLink();
}
};
Q2_STEPS.rofe_fix = function (api) {
const s = state(api), st = api.st, inj = s.inj, R = s.R;
doc(api, s);
if (!s.fixGot) s.fixGot = [];
if (!s.trays) {
const needHe = inj.fix.map(id => R.items[id].he);
const decoys = shuffle(Object.keys(R.items).filter(id => !inj.fix.includes(id) && !needHe.includes(R.items[id].he)));
const pick = []; decoys.forEach(id => { if (pick.length < 4 - inj.fix.length && !pick.some(x => R.items[x].he === R.items[id].he)) pick.push(id); });
s.trays = shuffle(inj.fix.concat(pick));
}
const el = bodyLayer(api, s, "lit");
if (!el) return;
const all = () => inj.fix.every(id => s.fixGot.includes(id));
if (all()) { api.next(300); return; }
api.say(inj.fixLine);
const { chips, row } = panelHTML(api, st.task, api.micOK() ? "Не помнишь слово — нажми на картинку 👇" : "Нажми, что сказала врач 👇");
chips.className = "q2rofe-trays";
chips.innerHTML = s.trays.map(id => { const it = R.items[id];
return `<button class="q2-tray${s.fixGot.includes(id) ? " used" : ""}" type="button" data-id="${id}"><img src="${api.pic(it.img)}" alt=""><span class="q2-tray-he" dir="rtl">${api.esc(api.he(it))}</span></button>`; }).join("");
const trayOf = (id) => chips.querySelector(`[data-id="${id}"]`);
const apply = (id) => {
if (!api.alive() || s.fixGot.includes(id) || all()) return false;
const tb = trayOf(id);
if (!inj.fix.includes(id)) {
api.mistake(); buzz("error");
if (tb) { tb.classList.remove("q2rofe-no"); void tb.offsetWidth; tb.classList.add("q2rofe-no"); }
api.hint("Врач этого не говорила 🙂 Нажми на её фразу — послушай ещё раз", true);
return false;
}
s.fixGot.push(id);
sticker(api, s, el, id, s.fixGot.length - 1, true);
if (tb) tb.classList.add("used");
sfx("pop"); buzz("light"); api.good(5);
addWord(api, R.items[id]);
if (all()) {
api.panel.querySelectorAll("button").forEach(x => x.disabled = true);
api.hint("✓ " + inj.fix.map(x => api.he(R.items[x])).join(", "));
setTimeout(() => { if (api.alive()) api.say(st.done); }, 700);
api.next(2400);
} else api.hint(`✓ ${api.he(R.items[id])} — что ещё?`);
return true;
};
chips.querySelectorAll(".q2-tray").forEach(tb => tb.onclick = () => {
const it = R.items[tb.dataset.id];
api.speak(it);
chips.querySelectorAll(".q2-tray").forEach(x => x.classList.toggle("open", x === tb));
if (api.micOK()) api.hint(`«${api.he(it)}» — ${api.tr(it)} (${api.g(it.ru)}). Скажи это 🎤`);
else apply(tb.dataset.id);
});
if (api.micOK()) {
row.appendChild(api.micBtn("Скажи, что нужно", alts => {
const hit = s.trays.filter(id => !s.fixGot.includes(id) && said(api, alts, [api.he(R.items[id])].concat(R.items[id].also || [])));
const good = hit.filter(id => inj.fix.includes(id)), bad = hit.filter(id => !inj.fix.includes(id));
if (good.length) { good.forEach(apply); if (bad.length && !all()) api.hint(`✓ ${good.map(x => api.he(R.items[x])).join(", ")} — а «${api.he(R.items[bad[0]])}» врач не говорила 🙂`); return; }
if (bad.length) { apply(bad[0]); return; }
if (Object.keys(R.items).some(id => !inj.fix.some(f => R.items[f].he === R.items[id].he) && said(api, alts, [api.he(R.items[id])].concat(R.items[id].also || [])))) {
api.mistake(); buzz("error"); api.hint("Врач этого не говорила 🙂 Нажми на её фразу — послушай ещё раз", true); return;
}
api.voiceMiss();
api.hint(`Я услышал «${alts[0] || "…"}». Нажми на картинку — послушай — и скажи`, true);
}));
const left = () => inj.fix.filter(id => !s.fixGot.includes(id)).map(trayOf).filter(Boolean);
hintBtn(api, row, [
() => { const tb = left()[0]; if (!tb) return; tb.classList.remove("q2rofe-tip"); void tb.offsetWidth; tb.classList.add("q2rofe-tip"); api.hint("Врач говорила вот про это 👆 Как это на иврите?"); },
() => { const L = left(); L.forEach(tb => tb.classList.add("open")); const it = L[0] && R.items[L[0].dataset.id]; if (it) { api.speak(it); api.hint(`«${api.he(it)}» — ${api.tr(it)}. Скажи это 🎤`); } }
]);
api.noSpeakLink();
}
};
Q2_STEPS.rofe_pills = function (api) {
const s = state(api), st = api.st;
doc(api, s);
if (!s.rx) { s.rx = st.rx[Math.floor(Math.random() * st.rx.length)]; s.pills = []; }
const rx = s.rx, P = s.pills, full = () => rx.need.every(id => P.includes(id));
const b = clearLayers(api);
const el = document.createElement("div");
el.className = "q2rofe-l q2rofe-box" + (api.micOK() ? " hide-he" : "");
el.innerHTML = st.slots.map(sl => `<button type="button" class="q2rofe-cell" data-id="${sl.id}"><span class="q2rofe-ic">${sl.icon}</span>
      <span class="q2rofe-lab"><b dir="rtl">${api.esc(api.he(sl))}</b><small>${api.esc(api.g(sl.ru))}</small></span><span class="q2rofe-pit">${P.includes(sl.id) ? '<i class="q2rofe-pill"></i>' : ""}</span></button>`).join("");
if (b) b.appendChild(el);
if (full()) { api.next(300); return; }
api.say(rx);
const { row } = panelHTML(api, st.task, api.micOK() ? "Слушай врача и скажи, когда пить 🎤" : "Нажимай на ячейки, как сказала врач 👆");
const cellOf = (id) => el.querySelector(`[data-id="${id}"]`);
const slotOf = (id) => st.slots.find(x => x.id === id);
const place = (id) => {
if (!api.alive() || P.includes(id) || full()) return;
const cell = cellOf(id);
if (!rx.need.includes(id)) {
api.mistake(); buzz("error");
if (cell) { cell.classList.remove("q2rofe-no"); void cell.offsetWidth; cell.classList.add("q2rofe-no"); }
api.hint(`Врач не говорила «${api.he(slotOf(id))}» 🙂 Нажми на её фразу — послушай ещё раз`, true);
return;
}
P.push(id);
if (cell) cell.querySelector(".q2rofe-pit").innerHTML = '<i class="q2rofe-pill in"></i>';
sfx("pop"); buzz("light"); api.good(5);
if (full()) {
api.panel.querySelectorAll("button").forEach(x => x.disabled = true);
el.classList.add("done");
api.hint("✓ " + api.he(rx.word) + " — " + api.g(rx.word.ru));
addWord(api, rx.word);
api.next(2000);
} else api.hint(`✓ ${api.he(slotOf(id))} — а ещё когда?`);
};
el.querySelectorAll(".q2rofe-cell").forEach(cb => cb.onclick = () => {
const sl = slotOf(cb.dataset.id);
api.speak(sl); cb.classList.add("open");
if (api.micOK()) api.hint(`«${api.he(sl)}» — ${api.tr(sl)} (${api.g(sl.ru)}). Скажи 🎤`);
else place(sl.id);
});
if (api.micOK()) {
row.appendChild(api.micBtn("Скажи, когда пить", alts => {
const hit = st.slots.filter(sl => !P.includes(sl.id) && said(api, alts, [api.he(sl)].concat(sl.also || [])));
const good = hit.filter(sl => rx.need.includes(sl.id)), bad = hit.filter(sl => !rx.need.includes(sl.id));
if (good.length) {
good.forEach(sl => place(sl.id));
if (bad.length && !full()) api.hint(`✓ ${good.map(sl => api.he(sl)).join(", ")} — а «${api.he(bad[0])}» врач не говорила 🙂`);
return;
}
if (bad.length) { place(bad[0].id); return; }
api.voiceMiss();
api.hint(`Я услышал «${alts[0] || "…"}». Нажми на ячейку — послушай — и скажи`, true);
}));
const left = () => rx.need.filter(id => !P.includes(id)).map(cellOf).filter(Boolean);
hintBtn(api, row, [
() => { const c = left()[0]; if (!c) return; c.classList.remove("q2rofe-tip"); void c.offsetWidth; c.classList.add("q2rofe-tip"); api.hint("Врач говорила про это время 👆 Как это на иврите?"); },
() => { const L = left(); L.forEach(c => c.classList.add("open")); const sl = L[0] && slotOf(L[0].dataset.id); if (sl) { api.speak(sl); api.hint(`«${api.he(sl)}» — ${api.tr(sl)}. Скажи 🎤`); } }
]);
api.noSpeakLink();
}
};
window.q2rofeTest = { said: (alts, forms) => said({ heNorm, heSim }, alts, forms), state: () => S };
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== q2-avoda.js ===== */
try {
(function () {
window.Q2_STEPS = window.Q2_STEPS || {};
let S = null;
const fresh = (Q) => ({ Q, job: null, cvOn: false, name: "", from: null, age: 0, skills: [], att: [], hired: false, flash: "" });
const state = (api) => { if (!S || S.Q !== api.Q) S = fresh(api.Q); if (!S.job) S.job = (api.Q.jobs || [])[0] || null; return S; };
const sound = (n) => { if (typeof playSound === "function") playSound(n); };
const buzz = (n) => { if (typeof vibrate === "function") vibrate(n); };
const later = (api, ms, fn) => setTimeout(() => { if (api.alive()) fn(); }, ms);
const lineMs = (api, line) => line ? 700 + api.he(line).length * 55 : 0;
function setBg(api, name, anim) {
const sc = api.scene(); if (!sc) return;
const u = api.pic(name);
if (sc.dataset.bg === u) return;
sc.dataset.bg = u; sc.style.backgroundImage = `url('${u}')`;
if (api.root) api.root.dataset.bg = u;
if (anim) { sc.classList.remove("swap"); void sc.offsetWidth; sc.classList.add("swap"); }
}
function setNpc(api, job, enter) {
const box = document.getElementById("q2Npc");
if (!box || !job) return;
if (box.dataset.av !== job.boss && window.charImgHTML && window.HirbisChars && HirbisChars.has(job.boss)) { box.innerHTML = charImgHTML(job.boss); box.dataset.av = job.boss; }
const n = job.npc || {};
box.style.right = (n.right ?? 3) + "%"; box.style.bottom = (n.bottom ?? 6) + "%"; box.style.height = (n.h ?? 54) + "%";
box.style.display = "";
if (enter) { box.classList.remove("q2avoda-enter"); void box.offsetWidth; box.classList.add("q2avoda-enter"); }
}
function say(api, line, who) {
if (!line) return;
api.Q.seller = who || (S && S.job ? S.job.who : api.Q.seller);
api.say(line);
}
function interview(api) {
const s = state(api);
setBg(api, s.job.bg, false);
setNpc(api, s.job, false);
api.Q.seller = s.job.who;
renderCv(api);
return s;
}
const pj = (v) => (v && typeof v === "object" && !Array.isArray(v) && !v.he && S && S.job && v[S.job.id] !== undefined) ? v[S.job.id] : v;
function renderCv(api) {
if (!S || !S.cvOn) return;
const sc = api.scene(); if (!sc) return;
let cv = sc.querySelector(".q2avoda-cv");
if (!cv) { cv = document.createElement("div"); cv.className = "q2avoda-cv q2-focus"; sc.appendChild(cv); }
const r = S.job.cv || [3, 42, 49, 5];
cv.style.left = r[0] + "%"; cv.style.top = r[1] + "%"; cv.style.right = r[2] + "%"; cv.style.bottom = r[3] + "%";
const e = api.esc, f = S.flash;
const row = (ic, key, val) => `<div class="q2avoda-cv-r${f === key ? " new" : ""}"><i>${ic}</i><b dir="auto">${val ? e(val) : `<span class="q2avoda-dots"></span>`}</b></div>`;
const icons = (arr, key) => arr.map((p, i) => `<img src="${api.pic(p)}" alt=""${f === key && i === arr.length - 1 ? ` class="new"` : ""}>`).join("");
cv.innerHTML = `<div class="q2avoda-cv-h" dir="rtl">${e(api.he(api.Q.cvTitle || { he: "קוֹרוֹת חַיִּים" }))}</div>
      <div class="q2avoda-cv-top"><div class="q2avoda-ph"></div><div class="q2avoda-cv-rows">
        ${row("👤", "name", S.name)}${row("🌍", "from", S.from ? api.he(S.from.cv || S.from) : "")}${row("🎂", "age", S.age ? String(S.age) : "")}</div></div>
      <div class="q2avoda-cv-ic" data-k="sk"><i>💪</i>${icons(S.skills, "sk")}</div>
      <div class="q2avoda-cv-ic" data-k="att"><i>📎</i>${icons(S.att, "att")}</div>
      ${S.hired ? `<img class="q2avoda-stars${f === "stamp" ? " new" : ""}" src="${api.pic("stars")}" alt=""><img class="q2avoda-stamp${f === "stamp" ? " new" : ""}" src="${api.pic("check")}" alt="">` : ""}`;
S.flash = "";
const fit = () => { if (cv.isConnected && cv.clientWidth && cv._w !== cv.clientWidth) { cv._w = cv.clientWidth; cv.style.fontSize = Math.max(7, cv.clientWidth / 12.5) + "px"; } };
fit(); requestAnimationFrame(fit);
if (!cv._ro && window.ResizeObserver) { cv._ro = new ResizeObserver(() => requestAnimationFrame(fit)); cv._ro.observe(cv); }
}
function cvAdd(api, key, val) {
if (key === "sk") S.skills.push(val); else if (key === "att") S.att.push(val); else S[key] = val;
S.flash = key; renderCv(api);
sound("pop"); buzz("light");
}
function fly(api, fromEl, key, picId, done) {
const sc = api.scene(), to = sc && sc.querySelector(`.q2avoda-cv [data-k="${key}"]`);
const a = fromEl && fromEl.getBoundingClientRect(), b = to && to.getBoundingClientRect();
if (!a || !b || !a.width || !b.width) { done(); return; }
const im = document.createElement("img");
im.src = api.pic(picId); im.className = "q2avoda-fly"; im.alt = "";
const s0 = Math.min(a.width, a.height) * 0.8;
im.style.cssText = `left:${a.left + a.width / 2 - s0 / 2}px;top:${a.top + a.height / 2 - s0 / 2}px;width:${s0}px;height:${s0}px`;
document.body.appendChild(im);
const tx = b.left + Math.min(b.width - 10, 24 + (key === "sk" ? S.skills.length : S.att.length) * b.height * 0.9) - (a.left + a.width / 2), ty = b.top + b.height / 2 - (a.top + a.height / 2);
requestAnimationFrame(() => requestAnimationFrame(() => { im.style.transform = `translate(${tx}px, ${ty}px) scale(.45) rotate(-12deg)`; im.style.opacity = ".4"; }));
setTimeout(() => { im.remove(); if (api.alive()) done(); }, 620);
}
function popPic(api, id, cls, ms) {
const sc = api.scene(); if (!sc) return null;
const d = document.createElement("div");
d.className = cls; d.innerHTML = `<img src="${api.pic(id)}" alt="">`;
sc.appendChild(d);
if (ms) setTimeout(() => d.remove(), ms);
return d;
}
function head(api, task, frame) {
const p = api.panel;
p.innerHTML = `<div class="q2-task">${api.esc(api.g(task || ""))}</div>
      ${frame && !api.micOK() ? `<button class="q2avoda-frame" type="button"><b dir="rtl">${api.esc(api.he(frame))} …</b><span>${api.esc(api.tr(frame))} … · ${api.esc(api.g(frame.ru))}</span></button>` : ""}
      <div class="q2-hint" id="q2Hint"></div>`;
const fb = p.querySelector(".q2avoda-frame");
if (fb) fb.onclick = () => api.speak(frame);
}
function micRow(api, label, onAlts) {
if (!api.micOK()) return;
api.panel.appendChild(api.micBtn(label || "Нажми и скажи", onAlts));
api.noSpeakLink();
}
function hintBtn(api, frame, reveal) {
if (!api.micOK()) return;
let level = 0;
const hb = document.createElement("button");
hb.className = "q2-hintbtn"; hb.type = "button"; hb.textContent = "💡 Подсказка";
hb.onclick = () => {
level++;
if (level === 1 && frame) {
const show = frame.show ? api.g(frame.show) : api.he(frame) + " …", trs = frame.trShow ? api.g(frame.trShow) : api.tr(frame) + " …";
api.hint(`Начни так: ⁨${show}⁩ (${trs})`);
api.speak(frame);
hb.textContent = "💡 Ещё подсказка";
} else { reveal(); hb.remove(); api.hint("Послушай (нажми) — и скажи сам" + api.g("{m:}{f:а}") + " 🎤"); }
};
api.panel.appendChild(hb);
}
function tiles(api, items, opts) {
const box = document.createElement("div");
box.className = "q2avoda-tiles" + (api.micOK() ? " quiet" : ""); box.style.setProperty("--n", items.length);
box.innerHTML = items.map(it => `<button class="q2avoda-tile" type="button" data-id="${api.esc(it.id)}"><img src="${api.pic(it.pic || it.icon)}" alt=""><b dir="rtl">${api.esc(api.he(it))}</b>${opts && opts.ru ? `<span>${api.esc(api.g(it.ru))}</span>` : ""}</button>`).join("");
api.panel.appendChild(box);
return box;
}
const tileOf = (box, id) => box.querySelector(`[data-id="${id}"]`);
function openTile(box, el) { box.querySelectorAll(".q2avoda-tile").forEach(x => x.classList.toggle("open", x === el)); }
function shake(el) { if (!el) return; el.classList.remove("bad"); void el.offsetWidth; el.classList.add("bad"); }
function answers(api, list, onOk, frame) {
const mic = api.micOK();
const box = document.createElement("div"); box.className = "q2-chips";
if (!mic && list.length > 2) api.root.classList.add("q2-filling");
let locked = false;
const pick = (ans) => {
if (locked || !api.alive()) return;
if (ans.ok === false) {
if (ans.soft) { api.npcAct("happy", 900); api.hint(api.g(ans.why || "Попробуй другой ответ 🙂"), true); }
else { api.mistake(); api.hint(api.g(ans.why || "Не совсем — подумай ещё 🙂"), true); }
return;
}
locked = true;
api.panel.querySelectorAll("button").forEach(b => b.disabled = true);
api.hint("✓ " + api.he(ans));
onOk(ans);
};
list.filter(a => !mic || a.ok !== false).forEach(ans => {
const c = document.createElement("button");
c.className = "q2-chip"; c.type = "button";
c.innerHTML = `<b dir="rtl">${api.esc(api.he(ans))}</b><span>${api.esc(api.tr(ans))} · ${api.esc(api.g(ans.ru))}</span>`;
c.onclick = () => { api.speak(ans); if (!api.micOK()) pick(ans); };
box.appendChild(c);
});
api.panel.appendChild(box);
if (mic) { box.hidden = true; hintBtn(api, frame, () => { box.hidden = false; if (box.children.length > 2) api.root.classList.add("q2-filling"); }); }
micRow(api, "Нажми и скажи", alts => {
const hits = list.filter(a => api.matches(alts, a));
const good = hits.filter(a => a.ok !== false);
const score = (a) => Math.max(...alts.map(x => {
const A = api.heNorm(x);
return Math.max(...[api.he(a)].concat((a.also || []).map(api.g)).map(f => { const F = api.heNorm(f); return F.length >= 3 && A.includes(F) ? 1 : api.heSim(A, F); }));
}));
if (hits.length > 1) { hits.sort((x, y) => score(y) - score(x)); if (score(hits[0]) - score(hits[1]) >= 0.08) hits.length = 1; }
if (hits.length === 1) pick(hits[0]);
else if (good.length === 1 && hits.length > 1 && hits.every(a => a === good[0] || a.soft)) pick(good[0]);
else if (hits.length > 1) api.hint("Скажи только один вариант 🙂", true);
else { api.voiceMiss(); api.hint(`Я услышал «${alts[0] || "…"}». ${box.hidden ? "Нажми «💡 Подсказка»" : "Нажми на фразу — послушай"} — и скажи ещё раз`, true); }
});
}
function bestJob(api, alts, jobs) {
let best = null, bs = 0, second = 0;
jobs.forEach(j => {
const forms = [api.he(j)].concat((j.also || []).map(api.g)).map(x => api.heNorm(x)).filter(Boolean);
let s = 0;
alts.forEach(a => {
const A = api.heNorm(a), W = A.split(" ");
forms.forEach(F => {
if (F.length >= 3 && A.includes(F)) s = Math.max(s, 1);
const n = F.split(" ").length;
for (let i = 0; i + n <= W.length; i++) {
const w = W.slice(i, i + n).join(" ");
s = Math.max(s, api.heSim(w, F), api.heSim(w.replace(/^[ובהל]/, ""), F));
}
});
});
if (s > bs) { second = bs; bs = s; best = j; } else if (s > second) second = s;
});
if (bs < 0.75) return null;
return bs - second >= 0.1 ? best : "both";
}
function mentions(api, alts, it) {
const forms = [api.he(it)].concat((it.also || []).map(api.g)).map(x => api.heNorm(x)).filter(Boolean);
return alts.some(a => {
const A = api.heNorm(a), W = A.split(" ");
return forms.some(F => {
if (F.length >= 2 && (" " + A + " ").includes(" " + F + " ")) return true;
if (F.length >= 4 && A.includes(F)) return true;
const n = F.split(" ").length;
for (let i = 0; i + n <= W.length; i++) if (api.heSim(W.slice(i, i + n).join(" ").replace(/^[ובהל]/, ""), F) >= 0.75 && F.length >= 3) return true;
return false;
});
});
}
const UNITS = { "אחת": 1, "אחד": 1, "שתיים": 2, "שתים": 2, "שניים": 2, "שתי": 2, "שלוש": 3, "שלושה": 3, "ארבע": 4, "ארבעה": 4,
"חמש": 5, "חמישה": 5, "חמשה": 5, "שש": 6, "שישה": 6, "ששה": 6, "שבע": 7, "שבעה": 7, "שמונה": 8, "תשע": 9, "תשעה": 9 };
const TENS = { "עשרים": 20, "שלושים": 30, "ארבעים": 40, "חמישים": 50, "שישים": 60, "שבעים": 70, "שמונים": 80, "תשעים": 90 };
function parseAge(api, alt) {
const d = String(alt).match(/\d{1,3}/);
if (d) return +d[0];
const norm = (o) => { const m = {}; Object.keys(o).forEach(k => { m[api.heNorm(k)] = o[k]; }); return m; };
const U = norm(UNITS), T = norm(TENS), TEN = [api.heNorm("עשר"), api.heNorm("עשרה")];
const W = api.heNorm(alt).replace(/־/g, " ").split(" ").map(w => w.replace(/^ו(?=.)/, ""));
let n = 0;
for (let i = 0; i < W.length; i++) {
const w = W[i];
if (T[w]) n += T[w];
else if (U[w] && TEN.includes(W[i + 1])) { n += 10 + U[w]; i++; }
else if (U[w]) n += U[w];
else if (TEN.includes(w)) n += 10;
}
return n;
}
function parseName(alt) {
const t = String(alt).replace(/[֑-ׇ]/g, "").replace(/[.,!?]/g, " ").replace(/\s+/g, " ").trim();
const m = t.match(/(?:קוראים לי|קורים לי|קוראין לי|השם שלי|שמי|אני)\s+(.+)$/);
let nm = "";
if (m) nm = m[1].replace(/^(זה|הוא|היא)\s+/, "").split(" ").slice(0, 2).join(" ").trim();
else if (t && t.split(" ").length <= 2 && !/^(קוראים|קורים|שמי|השם|אני|שלום|כן|לא)( |$)/.test(t)) nm = t;
return /[א-תA-Za-zА-Яа-яЁё]/.test(nm) ? nm : "";
}
Q2_STEPS.avoda_jobs = function (api) {
S = fresh(api.Q);
const st = api.st, Q = api.Q, jobs = Q.jobs || [];
const sc = api.scene();
sc.querySelectorAll(".q2avoda-cv, .q2avoda-cards, .q2avoda-pop, .q2avoda-gift").forEach(x => x.remove());
const box0 = document.getElementById("q2Npc"); if (box0) box0.style.display = "none";
say(api, st.line, Q.friend);
const cards = document.createElement("div"); cards.className = "q2avoda-cards";
cards.innerHTML = jobs.map((j, i) => `<button class="q2avoda-card" type="button" data-id="${j.id}" aria-label="${api.esc(j.ru)}"
      style="left:${j.card[0]}%;top:${j.card[1]}%;--r:${j.card[2] || 0}deg;--d:${i * 0.35}s"></button>`).join("");
sc.appendChild(cards);
api.root.classList.add("q2-filling");
head(api, api.micOK() ? "Где хочешь работать? Скажи 🎤" : "Где хочешь работать? Нажми", st.frame);
const tb = tiles(api, jobs);
let locked = false;
const mark = (j) => {
openTile(tb, tileOf(tb, j.id));
cards.querySelectorAll(".q2avoda-card").forEach(c => c.classList.toggle("on", c.dataset.id === j.id));
};
const choose = (j) => {
if (locked || !api.alive()) return;
locked = true; S.job = j;
api.panel.querySelectorAll("button").forEach(b => b.disabled = true);
mark(j); tileOf(tb, j.id).classList.add("used");
const c = cards.querySelector(`[data-id="${j.id}"]`); if (c) { c.classList.remove("on"); c.classList.add("pick"); }
api.good(10); sound("right"); buzz("success");
api.hint("✓ " + api.he(j.say));
api.word({ he: j.he, tr: j.tr, ru: j.ru });
if (st.word) api.word(st.word);
later(api, 700, () => say(api, st.after, Q.friend));
later(api, 700 + lineMs(api, st.after), () => {
cards.remove();
setBg(api, j.bg, true);
setNpc(api, j, true);
Q.seller = j.who;
const sb = document.getElementById("q2Say"); if (sb) sb.hidden = true;
api.next(900);
});
};
const tap = (j) => {
if (locked) return;
api.speak(j.say); mark(j);
if (api.micOK()) api.hint(`${api.tr(j.say)} — скажи 🎤`);
else choose(j);
};
tb.querySelectorAll(".q2avoda-tile").forEach(b => b.onclick = () => tap(jobs.find(j => j.id === b.dataset.id)));
cards.querySelectorAll(".q2avoda-card").forEach(b => b.onclick = () => tap(jobs.find(j => j.id === b.dataset.id)));
hintBtn(api, st.frame, () => tb.classList.remove("quiet"));
micRow(api, "Нажми и скажи", alts => {
const j = bestJob(api, alts, jobs);
if (j === "both") api.hint("Выбери что-то одно 🙂", true);
else if (j) choose(j);
else { api.voiceMiss(); api.hint(`Я услышал «${alts[0] || "…"}». Нажми на карточку — послушай — и скажи`, true); }
});
};
Q2_STEPS.avoda_say = function (api) {
const st = api.st;
interview(api);
say(api, pj(st.line));
head(api, st.task);
answers(api, pj(st.answers), (ans) => {
api.good(10);
if (st.id === "hello") {
popPic(api, "handshake", "q2avoda-pop", 1500);
sound("pop"); buzz("light");
later(api, 900, () => { S.cvOn = true; renderCv(api); });
} else if (st.id === "from") cvAdd(api, "from", ans);
else if (st.id === "why" && ans.pic) cvAdd(api, "sk", ans.pic);
later(api, 1000, () => say(api, st.reply));
api.next(1000 + lineMs(api, st.reply));
}, st.frame);
};
Q2_STEPS.avoda_name = function (api) {
const st = api.st;
interview(api);
say(api, st.line);
head(api, st.task, st.frame);
const pname = (typeof profile !== "undefined" && profile && profile.name) ? String(profile.name).trim() : "";
let locked = false;
const ok = (name) => {
if (locked || !api.alive()) return;
locked = true;
api.panel.querySelectorAll("button").forEach(b => b.disabled = true);
api.good(10);
cvAdd(api, "name", name);
api.hint(`✓ ${api.he(st.frame)} ${name}`);
later(api, 700, () => say(api, st.reply));
api.next(700 + lineMs(api, st.reply) + 300);
};
const chips = document.createElement("div"); chips.className = "q2-chips";
const c = document.createElement("button"); c.className = "q2-chip"; c.type = "button";
c.innerHTML = `<b dir="rtl">${api.esc(api.he(st.frame))} ${api.esc(pname || "…")}</b><span>${api.esc(api.tr(st.frame))} ${api.esc(pname || "…")} · ${api.esc(api.g(st.frame.ru)).replace(/…$/, "")} ${api.esc(pname || "…")}</span>`;
c.onclick = () => { api.speak(st.frame); if (!api.micOK()) ok(pname || "—"); };
chips.appendChild(c); api.panel.appendChild(chips);
if (api.micOK()) { chips.hidden = true; hintBtn(api, st.frame, () => { chips.hidden = false; }); }
micRow(api, "Нажми и скажи", alts => {
const nm = alts.map(parseName).find(Boolean);
if (nm) ok(nm);
else if (alts.some(a => /קוראים לי|שמי/.test(a))) api.hint("А имя? 🙂 Скажи целиком: " + api.he(st.frame) + " …", true);
else { api.voiceMiss(); api.hint(`Я услышал «${alts[0] || "…"}». Скажи целиком: «${api.he(st.frame)} …» и своё имя`, true); }
});
};
Q2_STEPS.avoda_age = function (api) {
const st = api.st;
interview(api);
if (!api.micOK()) api.root.classList.add("q2-filling");
say(api, st.line);
head(api, st.task, st.frame);
let locked = false;
const ok = (n) => {
if (locked || !api.alive()) return;
locked = true;
api.panel.querySelectorAll("button").forEach(b => b.disabled = true);
api.good(10);
cvAdd(api, "age", n);
api.hint("✓ " + n);
later(api, 700, () => say(api, st.reply));
api.next(700 + lineMs(api, st.reply) + 300);
};
const box = document.createElement("div"); box.className = "q2avoda-ages";
box.innerHTML = st.ages.map((a, i) => `<button class="q2avoda-age" type="button" data-i="${i}"><b>${a.n}</b><span dir="rtl">${api.esc(api.he(a).split(" ").slice(2).join(" ").replace(/\.$/, ""))}</span></button>`).join("");
api.panel.appendChild(box);
box.querySelectorAll(".q2avoda-age").forEach(b => b.onclick = () => {
const a = st.ages[+b.dataset.i];
api.speak(a);
box.querySelectorAll(".q2avoda-age").forEach(x => x.classList.toggle("open", x === b));
if (api.micOK()) api.hint(`«${api.he(a)}» — ${api.tr(a)}. Скажи свой возраст 🎤`);
else ok(a.n);
});
if (api.micOK()) { box.hidden = true; hintBtn(api, st.frame, () => { box.hidden = false; api.root.classList.add("q2-filling"); }); }
micRow(api, "Нажми и скажи", alts => {
const n =alts.map(a => parseAge(api, a)).find(x => x > 0);
if (n >= 10 && n <= 99) ok(n);
else if (n) api.hint(`${n}? 😄 Скажи свой настоящий возраст`, true);
else { api.voiceMiss(); api.hint(`Я услышал «${alts[0] || "…"}». Скажи: ${api.he(st.frame)} + число`, true); }
});
};
Q2_STEPS.avoda_skills = function (api) {
const st = api.st;
const s = interview(api);
api.root.classList.add("q2-filling");
say(api, st.line);
const items = [pj(st.jobSkill)].filter(Boolean).concat(st.items);
head(api, st.task, st.frame);
const tb = tiles(api, items, { ru: true });
const got = new Set(items.filter(it => s.skills.includes(it.pic)).map(it => it.id));
got.forEach(id => tileOf(tb, id).classList.add("used"));
let locked = false;
let showDone = null;
const finishSkills = () => {
if (locked) return true;
if (got.size < (st.min || 1)) { api.hint(`Назови хотя бы ${st.min || 1} — что ты умеешь`, true); return false; }
locked = true;
api.panel.querySelectorAll("button").forEach(b => b.disabled = true);
api.hint("✓ " + api.he(st.done));
later(api, 500, () => say(api, st.reply));
api.next(500 + lineMs(api, st.reply) + 300);
return true;
};
const add = (it) => {
if (got.has(it.id) || locked) return false;
got.add(it.id);
if (got.size >= (st.min || 1) && typeof showDone === "function") showDone();
const t = tileOf(tb, it.id); t.classList.add("used");
api.good(5); api.word(it);
fly(api, t, "sk", it.pic, () => { cvAdd(api, "sk", it.pic); if (got.size === items.length) later(api, 400, finishSkills); });
return true;
};
tb.querySelectorAll(".q2avoda-tile").forEach(b => b.onclick = () => {
const it = items.find(x => x.id === b.dataset.id);
api.speak(it); openTile(tb, b);
if (api.micOK()) api.hint(`«${api.he(st.frame)} ${api.he(it)}» — скажи 🎤`);
else if (add(it)) api.hint(`✓ ${api.he(it)} — ${api.g(it.ru)}`);
});
const row = document.createElement("div"); row.className = "q2-row";
const dc = document.createElement("button"); dc.className = "q2-chip q2-done"; dc.type = "button";
dc.innerHTML = `<b dir="rtl">${api.esc(api.he(st.done))}</b><span>${api.esc(api.tr(st.done))} · ${api.esc(api.g(st.done.ru))}</span>`;
dc.onclick = () => { api.speak(st.done); if (!api.micOK()) finishSkills(); };
row.appendChild(dc); api.panel.appendChild(row);
showDone = () => { row.hidden = false; };
if (api.micOK() && got.size < (st.min || 1)) row.hidden = true;
hintBtn(api, st.frame, () => tb.classList.remove("quiet"));
micRow(api, "Нажми и скажи", alts => {
const named = api.namedItems(alts, items).filter(add);
if (api.matches(alts, st.done)) { if (finishSkills()) return; if (!named.length) return; }
if (named.length) api.hint("✓ " + named.map(api.he).join(", ") + ` — ещё? Или: ${api.he(st.done)}`);
else { api.voiceMiss(); api.hint(`Я услышал «${alts[0] || "…"}». Нажми на картинку — послушай — и скажи`, true); }
});
};
Q2_STEPS.avoda_show = function (api) {
const st = api.st;
const s = interview(api);
api.root.classList.add("q2-filling");
const byId = (id) => st.items.find(it => it.id === id);
const jobItem = pj(st.jobItem) || "portfolio";
if (!st._req) {
st._req = [jobItem, "pen"];
const others = ["diploma", "portfolio", "photos"].filter(x => x !== jobItem).slice(0, 2);
const bag = [jobItem, "pen"].concat(others);
for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; }
st._bag = bag; st._i = 0;
}
if (st._i >= st._req.length) { api.next(300); return; }
const bagItems = st._bag.map(byId);
const cur = () => byId(st._req[st._i]);
say(api, cur().ask);
head(api, st.task, st.frame);
const tb = tiles(api, bagItems);
st._req.slice(0, st._i).forEach(id => tileOf(tb, id).classList.add("gone"));
let busy = false;
const give = (it) => {
if (busy || !api.alive()) return;
busy = true;
const t = tileOf(tb, it.id);
api.good(10); api.word(it);
api.hint("✓ " + api.he(it.say));
fly(api, t, "att", it.pic, () => {
cvAdd(api, "att", it.pic);
st._i++;
if (st._i < st._req.length) {
say(api, st.reply);
later(api, lineMs(api, st.reply), () => { busy = false; tb.querySelectorAll(".q2avoda-tile").forEach(x => x.classList.remove("open", "bad")); say(api, cur().ask); api.hint(""); });
} else {
api.panel.querySelectorAll("button").forEach(b => b.disabled = true);
say(api, st.replyEnd);
api.next(lineMs(api, st.replyEnd) + 300);
}
});
t.classList.add("gone");
};
const wrong = (it) => {
api.mistake(); shake(tileOf(tb, it.id));
api.hint(`Это ${api.he(it)} (${api.g(it.ru)}). Послушай вопрос ещё раз — нажми на него сверху 👆`, true);
};
tb.querySelectorAll(".q2avoda-tile").forEach(b => b.onclick = () => {
if (busy || b.classList.contains("gone")) return;
const it = byId(b.dataset.id);
tb.querySelectorAll(".q2avoda-tile").forEach(x => x.classList.remove("bad"));
if (api.micOK()) { api.speak(it); openTile(tb, b); api.hint(`«${api.he(it)}» — ${api.tr(it)}. Это то, что просят? Тогда скажи 🎤`); }
else if (it.id === cur().id) give(it);
else wrong(it);
});
hintBtn(api, st.frame, () => tb.classList.remove("quiet"));
micRow(api, "Нажми и скажи", alts => {
if (busy) return;
const want = cur();
const hits = bagItems.filter(it => !tileOf(tb, it.id).classList.contains("gone") && mentions(api, alts, it));
if (hits.includes(want)) give(want);
else if (hits.length) wrong(hits[0]);
else { api.voiceMiss(); api.hint(`Я услышал «${alts[0] || "…"}». Нажми на вещь — послушай — и скажи`, true); }
});
};
Q2_STEPS.avoda_hired = function (api) {
const st = api.st;
interview(api);
const ask = () => {
say(api, st.line);
head(api, st.task);
answers(api, st.answers, () => {
api.good(10);
if (st.word) api.word(st.word);
const gift = pj(st.gift);
if (!gift || !gift.line) { api.next(1200); return; }
later(api, 700, () => {
say(api, gift.line);
popPic(api, gift.pic, "q2avoda-gift");
sound("right"); buzz("success");
if (gift.word) api.word(gift.word);
});
api.next(700 + lineMs(api, gift.line) + 900);
}, st.frame);
};
if (st._stamped) { ask(); return; }
const sb = document.getElementById("q2Say"); if (sb) sb.hidden = true;
api.panel.innerHTML = `<div class="q2-wait">Думает… 🤔</div>`;
const box = document.getElementById("q2Npc");
let cloud = null;
if (box) { cloud = document.createElement("img"); cloud.className = "q2avoda-think"; cloud.src = api.pic("thinking"); cloud.alt = ""; box.appendChild(cloud); }
later(api, 1900, () => {
if (cloud) cloud.remove();
st._stamped = true;
S.hired = true; S.flash = "stamp"; renderCv(api);
sound("right"); buzz("success");
api.npcAct("happy", 1600);
later(api, 500, ask);
});
setTimeout(() => { if (cloud && cloud.isConnected && !api.alive()) cloud.remove(); }, 2000);
};
const tapi = () => ({ he: (x) => g(x.he), g: (x) => g(x), heNorm: (x) => heNorm(x), heSim: (a, b) => heSim(a, b) });
window.q2avodaTest = { age: (a) => parseAge(tapi(), a), name: parseName, job: (alts, jobs) => { const j = bestJob(tapi(), alts, jobs); return j && j.id || j; }, mentions: (alts, it) => mentions(tapi(), alts, it) };
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== games.js ===== */
try {
(function () {
const ICON = (k, s) => (window.placeItemIcon ? window.placeItemIcon(k, s || 56) : "") || "";
const esc = (t) => String(t == null ? "" : t);
const heTxt = (x) => `<span class="he" dir="rtl">${g(x.he)}</span>${x.tr ? `<span class="tr">${g(x.tr)}</span>` : ""}`;
function open(cls, title) {
const wrap = document.querySelector(".st-wrap");
const el = document.createElement("div");
el.className = "gm " + cls;
el.innerHTML = `<div class="gm-top"><span class="gm-title">${title || ""}</span><span class="gm-fire" id="gmFire"></span></div><div class="gm-body"></div><div class="gm-tip" hidden></div>`;
wrap.appendChild(el);
requestAnimationFrame(() => el.classList.add("in"));
fire();
return el;
}
function fire() { const f = document.getElementById("gmFire"); if (f) f.textContent = qCombo ? `🔥 ${qCombo}` : ""; }
function right(el, txt) {
const before = fireLevel(qCombo); qCombo++; const lvl = fireLevel(qCombo);
qPoints += FIRE[lvl].points; updateQuestFire(true);
if (lvl > before) setTimeout(() => showMilestone(lvl), 400);
playSound("right"); vibrate("success"); fire();
tip(el, txt || "", true);
}
function wrong(el, hint, target) {
qMistakes++;
if (qCombo >= 5) showToast(`Серия из ${qCombo} прервалась — начнём новую!`);
qCombo = 0; updateQuestFire(false); fire();
playSound("wrong"); vibrate("error");
if (target) { target.classList.remove("gm-no"); void target.offsetWidth; target.classList.add("gm-no"); }
tip(el, "💡 " + (hint || "Не то. Попробуй ещё!"));
}
function tip(el, html, good) {
const t = el.querySelector(".gm-tip");
if (!html) { t.hidden = true; return; }
t.innerHTML = html; t.hidden = false; t.classList.toggle("good", !!good);
clearTimeout(t._h); t._h = setTimeout(() => { t.hidden = true; }, good ? 1600 : 4200);
}
function finish(el, token, text) {
setTimeout(() => {
if (token !== stageToken) return;
el.classList.add("out");
setTimeout(() => el.remove(), 450);
stage.hide();
if (text) friendSays(g(text));
document.getElementById("qOpts").innerHTML = "";
qStep++;
setTimeout(() => { if (token === stageToken) { stage.hide(); showQuestStep(); } }, text ? 2400 : 500);
}, 900);
}
function line(who, x, cls, hideRu) {
const id = "gl" + Math.floor(Math.random() * 1e6);
const he = g(x.he);
const say = `<button class="gm-tool" onclick="event.stopPropagation();speak(${JSON.stringify(he).replace(/"/g, "&quot;")})">${SPK} Ещё раз</button>`;
const ruBtn = x.ru && hideRu ? `<button class="gm-tool" onclick="event.stopPropagation();document.getElementById('${id}').hidden=false;this.remove()">Перевод</button>` : "";
return `<div class="gm-line ${cls || ""}">${who ? `<b class="gm-who">${who}</b>` : ""}<div class="he" dir="rtl">${he}</div>${x.tr ? `<div class="tr">${g(x.tr)}</div>` : ""}
      ${x.ru ? `<div class="ru q-ru-line" id="${id}"${hideRu ? " hidden" : ""}>${g(x.ru)}</div>` : ""}
      <div class="gm-tools">${say}${ruBtn}</div></div>`;
}
function shekels(n) { const a = n % 10, b = n % 100; return n + (a === 1 && b !== 11 ? " шекель" : a >= 2 && a <= 4 && (b < 12 || b > 14) ? " шекеля" : " шекелей"); }
function dragKit(root, onDrop) {
let sel = null, ghost = null, start = null, moved = false;
root.addEventListener("pointerdown", (e) => {
const it = e.target.closest("[data-drag]");
if (!it || it.classList.contains("used")) return;
e.preventDefault();
start = { x: e.clientX, y: e.clientY, it }; moved = false;
try { root.setPointerCapture(e.pointerId); } catch (er) {}
});
root.addEventListener("pointermove", (e) => {
if (!start) return;
if (!moved && Math.hypot(e.clientX - start.x, e.clientY - start.y) < 8) return;
if (!moved) {
moved = true;
ghost = start.it.cloneNode(true); ghost.classList.add("gm-ghost");
const r = start.it.getBoundingClientRect(); ghost.style.width = r.width + "px"; ghost.style.height = r.height + "px";
document.body.appendChild(ghost); start.it.classList.add("lift");
}
ghost.style.left = e.clientX + "px"; ghost.style.top = e.clientY + "px";
root.querySelectorAll(".gm-hover").forEach(x => x.classList.remove("gm-hover"));
const t = dropAt(e.clientX, e.clientY); if (t) t.classList.add("gm-hover");
});
const end = (e) => {
if (!start) return;
const it = start.it; start.it.classList.remove("lift");
root.querySelectorAll(".gm-hover").forEach(x => x.classList.remove("gm-hover"));
if (moved) {
if (ghost) ghost.remove(); ghost = null;
const t = dropAt(e.clientX, e.clientY);
if (t) onDrop(it, t);
}
start = null;
};
root.addEventListener("pointerup", end); root.addEventListener("pointercancel", (e) => { if (ghost) ghost.remove(); ghost = null; start = null; });
root.addEventListener("click", (e) => {
const it = e.target.closest("[data-drag]");
if (it && !it.classList.contains("used")) {
root.querySelectorAll("[data-drag].sel").forEach(x => x.classList.remove("sel"));
sel = it; it.classList.add("sel"); root.classList.add("has-sel");
return;
}
const t = e.target.closest("[data-drop]");
if (t && sel) { const it = sel; sel.classList.remove("sel"); sel = null; root.classList.remove("has-sel"); onDrop(it, t); }
});
function dropAt(x, y) {
if (ghost) ghost.style.display = "none";
const el = document.elementFromPoint(x, y);
if (ghost) ghost.style.display = "";
return el && el.closest("[data-drop]") && root.contains(el.closest("[data-drop]")) ? el.closest("[data-drop]") : null;
}
}
const GAMES = {};
GAMES.wrap = (c, el, token) => {
const B = el.querySelector(".gm-body");
let k = 0;
B.innerHTML = `<div class="wr-ticket"><div class="wr-ticket-h">🧾 הַזְמָנָה · заказ</div>${c.order.map((o, i) => `<div class="wr-row" data-i="${i}">${heTxt(o)}</div>`).join("")}</div>
      <div class="wr-board"><div class="wr-wrap" data-drop="wrap"><div class="wr-base"></div><div class="wr-fill"></div></div></div>
      <div class="wr-bowls">${c.bowls.map(b => `<div class="wr-bowl" data-drag="${b.id}"><span class="wr-e">${b.e}</span></div>`).join("")}</div>
      <div class="gm-how">Тащи пальцем из мисок в лаваш — по порядку из чека</div>`;
const mark = () => B.querySelectorAll(".wr-row").forEach((r, i) => { r.classList.toggle("now", i === k); r.classList.toggle("done", i < k); });
mark();
tip(el, "Продавец: «Сделай сам, я занят!» 😅 Читай чек на иврите", true);
dragKit(B, (it, t) => {
if (token !== stageToken) return;
const need = c.order[k];
if (it.dataset.drag === need.id) {
const b = c.bowls.find(x => x.id === need.id);
if (need.id === "lafa" || need.id === "pita") B.querySelector(".wr-base").className = "wr-base " + need.id;
else B.querySelector(".wr-fill").insertAdjacentHTML("beforeend", Array.from({ length: 5 }, () => `<i style="left:${18 + Math.random() * 60}%;top:${18 + Math.random() * 60}%;transform:rotate(${Math.random() * 360}deg)">${b.e}</i>`).join(""));
speak(g(need.he));
right(el, `✓ ${g(need.he)}`);
addToTray([need.id], true);
k++; mark();
if (k >= c.order.length) { B.querySelector(".wr-wrap").classList.add("rolled"); finish(el, token, c.done); }
} else wrong(el, `Сейчас нужно: <b dir="rtl">${g(need.he)}</b> — найди эту миску`, it);
});
};
GAMES.plan = (c, el, token) => {
const B = el.querySelector(".gm-body");
let k = 0;
B.innerHTML = `<div class="pl2-say"></div>
      <div class="pl2-plan">${c.rooms.map(r => `<div class="pl2-room r-${r.id}" data-drop="${r.id}"><span class="pl2-name">${heTxt(r)}</span><div class="pl2-in"></div></div>`).join("")}</div>
      <div class="pl2-tray">${c.items.map(x => `<div class="pl2-item" data-drag="${x.id}">${ICON(x.id, 46)}</div>`).join("")}</div>
      <div class="gm-how">Тащи мебель в нужную комнату</div>`;
const ask = () => { const s = c.steps[k]; B.querySelector(".pl2-say").innerHTML = line(friendName(), s, "", true); speak(g(s.he)); };
ask();
dragKit(B, (it, t) => {
if (token !== stageToken) return;
const s = c.steps[k];
if (it.dataset.drag === s.item && t.dataset.drop === s.room) {
it.classList.add("used");
t.querySelector(".pl2-in").insertAdjacentHTML("beforeend", `<span class="pl2-put">${ICON(s.item, 40)}</span>`);
right(el, "✓ Отлично!");
addToTray([s.item], true);
k++;
if (k >= c.steps.length) finish(el, token, c.done); else setTimeout(() => { if (token === stageToken) ask(); }, 900);
} else if (it.dataset.drag !== s.item) wrong(el, `Это не то. Послушай ещё: <b dir="rtl">${g(s.he)}</b>`, it);
else wrong(el, "Предмет верный, а комната — нет. Посмотри на подписи комнат!", t);
});
};
GAMES.shelf = (c, el, token) => {
const B = el.querySelector(".gm-body");
const got = []; let sum = 0;
B.innerHTML = `<div class="sh-list">📝 ${c.list.map(x => `<span class="sh-need" data-id="${x.id}">${x.e} ${x.ru}</span>`).join("")}</div>
      <div class="sh-shelf">${shuffle([...c.products]).map(p => `<button class="sh-box" data-id="${p.id}"><span class="sh-lbl" dir="rtl">${g(p.he)}</span><span class="sh-price">${p.price} ₪</span></button>`).join("")}</div>
      <div class="sh-calc"><span>🧮</span><b id="shSum">0 ₪</b><small id="shN">0 из ${c.list.length}</small></div>
      <div class="gm-how">На коробках только иврит — читай! Список у Давида по-русски</div>`;
B.querySelectorAll(".sh-box").forEach(b => b.onclick = () => {
if (token !== stageToken || b.disabled) return;
const p = c.products.find(x => x.id === b.dataset.id), need = c.list.find(x => x.id === p.id);
if (need && !got.includes(p.id)) {
got.push(p.id); b.disabled = true; b.classList.add("in-cart");
sum += p.price;
B.querySelector("#shSum").textContent = sum + " ₪";
B.querySelector("#shN").textContent = `${got.length} из ${c.list.length}`;
B.querySelector(`.sh-need[data-id="${p.id}"]`).classList.add("got");
speak(g(p.he)); right(el, `✓ ${g(p.he)} — ${need.ru}`);
addToTray([p.id], true);
if (got.length === c.list.length) finish(el, token, g(c.done).replace("{sum}", sum));
} else wrong(el, `На коробке написано <b dir="rtl">${g(p.he)}</b>${p.ru ? ` — это «${p.ru}»` : ""}. Этого нет в списке.`, b);
});
};
GAMES.notepad = (c, el, token) => {
const B = el.querySelector(".gm-body");
B.innerHTML = `${c.mine ? `<div class="np-mine"><span>Мы заказали:</span>${c.mine.map(k => `<i>${ICON(k, 40)}</i>`).join("")}</div>` : ""}
      <div class="np-pad"><div class="np-rings">${"<b></b>".repeat(9)}</div><div class="np-h">${g(c.head || "הַזְמָנָה")}</div>
      ${c.lines.map((x, i) => `<div class="np-line" data-i="${i}"><span dir="rtl">${g(x.he)}</span>${x.price != null ? `<em>${x.price} ₪</em>` : ""}</div>`).join("")}</div>
      <div class="np-bar"><button class="gm-btn ghost" id="npAgain">${SPK} Послушать ещё</button></div>
      <div class="gm-how">${g(c.task || "Зачеркни пальцем строчку с ошибкой")}</div>`;
const read = () => speak(g(c.say));
setTimeout(() => { if (token === stageToken) { read(); tip(el, `🗣️ ${stage.hostName || "Официантка"} читает заказ… Слушай!`, true); } }, 600);
B.querySelector("#npAgain").onclick = read;
let done = false, sx = null;
const tryLine = (ln) => {
if (done || token !== stageToken) return;
const x = c.lines[+ln.dataset.i];
if (x.bad) { done = true; ln.classList.add("struck"); right(el, g("✓ Поймал{m:}{f:а}!")); finish(el, token, c.done); }
else wrong(el, x.hint || c.hint || "Эта строчка правильная. Послушай ещё!", ln);
};
B.querySelectorAll(".np-line").forEach(ln => {
ln.addEventListener("pointerdown", (e) => { sx = e.clientX; });
ln.addEventListener("pointerup", (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 30) tryLine(ln); sx = null; });
ln.addEventListener("click", () => tryLine(ln));
});
};
const NUM = { 5: ["חֲמִישָּׁה", "хамиша"], 8: ["שְׁמוֹנָה", "шмона"], 10: ["עֲשָׂרָה", "асара"], 12: ["שְׁנֵים עָשָׂר", "шнейм асар"], 15: ["חֲמִישָּׁה עָשָׂר", "хамиша асар"], 18: ["שְׁמוֹנָה עָשָׂר", "шмона асар"], 20: ["עֶשְׂרִים", "эсрим"], 25: ["עֶשְׂרִים וַחֲמִישָּׁה", "эсрим ва-хамиша"], 30: ["שְׁלוֹשִׁים", "шлошим"] };
GAMES.haggle = (c, el, token) => {
const B = el.querySelector(".gm-body");
let wallet = c.wallet, i = 0; const got = [];
B.innerHTML = `<div class="hg-head"><div class="hg-list">${c.need.map(x => `<span class="hg-need" data-id="${x.id}" dir="rtl">${g(x.he)}</span>`).join("")}</div>
      <div class="hg-wallet">👛 <b id="hgW">${wallet}</b> ₪</div></div>
      <div class="hg-stage"><button class="hg-nav l" id="hgL">‹</button><div class="hg-card" id="hgCard"></div><button class="hg-nav r" id="hgR">›</button></div>
      <div class="hg-deal" id="hgDeal"></div>
      <div class="gm-how">Листай прилавки ‹ › · у нужного — торгуйся! Денег на всё по полной цене не хватит</div>`;
const card = B.querySelector("#hgCard"), deal = B.querySelector("#hgDeal");
const show = () => {
const s = c.stalls[i];
const bought = got.includes(s.id);
card.className = "hg-card c" + (i % 4);
card.innerHTML = `<div class="hg-awn"></div><div class="hg-fruit">${ICON(s.id, 110)}</div><div class="hg-name">${heTxt(s)}</div>
        <div class="hg-sign">${s.price} ₪</div>${bought ? `<div class="hg-sold">✓ куплено</div>` : ""}`;
const need = c.need.find(x => x.id === s.id);
if (!need || bought) { deal.innerHTML = need ? "" : `<div class="hg-skip">Этого нет в списке — листай дальше</div>`; return; }
const steps = Object.keys(NUM).map(Number).filter(n => n <= s.price && n >= Math.floor(s.price / 3));
deal.innerHTML = `<div class="hg-seller">${line("Продавец", { he: `${NUM[s.price] ? NUM[s.price][0] : s.price} שְׁקָלִים!`, tr: `${NUM[s.price] ? NUM[s.price][1] : s.price} шкалим!`, ru: `${shekels(s.price)}!` })}</div>
        <div class="hg-offer"><input type="range" id="hgR2" min="0" max="${steps.length - 1}" value="${steps.length - 1}" step="1"><div class="hg-val" id="hgV"></div></div>
        <button class="gm-btn" id="hgGo">🤝 Предложить</button>`;
const r = deal.querySelector("#hgR2"), v = deal.querySelector("#hgV");
const upd = () => { const n = steps[+r.value]; v.innerHTML = `<b dir="rtl">${NUM[n][0]}</b> <span class="tr">${NUM[n][1]}</span> = ${n} ₪`; };
r.oninput = upd; upd();
deal.querySelector("#hgGo").onclick = () => {
const n = steps[+r.value];
speak(NUM[n][0]);
if (n < s.min) { wrong(el, "Продавец: «לֹא, לֹא! זֶה מְעַט מִדַּי!» — слишком мало. Предложи чуть больше", card); return; }
if (n > wallet) { wrong(el, `В кошельке только ${wallet} ₪ — поторгуйся ещё!`, deal.querySelector("#hgGo")); return; }
wallet -= n; got.push(s.id);
B.querySelector("#hgW").textContent = wallet;
B.querySelector(`.hg-need[data-id="${s.id}"]`).classList.add("got");
const saved = s.price - n;
right(el, saved > 0 ? g(`«יַאלְלָה, בְּסֵדֶר!» — сэкономил{m:}{f:а} ${saved} ₪ 💪`) : "«בְּבַקָּשָׁה!» Куплено");
addToTray([s.id], true);
const left = c.need.filter(x => !got.includes(x.id));
const minLeft = left.reduce((a, x) => a + c.stalls.find(y => y.id === x.id).min, 0);
if (minLeft > wallet) {
setTimeout(() => { tip(el, "😬 Денег на остальное не хватит. Вернули покупки — торгуйся смелее!"); }, 900);
wallet = c.wallet; got.length = 0;
B.querySelector("#hgW").textContent = wallet;
B.querySelectorAll(".hg-need").forEach(x => x.classList.remove("got"));
}
show();
if (got.length === c.need.length) { deal.innerHTML = ""; finish(el, token, g(c.done).replace("{left}", wallet)); }
};
};
B.querySelector("#hgL").onclick = () => { i = (i + c.stalls.length - 1) % c.stalls.length; show(); };
B.querySelector("#hgR").onclick = () => { i = (i + 1) % c.stalls.length; show(); };
let sx = null;
card.addEventListener("pointerdown", e => { sx = e.clientX; });
card.addEventListener("pointerup", e => { if (sx !== null && Math.abs(e.clientX - sx) > 50) (e.clientX < sx ? B.querySelector("#hgR") : B.querySelector("#hgL")).click(); sx = null; });
show();
};
GAMES.body = (c, el, token) => {
const B = el.querySelector(".gm-body");
let k = 0, sv = "";
try { const p = profile || {}; const gd = p.gender === "f" ? "f" : "m"; sv = HirbisAvatar.svg(HirbisAvatar.sanitize(Object.assign(HirbisAvatar.defaults(gd), p.avatar || {}, { gender: gd })), { pose: "stand" }); } catch (e) {}
const Z = { head: [30, 1, 40, 14], ear: [64, 10, 12, 8], eye: [36, 9, 28, 6], throat: [40, 22, 20, 7], belly: [32, 40, 36, 14], hand: [6, 44, 18, 12], leg: [30, 66, 40, 30], back: [26, 28, 48, 12], nose: [44, 13, 12, 5] };
B.innerHTML = `<div class="bd-say"></div><div class="bd-fig">${sv}${c.parts.map(p => { const z = Z[p.id] || [0, 0, 0, 0]; return `<div class="bd-zone" data-id="${p.id}" style="left:${z[0]}%;top:${z[1]}%;width:${z[2]}%;height:${z[3]}%"></div>`; }).join("")}</div>
      <div class="gm-how">Нажми на себе, где болит</div>`;
const ask = () => { const s = c.parts[k]; B.querySelector(".bd-say").innerHTML = line(stage.hostName || "Врач", s, "", true); speak(g(s.he)); };
ask();
B.querySelectorAll(".bd-zone").forEach(z => z.onclick = () => {
if (token !== stageToken) return;
const s = c.parts[k];
if (z.dataset.id === s.id) {
z.classList.add("hit"); setTimeout(() => z.classList.remove("hit"), 900);
right(el, `✓ ${g(s.word || s.he)}`);
addToTray([s.id], true);
k++;
if (k >= c.parts.length) finish(el, token, c.done); else setTimeout(() => { if (token === stageToken) ask(); }, 1000);
} else wrong(el, `Послушай: <b dir="rtl">${g(s.word || s.he)}</b> — ${s.hint || "другое место"}`, z);
});
};
GAMES.pills = (c, el, token) => {
const B = el.querySelector(".gm-body");
const slots = [{ id: "m", he: "בֹּקֶר", tr: "бокер", e: "🌅" }, { id: "d", he: "צָהֳרַיִם", tr: "цохораим", e: "☀️" }, { id: "e", he: "עֶרֶב", tr: "эрев", e: "🌙" }];
const put = { m: 0, d: 0, e: 0 };
B.innerHTML = `<div class="pi-rx"><div class="pi-rx-h">℞ מִרְשָׁם · рецепт</div>${line("", c.rx, "", true)}</div>
      <div class="pi-box">${slots.map(s => `<div class="pi-slot" data-drop="${s.id}"><span class="pi-e">${s.e}</span>${heTxt(s)}<div class="pi-in"></div></div>`).join("")}</div>
      <div class="pi-tray">${Array.from({ length: 4 }, (_, i) => `<div class="pi-pill" data-drag="p${i}">💊</div>`).join("")}</div>
      <div class="pi-bar"><button class="gm-btn ghost" id="piReset">↺ Заново</button><button class="gm-btn" id="piOk">Готово ✓</button></div>`;
setTimeout(() => speak(g(c.rx.he)), 500);
dragKit(B, (it, t) => {
it.classList.add("used");
put[t.dataset.drop]++;
t.querySelector(".pi-in").insertAdjacentHTML("beforeend", "<i>💊</i>");
playSound("pop");
});
B.querySelector("#piReset").onclick = () => { Object.keys(put).forEach(k => put[k] = 0); B.querySelectorAll(".pi-in").forEach(x => x.innerHTML = ""); B.querySelectorAll(".pi-pill").forEach(x => x.classList.remove("used")); };
B.querySelector("#piOk").onclick = () => {
if (token !== stageToken) return;
const ok = ["m", "d", "e"].every(k => put[k] === (c.need[k] || 0));
if (ok) { B.querySelector(".pi-box").classList.add("ok"); right(el, "✓ Точно по рецепту!"); addToTray(["prescription"], true); finish(el, token, c.done); }
else { wrong(el, c.hint || "Не совпадает с рецептом. Прочитай ещё раз!", B.querySelector(".pi-box")); B.querySelector("#piReset").click(); }
};
};
GAMES.desktop = (c, el, token) => {
const B = el.querySelector(".gm-body");
let k = 0, timer = 0, t0 = 0;
B.innerHTML = `<div class="dk-screen"><div class="dk-bar"><span>🖥️ ${g(c.os || "מַחְשֵׁב")}</span><span id="dkClock">09:58</span></div>
      <div class="dk-icons">${c.apps.map(a => `<button class="dk-app" data-id="${a.id}"><span class="dk-ic">${a.e}</span><span class="dk-lbl" dir="rtl">${g(a.he)}</span></button>`).join("")}</div>
      <div class="dk-chat"><div class="dk-chat-h">💬 ${stage.hostName || "Начальник"}</div><div class="dk-msgs" id="dkMsgs"></div><div class="dk-time"><i id="dkT"></i></div></div></div>
      <div class="gm-how">Начальник пишет — нажми нужную программу, пока не кончилось время!</div>`;
const msgs = B.querySelector("#dkMsgs"), bar = B.querySelector("#dkT");
const say = () => {
const s = c.tasks[k];
msgs.insertAdjacentHTML("beforeend", `<div class="dk-msg">${line("", s, "", true)}</div>`);
msgs.scrollTop = 1e6;
speak(g(s.he));
t0 = Date.now();
cancelAnimationFrame(timer);
const tick = () => {
if (token !== stageToken || !el.isConnected) return;
const p = 1 - (Date.now() - t0) / (c.sec * 1000);
bar.style.width = Math.max(0, p * 100) + "%"; bar.classList.toggle("hot", p < .3);
if (p <= 0) { wrong(el, g(`⏰ Не успел{m:}{f:а}! Нужно было: ${g(s.he)}`), msgs.lastElementChild); t0 = Date.now(); }
timer = requestAnimationFrame(tick);
};
timer = requestAnimationFrame(tick);
};
setTimeout(() => { if (token === stageToken) say(); }, 700);
B.querySelectorAll(".dk-app").forEach(b => b.onclick = () => {
if (token !== stageToken || k >= c.tasks.length) return;
const s = c.tasks[k];
if (b.dataset.id === s.app) {
b.classList.add("open"); setTimeout(() => b.classList.remove("open"), 700);
msgs.insertAdjacentHTML("beforeend", `<div class="dk-msg me">✅ ${b.querySelector(".dk-lbl").textContent}</div>`);
right(el, "✓ Быстро!");
k++;
B.querySelector("#dkClock").textContent = `${String(10 + Math.floor(k / 2)).padStart(2, "0")}:${k % 2 ? "15" : "00"}`;
if (k >= c.tasks.length) { cancelAnimationFrame(timer); bar.style.width = "0"; finish(el, token, c.done); } else setTimeout(() => { if (token === stageToken) say(); }, 800);
} else wrong(el, `Это «${g(c.apps.find(a => a.id === b.dataset.id).ru)}». Перечитай сообщение начальника`, b);
});
};
GAMES.form = (c, el, token) => {
const B = el.querySelector(".gm-body");
const nm = (profile && profile.name) || "Миша";
const val = (v) => g(v).replace("{name}", nm);
let filled = 0;
B.innerHTML = `<div class="fm-paper"><div class="fm-h"><b>🏦 ${g(c.bank || "בַּנְק")}</b><span dir="rtl">${g(c.formTitle || "טוֹפֶס פְּתִיחַת חֶשְׁבּוֹן")}</span></div>
      ${c.fields.map(f => `<div class="fm-row"><span class="fm-lbl" dir="rtl">${g(f.he)}</span><div class="fm-field" data-drop="${f.id}"></div></div>`).join("")}
      <div class="fm-row sign"><span class="fm-lbl" dir="rtl">חֲתִימָה</span><canvas class="fm-sign" width="300" height="80"></canvas></div></div>
      <div class="fm-cards">${shuffle([...c.fields]).map(f => `<div class="fm-card" data-drag="${f.id}">${val(f.value)}</div>`).join("")}</div>
      <div class="gm-how" id="fmHow">Перетащи каждую карточку в своё поле бланка</div>`;
dragKit(B, (it, t) => {
if (token !== stageToken) return;
if (it.dataset.drag === t.dataset.drop && !t.textContent) {
t.textContent = it.textContent; t.classList.add("ok"); it.classList.add("used");
const f = c.fields.find(x => x.id === t.dataset.drop);
speak(g(f.he)); right(el, `✓ ${g(f.he)} — ${f.ru}`);
filled++;
if (filled === c.fields.length) { B.querySelector("#fmHow").textContent = "✍️ Теперь распишись пальцем в поле חֲתִימָה"; B.querySelector(".fm-row.sign").classList.add("now"); }
} else {
const f = c.fields.find(x => x.id === t.dataset.drop);
wrong(el, f ? `Поле <b dir="rtl">${g(f.he)}</b> — это «${f.ru}»` : "Не туда", t);
}
});
const cv = B.querySelector(".fm-sign"), cx = cv.getContext("2d");
let draw = false, len = 0, last = null, signed = false;
const pt = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
cv.addEventListener("pointerdown", e => { e.preventDefault(); e.stopPropagation(); if (filled < c.fields.length) { tip(el, "💡 Сначала заполни все поля"); return; } draw = true; last = pt(e); try { cv.setPointerCapture(e.pointerId); } catch (er) {} });
cv.addEventListener("pointermove", e => {
if (!draw) return; const p = pt(e);
cx.strokeStyle = "#1d3f8a"; cx.lineWidth = 3; cx.lineCap = "round";
cx.beginPath(); cx.moveTo(last[0], last[1]); cx.lineTo(p[0], p[1]); cx.stroke();
len += Math.hypot(p[0] - last[0], p[1] - last[1]); last = p;
});
const up = () => { if (!draw) return; draw = false; if (len > 120 && !signed && token === stageToken) { signed = true; right(el, "✓ Подписано!"); addToTray(["form"], true); finish(el, token, c.done); } };
cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
el._sign = () => { len = 999; draw = true; up(); };
};
window.startGame = function (st) {
const token = stageToken, c = st.game;
stage.hide();
document.getElementById("qHint").hidden = true;
document.getElementById("qOpts").innerHTML = "";
if (c.intro) friendSays(g(c.intro));
const el = open("gmt-" + c.type, g(c.title || ""));
setTimeout(() => { if (token === stageToken && GAMES[c.type]) GAMES[c.type](c, el, token); }, 50);
};
let phone = null;
window.phoneStep = function (st) {
const who = g(st.who || "");
const x = st.seller || st.npc || null;
if (!phone || phone.dataset.ui !== st.ui || phone.dataset.who !== who) {
closePhone(true);
phone = document.createElement("div");
phone.className = "gm gm-phone ui-" + st.ui;
phone.dataset.ui = st.ui; phone.dataset.who = who;
let A = st.avatar; if (A && (A.m || A.f)) A = A[profile && profile.gender === "f" ? "f" : "m"];
const av = A ? (() => { try { return HirbisAvatar.svg(HirbisAvatar.sanitize(Object.assign(HirbisAvatar.defaults(A.gender || "f"), A)), { pose: "stand" }); } catch (e) { return ""; } })() : "";
phone.innerHTML = st.ui === "call"
? `<div class="ph-call"><div class="ph-status">📞 ${g(st.status || "Входящий звонок")}</div><div class="ph-ava">${av || "👤"}</div><div class="ph-name">${who}</div><div class="ph-timer" id="phT">00:00</div>
            <div class="ph-feed" id="phFeed"></div><div class="ph-opts" id="phOpts"></div></div>`
: `<div class="ph-chat"><div class="ph-chat-h"><span class="ph-mini">${av || "👤"}</span><div><b>${who}</b><small>в сети</small></div></div>
            <div class="ph-feed" id="phFeed"></div><div class="ph-opts" id="phOpts"></div></div>`;
document.querySelector(".st-wrap").appendChild(phone);
requestAnimationFrame(() => phone && phone.classList.add("in"));
if (st.ui === "call") { const t0 = Date.now(); phone._t = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); const e = phone && phone.querySelector("#phT"); if (e) e.textContent = `00:${String(s).padStart(2, "0")}`; }, 1000); }
if (st.ui === "call") playSound("pop");
}
const feed = phone.querySelector("#phFeed");
if (x) {
feed.insertAdjacentHTML("beforeend", `<div class="ph-msg them">${line("", x)}</div>`);
speak(g(x.he), { audio: x.audio });
} else if (st.friend) feed.insertAdjacentHTML("beforeend", `<div class="ph-msg note">💡 ${g(st.friend)}</div>`);
feed.scrollTop = 1e6;
const opts = phone.querySelector("#phOpts");
opts.innerHTML = "";
const token = stageToken;
setTimeout(() => { if (token === stageToken && phone) addQuestOptions(st, opts); }, 900);
};
window.phoneMe = function (o) {
if (!phone) return false;
const feed = phone.querySelector("#phFeed");
feed.insertAdjacentHTML("beforeend", `<div class="ph-msg me"><div class="he" dir="rtl">${g(o.he)}</div><div class="tr">${g(o.tr)}</div></div>`);
feed.scrollTop = 1e6;
return true;
};
function closePhone(now) {
if (!phone) return;
const p = phone; phone = null; clearInterval(p._t);
p.classList.add("out"); setTimeout(() => p.remove(), now ? 0 : 450);
}
window.closePhone = closePhone;
window.phoneOpen = () => !!phone;
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== review.js ===== */
try {
(function () {
const TITLES = ["Выжимка: слова (1/2)", "Выжимка: слова (2/2)", "Фразы для разговора", "Работа над ошибками"];
const EX = [["choose_translation", 0], ["listen", 1], ["choose_hebrew", 2], ["build_phrase", 0], ["choose_translation", 3], ["blitz"], ["match_pairs"], ["listen", 4], ["build_phrase", 1], ["choose_hebrew", 5], ["build_phrase", 2], ["listen", 0]];
const N = TITLES.length;
function levelById(id) { const ch = course && course.chapters[0]; return ch ? ch.levels.find(l => l.id === id) : null; }
async function levelData(lvl) {
const one = (id) => (typeof getLesson === "function" ? getLesson(id) : fetch(`content/${COURSE_LANG}/lessons/${id}.json`).then(r => r.json())).catch(() => null);
const all = await Promise.all(lvl.lessons.map(one));
const words = [], phrases = [], seen = new Set();
all.filter(Boolean).forEach(d => {
d.words.slice(0, d.newCount || d.words.length).forEach(w => { if (!seen.has(w.he)) { seen.add(w.he); words.push(w); } });
(d.phrases || []).forEach(p => phrases.push(p));
});
return { words, phrases };
}
const shuf = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function weakFirst(words, weak) {
const txt = weak.map(x => x.he).join(" ");
const strip = s => String(s).replace(/[֑-ׇ]/g, "").replace(/\{[mf]:([^}]*)\}/g, "$1");
const w1 = words.filter(w => strip(txt).includes(strip(w.he).split(" ")[0]));
return [...w1, ...words.filter(w => !w1.includes(w))];
}
window.buildReview = async function (levelId, k) {
const lvl = levelById(levelId);
if (!lvl) throw new Error("no level");
const { words, phrases } = await levelData(lvl);
const weak = store.get("weak_q-" + lvl.quest, []);
const WM = window.WordMarks;
const o0 = weakFirst(words, weak);
const ordered = WM ? o0.filter(w => WM.repeat(w)).concat(o0.filter(w => !WM.repeat(w) && !WM.known(w)), o0.filter(w => WM.known(w))) : o0;
let ws, ps;
const half = Math.ceil(ordered.length / 2);
if (k === 0) { ws = ordered.slice(0, Math.min(10, half)); ps = phrases.slice(0, 3); }
else if (k === 1) { ws = ordered.slice(half, half + 10); ps = phrases.slice(3, 6); }
else if (k === 2) { ws = shuf(ordered).slice(0, 10); ps = shuf(phrases).slice(0, 3); }
else { ws = ordered.slice(0, 10); ps = (weak.length ? weak : phrases).slice(-3); }
if (ws.length < 6) ws = ws.concat(shuf(words.filter(w => !ws.includes(w)))).slice(0, 8);
if (!ps.length) ps = phrases.slice(0, 2);
const exs = EX.filter(([t, v]) => t !== "build_phrase" || v < ps.length).map(([t, v]) => {
const e = { type: t };
if (t === "build_phrase") e.phrase = v; else if (v !== undefined) e.word = Math.min(v, ws.length - 1);
return e;
});
return { id: `rev-${levelId}-${k + 1}`, level: "A1", title: `🔁 ${TITLES[k]}`, words: ws, newCount: Math.min(ws.length, 8), exercises: exs, phrases: ps, review: true };
};
let gateBusy = false;
window.startGate = async function (levelId) {
const lvl = levelById(levelId);
if (!lvl) return showToast("Не получилось собрать повторение 😕");
if (gateBusy) return;
gateBusy = true;
const fromPath = !document.getElementById("path").hidden;
let words;
try { words = (await levelData(lvl)).words; } catch (e) { words = []; } finally { gateBusy = false; }
if (fromPath && document.getElementById("path").hidden) return;
const WM = window.WordMarks, G = (s) => (typeof g === "function" ? g(s) : s);
const norm = WM ? WM.norm : (s) => s;
const flat = (w) => Object.assign({}, w, { he: G(w.he), tr: G(w.tr), ru: G(w.ru) });
const seen = new Set(), take = (w) => !seen.has(norm(w.he)) && seen.add(norm(w.he));
const weak = (WM ? WM.repeatList().slice(-10).reverse() : []).map(w => Object.assign(flat(w), { _rep: true })).filter(take);
const pool = shuf(words).map(flat);
const pad = pool.filter(w => !(WM && WM.known(w))).concat(pool.filter(w => WM && WM.known(w))).filter(take).slice(0, Math.max(0, 8 - weak.length));
const ws = weak.concat(pad);
if (ws.length < 4) return showToast("Не получилось собрать повторение — проверь интернет 😕");
const T = ["choose_translation", "listen", "choose_hebrew"];
const ex = ws.map((_, i) => ({ type: T[i % 3], word: i }));
ex.push({ type: "match_pairs" });
weak.forEach((_, i) => ex.push({ type: T[(i + 1) % 3], word: i }));
const n = course.chapters[0].levels.indexOf(lvl) + 1;
if (window.track) track("repeat_start", "gate-" + levelId);
startLesson({ id: "gate-" + levelId, level: "A1", title: `🔁 Повторение уровня ${n}`, words: ws, newCount: ws.length, phrases: [], exercises: ex, review: true });
};
window.reviewCount = N;
window.reviewTitles = TITLES;
window.reviewNeeded = (levelId) => store.get("review_" + levelId, false);
window.reviewDoneN = (levelId) => Array.from({ length: N }, (_, k) => `rev-${levelId}-${k + 1}`).filter(id => doneLessons().includes(id)).length;
window.startReview = function (levelId, k) {
if (k == null) { k = 0; while (k < N - 1 && doneLessons().includes(`rev-${levelId}-${k + 1}`)) k++; }
buildReview(levelId, k).then(d => startLesson(d)).catch(() => showToast("Не получилось собрать повторение 😕"));
};
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== cards.js ===== */
try {
(function () {
const cache = {};
function levelById(id) {
const ch = course && course.chapters[0];
return ch ? ch.levels.find(l => l.id === id) : null;
}
async function levelWords(lvl) {
if (cache[lvl.id]) return cache[lvl.id];
const all = await Promise.all(lvl.lessons.map(id => fetch(`content/${COURSE_LANG}/lessons/${id}.json`).then(r => r.json()).catch(() => null)));
const words = [], seen = new Set();
all.filter(Boolean).forEach(d => d.words.slice(0, d.newCount || d.words.length).forEach(w => {
if (!seen.has(w.he)) { seen.add(w.he); words.push(w); }
}));
const n = words.length <= 40 ? 5 : 6, parts = [];
for (let k = 0; k < n; k++) parts.push(words.slice(Math.round(k * words.length / n), Math.round((k + 1) * words.length / n)));
return (cache[lvl.id] = { words, parts: parts.filter(p => p.length) });
}
const partId = (lvlId, k) => `cards-${lvlId}-${k + 1}`;
const partDone = (lvlId, k) => doneLessons().includes(partId(lvlId, k));
const levelCardsDone = (lvlId) => store.get("cardsDone", []).includes(lvlId);
window.cardsNeeded = function (lvl) {
if (!lvl || !lvl.lessons || testMode() || levelCardsDone(lvl.id)) return false;
return !lvl.lessons.some(id => doneLessons().includes(id));
};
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
btn.querySelectorAll(".cd-dots i").forEach(i => i.onclick = (e) => {
const k = +i.dataset.k;
if (partDone(lvl.id, k) || k === next) { e.stopPropagation(); startCards(lvl.id, k); }
});
}).catch(() => {});
};
let S = null;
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
S = { lvl, k, total: data.parts.length, words, queue: words.map((_, i) => i), learned: 0, again: {}, busy: false };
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
bar.style.width = (S.learned / S.words.length * 100) + "%";
const c = document.getElementById("cd-count");
if (c) c.textContent = `Запомнено ${S.learned} из ${S.words.length}`;
const deck = document.getElementById("cd-deck");
if (deck) deck.dataset.left = Math.min(2, S.queue.length - 1);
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
if (Math.abs(dx) > 90) { card._swiped = true; answer(dx > 0); }
else card.style.transform = "";
};
card.addEventListener("pointerup", end); card.addEventListener("pointercancel", end);
card.addEventListener("click", (e) => { if (card._swiped) { e.stopImmediatePropagation(); } }, true);
}
function answer(know) {
if (S.busy) return;
S.busy = true;
const card = document.getElementById("cd-card");
const i = S.queue.shift();
if (know) {
S.learned++;
vibrate("success"); playSound("right");
if (window.HAnim && HAnim.sparkle) HAnim.sparkle(card, { count: 7 });
card.classList.add("out-yes");
} else {
S.again[i] = (S.again[i] || 0) + 1;
S.queue.push(i);
vibrate("light"); playSound("pop");
card.classList.add("out-no");
}
document.getElementById("cd-btns").innerHTML = "";
setTimeout(() => { card.remove(); nextCard(false); }, 380);
}
window.showWordCard = function (ex) {
const w = lesson.words[ex.word];
if (!w) { goNext(); return; }
const pic = typeof wordIcon === "function" ? wordIcon(w, 96) : "";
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
const sayIt = () => { const m = document.getElementById("cd-mic"); if (m && m.classList.contains("on")) return;
speak(w.he, { audio: w.audio }); const b = document.getElementById("cd-say"); if (b) { b.classList.remove("ping"); void b.offsetWidth; b.classList.add("ping"); } };
if (mic) bindMic(w);
document.getElementById("cd-say").onclick = sayIt;
document.getElementById("cd-pair").onclick = (e) => { if (!e.target.closest("#cd-say")) sayIt(); };
setTimeout(sayIt, 350);
document.getElementById("cd-go").onclick = function () {
if (this.disabled) return;
document.querySelectorAll("#cd-btns button").forEach(x => x.disabled = true);
cardMicStop(); playSound("pop"); vibrate("light"); goNext();
};
};
window.cardMicStop = function () { try { if (typeof qRec !== "undefined" && qRec) qRec.abort(); } catch (e) {} };
function bindMic(w) {
const btn = document.getElementById("cd-mic"), h = document.getElementById("cd-mic-h");
if (!btn) return;
const say = (t, cls) => { if (h) { h.textContent = t; h.className = "cd-mic-h" + (cls ? " " + cls : ""); } };
btn.onclick = () => {
if (btn.classList.contains("on") || btn.classList.contains("ok")) return;
try { if (typeof ttsReq !== "undefined") ttsReq++; if (typeof ttsPlayer !== "undefined" && ttsPlayer) ttsPlayer.pause(); if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) {}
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
store.set("nospeak_until", Date.now() + 86400000);
btn.remove(); say(err === "not-allowed" || err === "service-not-allowed" ? "Микрофон не разрешён — просто повтори вслух 🗣️" : "Голос тут не работает — просто повтори вслух 🗣️");
});
};
}
const plain = (s) => String(s || "").replace(/[֑-ׇ]/g, "").replace(/[?!.,״"׳']/g, "").trim();
const pickG = (t, male) => String(t || "").replace(/\{m:([^}]*)\}/g, male ? "$1" : "").replace(/\{f:([^}]*)\}/g, male ? "" : "$1");
function genderHTML(p) {
const r = p && p._raw;
if (!r) return "";
const m = { he: pickG(r.he, true), tr: pickG(r.tr, true), ru: pickG(r.ru, true) }, f = { he: pickG(r.he, false), tr: pickG(r.tr, false), ru: pickG(r.ru, false) };
if (m.he === f.he) return "";
const me = profile && profile.gender === "f" ? "f" : "m";
const esc = (s) => String(s).replace(/"/g, "&quot;");
const fPart = (String(r.he).match(/\{f:([^}]*)\}/g) || []).join(" ").replace(/[֑-ׇ]/g, "");
const toYou = p.to === "you" || /אַתָּה|אַתְּ|אתה/.test(r.he) || /(^|[\s{:])(את|לך|שלך|ממך|אותך|עלייך|עליך)(?=[\s}?!.,]|$)/.test(fPart) || /(^|[\s{:])ת\S+י(?=[\s}?!.,]|$)/.test(fPart);
const who = (k) => toYou ? (k === "m" ? "Парню" : "Девушке") : (k === "m" ? "Говорит парень" : "Говорит девушка");
const one = (x, k) => `<button type="button" class="cd-gf${k === me ? " me" : ""}" data-he="${esc(x.he)}">
        <span class="cd-gf-who">${k === "m" ? "🙋‍♂️" : "🙋‍♀️"}<small>${who(k)}${k === me ? (toYou ? " · тебе" : " · ты") : ""}</small></span>
        <b dir="rtl">${x.he}</b><span class="tr">${x.tr || ""}</span><span class="cd-gf-ru">${x.ru}</span></button>`;
return `<div class="cd-gfs">${one(m, "m")}${one(f, "f")}</div>`;
}
window.showPhraseCard = function (ex) {
const p = (lesson.phrases || [])[ex.phrase];
if (!p) { goNext(); return; }
const seen = store.get("phrasesSeen", []);
if (!seen.includes(plain(p.he))) store.set("phrasesSeen", seen.concat(plain(p.he)).slice(-400));
const PREF = { "ו": "и", "ה": "(артикль)", "ב": "в", "ל": "к, для", "ש": "что" };
const words = lesson.words || [];
const FUNC = { "עם": "с", "בלי": "без", "אני": "я", "אתה": "ты", "זה": "это", "שלי": "мой", "שלך": "твой", "שלו": "его", "שלה": "её", "לי": "мне", "לך": "тебе", "זאת": "это", "לא": "не, нет", "כן": "да", "מה": "что", "איפה": "где",
"יש": "есть", "אין": "нет (не имеется)", "גם": "тоже", "פה": "здесь", "כאן": "тут", "תודה": "спасибо", "בבקשה": "пожалуйста", "מאוד": "очень", "של": "(чей) — у, от" };
const find = (t) => words.find(w => plain(w.he) === t) || (FUNC[t] ? { ru: FUNC[t] } : null);
const parts = p.he.split(/\s+/).filter(Boolean).map(tok => {
const t = plain(tok);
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
document.querySelectorAll(".cd-gf").forEach(b => b.onclick = () => speak(b.dataset.he));
setTimeout(sayIt, 350);
document.getElementById("cd-go").onclick = function () {
if (this.disabled) return; this.disabled = true;
playSound("pop"); vibrate("light"); goNext();
};
};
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
store.set("pathCur", id);
}
bar.style.width = "100%";
const nextK = parts.findIndex((_, i) => !partDone(lvl.id, i));
const hard = words.filter((_, i) => S.again[i]).length;
screen.innerHTML = `
      <div class="cd-end">
        <div class="cd-end-bird" id="cd-bird">${window.HAnim ? "" : `<img src="assets/udod.png" alt="Хибри">`}</div>
        <h2>${levelFirst ? "Все слова уровня — твои! 🎉" : `Часть ${k + 1} из ${total} готова!`}</h2>
        <p class="cd-end-sub">${levelFirst ? "Теперь эти слова встретятся в уроках. Урок 1 открыт!"
: `${words.length} новых слов${hard ? ` · повторил${g("{m:}{f:а}")} ещё раз: ${hard}` : " · все с первого раза 💪"}`}</p>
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
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== parts.js ===== */
try {
(function () {
const cache = {};
window.getLesson = function (id) {
if (!cache[id]) cache[id] = fetch(`content/${COURSE_LANG}/lessons/${id}.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
.catch(e => { delete cache[id]; throw e; });
return cache[id];
};
const strip = (s) => String(s || "").replace(/[֑-ׇ]/g, "").replace(/\{[mf]:([^}]*)\}/g, "$1").replace(/[?!.,״"׳']/g, "").trim();
window.partsCount = function (data) {
const n = data.newCount || data.words.length;
const hard = data.words.slice(0, n).filter(w => { const s = strip(w.he); return s.includes(" ") || s.length >= 6; }).length;
const ph = (data.phrases || []).length;
return Math.min(6, 3 + (n >= 6 ? 1 : 0) + (hard >= 2 ? 1 : 0) + (hard >= 4 || ph >= 3 ? 1 : 0));
};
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
const fk = fresh.filter(i => !isKnown(data.words[i]));
if (fk.length >= 3) fresh = fk;
old = old.filter(i => !isKnown(data.words[i]));
const oldRep = old.filter(i => isRepeat(data.words[i]));
const rep = (list) => { const s = shuf(list); return s.filter(i => isRepeat(data.words[i])).concat(s.filter(i => !isRepeat(data.words[i]))); };
let bag = [];
const nextWord = (avoid) => {
if (!bag.length) bag = rep(fresh).concat(oldRep.length ? shuf(oldRep).slice(0, 3) : old.length ? shuf(old).slice(0, 2) : []);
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
return { type: t, word: w };
});
}
window.partsDoneOf = function (id, total) {
if (doneLessons().includes(id)) return total;
return Math.min(total, (store.get("parts", {})[id] || 0));
};
function setPartsDone(id, v) { const m = store.get("parts", {}); m[id] = Math.max(m[id] || 0, v); store.set("parts", m); }
function markPartGold(id, k, total) {
const m = store.get("partsGold", {}), list = m[id] || [];
if (!list.includes(k)) list.push(k);
m[id] = list; store.set("partsGold", m);
return list.length >= total;
}
const isKnown = (w) => !!(window.WordMarks && w && WordMarks.known(w));
const isRepeat = (w) => !!(window.WordMarks && w && WordMarks.repeat(w));
function introExercises(data, from, to) {
const out = [];
let idx = Array.from({ length: to - from }, (_, j) => from + j);
const unknown = idx.filter(i => !isKnown(data.words[i]));
if (unknown.length) idx = unknown;
for (const i of idx) {
out.push({ type: "card", word: i });
out.push({ type: (i - from) % 2 ? "listen" : "choose_translation", word: i });
}
if (to >= 3) out.push({ type: "match_pairs" });
return out;
}
window.startLessonPart = function (id, k) {
if (starting && Date.now() - starting < 4000) return;
starting = Date.now();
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
if (k === 2) {
const keep = data.exercises.filter(e => e.word == null || !isKnown(data.words[e.word]));
if (keep.filter(e => e.word != null).length >= 2) data.exercises = keep;
}
if (window.WordMarks && WordMarks.repeatFor) {
WordMarks.repeatFor(data.words, 3).forEach((v, j) => {
data.words.push({ he: v.he, tr: v.tr, ru: v.ru, audio: v.audio, _rep: true, _from: v.from });
const mp = data.exercises.findIndex(e => e.type === "match_pairs");
const at = k <= 1 ? (mp >= 0 ? mp : data.exercises.length) : Math.min(data.exercises.length, 1 + j * 3);
data.exercises.splice(at, 0, { type: j % 2 ? "listen" : "choose_translation", word: data.words.length - 1 });
});
}
data.part = k; data.partsTotal = total;
const run = () => {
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
if (onScreen() !== from) return;
if (k === 0) showTip(id, () => startLesson(data)); else startLesson(data);
};
const cut = (p) => Promise.race([p, new Promise(res => setTimeout(() => res([]), 1500))]).catch(() => []);
const extras = [];
if (k >= 3) extras.push(cut(oldLessonWords(id, 2, data.words)).then(list => {
list.forEach((v, j) => {
data.words.push({ he: v.he, tr: v.tr, ru: v.ru, audio: v.audio, _old: true, _from: v._from });
data.exercises.splice(Math.min(data.exercises.length, 2 + j * 4), 0, { type: j % 2 ? "choose_hebrew" : "listen", word: data.words.length - 1 });
});
}));
extras.push(cut(knownPhrases(id, k <= 1 ? 1 : k === 2 ? 2 : 3, data.phrases)).then(list => {
data.phrases = data.phrases || [];
list.forEach((p, j) => {
data.phrases.push({ he: p.he, tr: p.tr, ru: p.ru, audio: p.audio, _old: true, _from: p._from });
const mp = data.exercises.findIndex(e => e.type === "match_pairs");
const at = k <= 1 ? (mp >= 0 ? mp : data.exercises.length) : Math.min(data.exercises.length, Math.round(data.exercises.length * (j + 1) / (list.length + 1)));
data.exercises.splice(at, 0, { type: "build_phrase", phrase: data.phrases.length - 1 });
});
}));
Promise.all(extras).then(run).catch(() => { starting = 0; });
}).catch(() => { starting = 0; startLesson(id); });
};
let starting = 0;
function oldLessonWords(cur, n, curWords) {
const ids = shuf(doneLessons().filter(x => /^a1-\d+-\d+$/.test(x) && x !== cur)).slice(0, n + 2);
if (!ids.length) return Promise.resolve([]);
return Promise.all(ids.map(x => getLesson(x).catch(() => null))).then(ls => {
const out = [], seenRu = new Set((curWords || []).map(w => w.ru));
for (const l of ls) {
if (!l || out.length >= n) continue;
const pool = shuf(l.words.slice(0, l.newCount || l.words.length)).filter(w => !isKnown(w) && !/\{[mf]:/.test(w.ru || "") && !seenRu.has(w.ru));
if (pool.length) { out.push(Object.assign({}, pool[0], { _from: g(l.title || "") })); seenRu.add(pool[0].ru); }
}
return out;
});
}
function knownPhrases(cur, n, curPhrases) {
const marks = store.get("wordMarks", {});
const known = Object.keys(marks).filter(k => marks[k] === "k");
const one = new Set(known.filter(k => !k.includes(" "))), many = known.filter(k => k.includes(" "));
const clean = (he) => strip(g(he || "")).replace(/[?!.,״"׳']/g, "").replace(/\s+/g, " ").trim();
const hasKnown = (he) => { const s = clean(he);
return many.some(k => s.includes(k)) || s.split(" ").some(t => one.has(t) || (t.length > 2 && /^[והבלמשכ]/.test(t) && one.has(t.slice(1)))); };
const here = new Set((curPhrases || []).map(p => clean(p.he)));
const lv = (x) => +(String(x).split("-")[1] || 0), L = lv(cur);
const near = (x) => lv(x) === L ? 0 : lv(x) === L - 1 ? 1 : 2;
const ids = shuf(doneLessons().filter(x => /^a\d+-\d+-\d+$/.test(x) && x !== cur)).sort((a, b) => near(a) - near(b)).slice(0, 8);
if (!ids.length) return Promise.resolve([]);
const short = (p) => clean(p.he).split(" ").length <= 5;
return Promise.all(ids.map(x => getLesson(x).catch(() => null))).then(ls => {
const out = [];
for (const pass of [1, 2]) for (let i = 0; i < ls.length; i++) {
const l = ls[i];
if (!l || out.length >= n || (pass === 2 && near(ids[i]) === 2)) continue;
const p = shuf(l.phrases || []).find(p => p && p.he && short(p) && !here.has(clean(p.he)) && (pass === 2 || hasKnown(p.he)));
if (p) { out.push(Object.assign({}, p, { _from: g(l.title || "") })); here.add(clean(p.he)); }
}
return out;
});
}
let TIPS = null, tipCall = 0;
function showTip(id, go) {
const seen = store.get("tipsSeen", []);
const old = document.getElementById("tipSheet"); if (old) old.remove();
if (seen.includes(id)) { go(); return; }
const my = ++tipCall;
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
window.partsSkipIfKnown = function (lessonData) {
if (!lessonData || !lessonData.partsTotal || !(lessonData.part >= 1) || !window.WordMarks) return false;
const id = lessonData.id, total = lessonData.partsTotal;
if (partsDoneOf(id, total) >= total) return false;
const fresh = lessonData.words.slice(0, lessonData.newCount || lessonData.words.length);
if (!fresh.length || !fresh.every(w => WordMarks.known(w))) return false;
setPartsDone(id, total); markDone(id);
return true;
};
window.finishLessonPart = function (lessonData, perfect) {
const id = lessonData.id, k = lessonData.part, total = lessonData.partsTotal;
const before = partsDoneOf(id, total);
if (k + 1 > before) setPartsDone(id, k + 1);
if (k >= 1 && window.WordMarks) {
const fresh = lessonData.words.slice(0, lessonData.newCount || lessonData.words.length);
if (fresh.length && fresh.every(w => WordMarks.known(w))) setPartsDone(id, total);
}
const allGold = perfect ? markPartGold(id, k, total) : false;
const nowDone = partsDoneOf(id, total) >= total;
if (nowDone) markDone(id);
if (allGold && nowDone) markPerfect(id);
const next = nowDone ? -1 : partsDoneOf(id, total);
return { lessonDone: nowDone, justDone: nowDone && before < total, gold: allGold && nowDone, next };
};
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
window.partsPopover = function (btn, k, run) {
const track = btn.closest(".p-track");
const old = track && track.querySelector(".p-pop");
if (old) { const same = old._for === btn; old.remove(); if (same) return; }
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
const tr = track.getBoundingClientRect(), br = btn.getBoundingClientRect();
const w = Math.min(300, tr.width - 8), cx = br.left + br.width / 2 - tr.left;
const left = Math.max(4, Math.min(tr.width - w - 4, cx - w / 2));
pop.style.width = w + "px"; pop.style.left = left + "px"; pop.style.top = (br.bottom - tr.top + 14) + "px";
pop.style.setProperty("--ax", (cx - left) + "px");
requestAnimationFrame(() => { pop.classList.add("show"); setTimeout(() => pop.scrollIntoView && pop.scrollIntoView({ block: "nearest", behavior: "smooth" }), 120); });
if (typeof vibrate === "function") vibrate("light");
pop.querySelector("#pPopGo").onclick = () => { pop.remove(); run(next); };
pop.querySelectorAll(".p-pop-p:not([disabled])").forEach(b => b.onclick = () => { pop.remove(); run(+b.dataset.k); });
setTimeout(() => document.addEventListener("pointerdown", function off(e) {
if (!pop.isConnected) return document.removeEventListener("pointerdown", off, true);
if (!pop.contains(e.target) && e.target !== btn && !btn.contains(e.target)) { pop.remove(); document.removeEventListener("pointerdown", off, true); }
}, true), 0);
}).catch(() => run());
};
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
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
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== wordmarks.js ===== */
try {
(function () {
const KEY = "wordMarks";
const norm = (he) => String(typeof g === "function" ? g(he || "") : he || "").replace(/[֑-ׇ]/g, "").replace(/[?!.,]/g, "").trim();
const all = () => store.get(KEY, {});
function get(w) { const v = all()[norm(w.he)]; return v === "k" ? "k" : v && v.m === "r" ? "r" : ""; }
function set(w, m) {
const s = all(), k = norm(w.he);
if (!k) return;
if (m === "k") s[k] = "k";
else if (m === "r") {
const old = s[k] && s[k].from, cur = typeof lesson !== "undefined" && lesson && !lesson.review && !lesson.practice ? lesson.title : "";
s[k] = { m: "r", he: w.he, tr: w.tr, ru: w.ru, audio: w.audio || undefined, from: w._from || old || cur || undefined };
}
else delete s[k];
store.set(KEY, s);
}
const known = (w) => get(w) === "k";
const repeat = (w) => get(w) === "r";
function repeatList() { return Object.values(all()).filter(v => v && v.m === "r" && v.he); }
function wrapCard() {
const orig = window.showWordCard;
if (!orig || orig._wm) return;
window.showWordCard = function (ex) {
orig(ex);
const w = lesson && lesson.words[ex.word], box = document.getElementById("cd-btns");
if (!w || !box || lesson.review || lesson.practice) return;
const b = document.createElement("button");
b.className = "btn ghost wm-skip"; b.id = "cd-skip";
b.textContent = "Уже знаю — пропустить";
box.appendChild(b); box.classList.add("has-skip");
b.onclick = function () {
if (this.disabled) return;
box.querySelectorAll("button").forEach(x => x.disabled = true);
set(w, "k");
const nx = queue[step + 1];
if (nx && nx.type !== "card" && nx.word === ex.word && nx.type !== "match_pairs") queue.splice(step + 1, 1);
if (typeof showToast === "function") showToast("Отлично! Это слово не будем повторять ✓");
if (window.cardMicStop) cardMicStop();
playSound("pop"); vibrate("light"); goNext();
};
};
window.showWordCard._wm = true;
}
function lessonWords(l) {
const idx = new Set();
(l.exercises || []).forEach(e => { if (e.word != null && e.type !== "build_phrase") idx.add(e.word); });
const seen = new Set();
return [...idx].sort((a, b) => a - b).map(i => ({ i, w: l.words[i] }))
.filter(x => x.w && !seen.has(norm(x.w.he)) && seen.add(norm(x.w.he)));
}
function finishBox(l, el) {
if (!el || !l || String(l.id).startsWith("exam-")) return;
const list = lessonWords(l);
if (!list.length) return;
const missed = l._missed || {};
if (!l._wmAuto) { l._wmAuto = true;
list.forEach(x => { if (missed[x.i]) { if (!repeat(x.w)) set(x.w, "r"); } else if ((l.id === "repeat" || x.w._rep) && repeat(x.w)) set(x.w, ""); }); }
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
const m = get(x.w) === b.dataset.m ? "" : b.dataset.m;
set(x.w, m); paint(r, m); vibrate("light");
});
});
el.querySelector("#wmAll").onclick = () => {
list.forEach(x => set(x.w, "k"));
el.querySelectorAll(".wm-row").forEach(r => paint(r, "k"));
vibrate("success");
};
}
function askSheet(l) {
return new Promise(res => {
if (!l || String(l.id).startsWith("exam-") || !lessonWords(l).length) return res();
if (typeof lessonView !== "undefined" && lessonView.hidden) return res();
if (typeof lesson !== "undefined" && lesson !== l) return res();
const inline0 = document.getElementById("wmBox"); if (inline0) inline0.hidden = true;
const w = document.createElement("div");
w.className = "wm-sheet";
w.innerHTML = `<div class="wm-sheet-card"><div class="wm" id="wmSheetBox"></div><button class="btn blue" id="wmSheetOk">Готово</button></div>`;
w._done = res;
document.body.appendChild(w);
finishBox(l, w.querySelector("#wmSheetBox"));
requestAnimationFrame(() => w.classList.add("show"));
w.querySelector("#wmSheetOk").onclick = () => {
w.classList.remove("show"); setTimeout(() => w.remove(), 250);
if (window.partsSkipIfKnown && partsSkipIfKnown(l)) {
if (typeof showToast === "function") showToast("Все слова урока запомнены — урок пройден! 🎉");
const nx = document.getElementById("finNext");
if (nx) { nx.textContent = "Дальше"; nx.onclick = () => showPath(); }
}
res();
};
});
}
function repeatFor(words, n) {
const have = new Set((words || []).map(w => norm(w.he)));
return repeatList().filter(v => !have.has(norm(v.he))).slice(-(n || 3));
}
function startRepeat() {
const ws = repeatList().slice(-12);
if (!ws.length) { showToast("Слов для повторения пока нет 👍"); return; }
const last = doneLessons().filter(id => /^a1-\d+-\d+$/.test(id)).pop() || "a1-1-1";
const get1 = (id) => getLesson(id).catch(() => ({ words: [] }));
Promise.all([get1(last), get1("a1-1-1")]).then(([d1, d2]) => {
const have = new Set(ws.map(w => norm(w.he)));
const pool = (d1.words || []).concat(d2.words || []).map(w => Object.assign({}, w, { he: g(w.he), tr: g(w.tr), ru: g(w.ru) }));
const pad = pool.filter(w => !have.has(norm(w.he)) && have.add(norm(w.he))).slice(0, Math.max(0, 6 - ws.length) + 3);
const words = ws.concat(pad);
if (words.length < 4) { showToast("Не получилось собрать повторение — проверь интернет 😕"); return; }
if (window.track) track("repeat_start");
const T = ["choose_translation", "listen", "choose_hebrew"];
const ex = [];
ws.forEach((_, i) => ex.push({ type: T[i % 3], word: i }));
if (words.length >= 3) ex.push({ type: "match_pairs" });
ws.forEach((_, i) => ex.push({ type: T[(i + 1) % 3], word: i }));
startLesson({ id: "repeat", level: "A1", title: "🔁 Повтори слова", words, newCount: ws.length, phrases: [], exercises: ex, review: true });
});
}
function pathHTML() {
const n = repeatList().length;
return n ? `<button class="p-soon p-repeat" id="p-repeat"><b>🔁 Повтори слова</b><span>${n}</span></button>` : "";
}
window.WordMarks = { get, set, known, repeat, repeatList, finishBox, startRepeat, pathHTML, norm, askSheet, repeatFor };
wrapCard();
window.addEventListener("DOMContentLoaded", wrapCard);
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== wordle.js ===== */
try {
(function () {
const LEN = 5, TRIES = 6, START = Date.UTC(2026, 10, 16);
const FINAL = { "ך": "כ", "ם": "מ", "ן": "נ", "ף": "פ", "ץ": "צ" };
const TO_FINAL = { "כ": "ך", "מ": "ם", "נ": "ן", "פ": "ף", "צ": "ץ" };
const KEYS = [["ק", "ר", "א", "ט", "ו", "ן", "ם", "פ"], ["ש", "ד", "ג", "כ", "ע", "י", "ח", "ל", "ך", "ף"], ["ז", "ס", "ב", "ה", "נ", "מ", "צ", "ת", "ץ"]];
const norm = (c) => FINAL[c] || c;
const view = () => document.getElementById("wordle");
let words = null, G = null;
function dayNum() { const d = new Date(); return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - START) / 864e5); }
function order(n) {
const a = Array.from({ length: n }, (_, i) => i); let s = 20261116;
const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
return a;
}
function todayWord() { const ord = order(words.length), d = ((dayNum() % words.length) + words.length) % words.length; return words[ord[d]]; }
const shape = (arr) => arr.map((c, i) => (i === LEN - 1 ? (TO_FINAL[norm(c)] || norm(c)) : norm(c)));
function score(guess, answer) {
const g = guess.map(norm), a = [...answer].map(norm), res = Array(LEN).fill(0), left = {};
a.forEach((c, i) => { if (g[i] === c) res[i] = 2; else left[c] = (left[c] || 0) + 1; });
g.forEach((c, i) => { if (res[i] !== 2 && left[c] > 0) { res[i] = 1; left[c]--; } });
return res;
}
function stats() { return Object.assign({ played: 0, won: 0, streak: 0, best: 0, dist: [0, 0, 0, 0, 0, 0], lastDay: null }, store.get("wordleStats", {})); }
window.openWordle = async function () {
if (typeof stopHomeBird === "function") stopHomeBird();
document.querySelectorAll("body > section").forEach(s => s.hidden = s.id !== "wordle");
if (tg && tg.BackButton) tg.BackButton.show();
const v = view();
if (!words) {
if (window.showLoading) showLoading(v, "Ищем слово дня"); else v.textContent = "Загрузка…";
try { words = (await fetch(`content/${COURSE_LANG}/wordle.json`).then(r => r.json())).words; }
catch (e) { v.innerHTML = `<p class="task">Не удалось загрузить слово дня 😕</p>`; return; }
}
const day = dayNum(), saved = store.get("wordle", null);
const w = todayWord();
G = saved && saved.day === day && saved.w === w.w ? saved : { day, w: w.w, rows: [], done: false, won: false, hint: false };
G.word = w; G.cur = [];
render();
};
function save() { const { word, cur, ...rest } = G; store.set("wordle", rest); }
function render() {
const v = view();
v.innerHTML = `
      <div class="wd-top"><button class="mg-back wd-back" id="wdBack" aria-label="Назад">‹</button><div class="wd-title">Вордл <span>слово дня</span></div>
        <button class="wd-help" id="wdHelp" aria-label="Как играть">?</button></div>
      <div class="wd-sub" id="wdSub">${G.done ? "" : "Угадай слово на иврите из 5 букв за 6 попыток"}</div>
      <div class="wd-grid" id="wdGrid" dir="rtl">${Array.from({ length: TRIES }, (_, r) =>
`<div class="wd-row" data-r="${r}">${Array.from({ length: LEN }, () => `<div class="wd-cell"></div>`).join("")}</div>`).join("")}</div>
      <div class="wd-hint" id="wdHint"></div>
      <div id="wdBottom"></div>`;
G.rows.forEach((row, r) => paintRow(r, row.g, row.s, false));
document.getElementById("wdHelp").onclick = help;
document.getElementById("wdBack").onclick = () => window.goBack ? goBack() : showHome();
if (G.done) showResult(false); else keyboard();
hintLine();
}
function hintLine() {
const h = document.getElementById("wdHint");
if (!h) return;
if (G.hint || G.done) { h.innerHTML = G.hint && !G.done ? `💡 Перевод: <b>${g(G.word.ru)}</b>` : ""; return; }
h.innerHTML = `<button class="wd-hint-b" id="wdHintB">💡 Подсказка: перевод</button>`;
document.getElementById("wdHintB").onclick = () => { G.hint = true; save(); hintLine(); vibrate("light"); };
}
function rowEl(r) { return document.querySelector(`.wd-row[data-r="${r}"]`); }
function paintRow(r, guess, sc, animate) {
const cells = rowEl(r).children, shown = shape(guess);
[...cells].forEach((c, i) => {
c.textContent = shown[i];
const cls = ["wd-no", "wd-near", "wd-ok"][sc[i]];
if (!animate) { c.className = "wd-cell " + cls; return; }
c.className = "wd-cell full";
c.style.animationDelay = (i * 0.22) + "s";
c.classList.add("wd-flip");
setTimeout(() => { c.classList.add(cls); }, i * 220 + 250);
});
}
function typing() {
const r = G.rows.length; if (r >= TRIES) return;
const cells = rowEl(r).children, shown = shape(G.cur.concat(Array(LEN - G.cur.length).fill(""))).map((c, i) => (i < G.cur.length ? c : ""));
[...cells].forEach((c, i) => {
const had = c.textContent;
c.textContent = shown[i];
c.className = "wd-cell" + (shown[i] ? " full" : "");
if (shown[i] && !had && window.HAnim) HAnim.pop(c);
});
}
function keyboard() {
const used = {};
G.rows.forEach(row => row.g.forEach((c, i) => { const k = norm(c); used[k] = Math.max(used[k] != null ? used[k] : -1, row.s[i]); }));
const st = (k) => { const u = used[norm(k)]; return u === 2 ? " wd-ok" : u === 1 ? " wd-near" : u === 0 ? " wd-no" : ""; };
document.getElementById("wdBottom").innerHTML = `<div class="wd-kb" dir="rtl">${KEYS.map((row, i) => `<div class="wd-kr">${row.map(k =>
`<button class="wd-k${st(k)}" data-k="${k}">${k}</button>`).join("")}${i === 2 ? `<button class="wd-k wd-del" data-k="del" aria-label="Стереть">⌫</button>` : ""}</div>`).join("")}</div>
      <button class="btn blue wd-enter" id="wdEnter">Проверить</button>`;
document.querySelectorAll(".wd-k").forEach(b => b.onpointerdown = (e) => { e.preventDefault(); press(b.dataset.k); });
document.getElementById("wdEnter").onclick = enter;
}
function press(k) {
if (!G || G.done) return;
if (k === "del") G.cur.pop();
else if (G.cur.length < LEN) G.cur.push(k);
vibrate("light"); typing();
}
document.addEventListener("keydown", (e) => {
const v = view(); if (!v || v.hidden || !G || G.done) return;
if (e.key === "Enter") { e.preventDefault(); enter(); }
else if (e.key === "Backspace") { e.preventDefault(); press("del"); }
else if (/^[א-ת]$/.test(e.key)) press(e.key);
});
function enter() {
if (!G || G.done || G._busy) return;
const r = G.rows.length;
if (G.cur.length < LEN) {
const row = rowEl(r); row.classList.remove("wd-shake"); void row.offsetWidth; row.classList.add("wd-shake");
vibrate("warning"); showToast("Нужно 5 букв"); return;
}
const guess = [...G.cur], sc = score(guess, G.word.w);
G.rows.push({ g: guess, s: sc }); G.cur = [];
G._busy = true;
paintRow(r, guess, sc, true);
playSound("pop");
const won = sc.every(x => x === 2), over = won || G.rows.length >= TRIES;
setTimeout(() => {
G._busy = false;
if (over) finish(won); else { keyboard(); save(); }
}, LEN * 220 + 450);
}
function finish(won) {
G.done = true; G.won = won;
const s = stats(), day = G.day;
if (s.lastDay !== day) {
s.played++;
if (won) { s.won++; s.dist[G.rows.length - 1]++; s.streak = s.lastWinDay === day - 1 ? s.streak + 1 : 1; s.best = Math.max(s.best, s.streak); s.lastWinDay = day; }
else s.streak = 0;
s.lastDay = day;
store.set("wordleStats", s);
if (won) {
const pts = (TRIES + 1 - G.rows.length) * 10 / (G.hint ? 2 : 1);
G.pts = pts; store.set(todayKey(), store.get(todayKey(), 0) + pts);
}
}
save();
if (won) {
const row = rowEl(G.rows.length - 1);
[...row.children].forEach((c, i) => { c.style.animationDelay = (i * 0.09) + "s"; c.classList.remove("wd-flip"); c.classList.add("wd-win"); });
playSound("finish"); vibrate("success");
if (window.HAnim) HAnim.confetti({ size: "big" });
} else { playSound("wrong"); vibrate("error"); }
setTimeout(() => showResult(true), won ? 900 : 500);
}
function showResult(fresh) {
const w = G.word, s = stats(), won = G.won, n = G.rows.length;
document.getElementById("wdSub").textContent = won ? `Угадано с ${n}-й попытки${G.hint ? " (с подсказкой)" : ""}!` : "Попытки кончились — вот это слово:";
hintLine();
const max = Math.max(1, ...s.dist);
document.getElementById("wdBottom").innerHTML = `
      <div class="wd-res${fresh ? " fresh" : ""}">
        <div class="wd-bird" id="wdBird"></div>
        <div class="wd-word" dir="rtl">${w.he}</div>
        <div class="wd-tr"><span class="tr">${w.tr}</span> <button class="listen small" id="wdSay" aria-label="Послушать">${SPK}</button></div>
        <div class="wd-ru">${g(w.ru)}</div>
        ${won && G.pts ? `<div class="wd-pts">+${G.pts} очков</div>` : ""}
        <div class="wd-stats">
          <div><b>${s.played}</b><span>сыграно</span></div><div><b>${s.played ? Math.round(s.won / s.played * 100) : 0}%</b><span>побед</span></div>
          <div><b>${s.streak}</b><span>подряд</span></div><div><b>${s.best}</b><span>рекорд</span></div>
        </div>
        <div class="wd-dist">${s.dist.map((c, i) => `<div class="wd-dr"><i>${i + 1}</i><b class="${won && n === i + 1 ? "me" : ""}" style="--w:${Math.max(8, c / max * 100)}%">${c}</b></div>`).join("")}</div>
        <div class="wd-next">Новое слово через <b id="wdLeft"></b></div>
        <button class="btn blue" id="wdShare">Поделиться результатом</button>
        <button class="btn ghost" id="wdHome">${window.openMinigames ? "К мини-играм" : "На главную"}</button>
      </div>`;
const say = () => speak(w.he, { audio: w.audio });
document.getElementById("wdSay").onclick = say; if (fresh) setTimeout(say, 400);
document.getElementById("wdShare").onclick = share;
document.getElementById("wdHome").onclick = () => (window.openMinigames ? openMinigames() : showHome());
if (window.HAnim) HAnim.mascot(document.getElementById("wdBird"), won ? (fresh ? "cheer" : "happy") : "sad", { size: 90 });
const left = document.getElementById("wdLeft");
const tick = () => {
if (!left.isConnected) return clearInterval(t);
const d = new Date(), ms = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1) - d;
const h = Math.floor(ms / 36e5), m = Math.floor(ms % 36e5 / 6e4);
left.textContent = `${h} ч ${String(m).padStart(2, "0")} мин`;
};
const t = setInterval(tick, 30000); tick();
}
function share() {
const grid = G.rows.map(r => [...r.s].reverse().map(x => ["⬜", "🟨", "🟩"][x]).join("")).join("\n");
const text = `Hirbis · Вордл на иврите #${G.day + 1} — ${G.won ? G.rows.length : "X"}/${TRIES}${G.hint ? " 💡" : ""}\n${grid}`;
const link = "https://t.me/HIRBIS_APP_Bot";
if (tg && tg.openTelegramLink) { tg.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`); return; }
if (navigator.clipboard) navigator.clipboard.writeText(text + "\n" + link).then(() => showToast("Скопировано — вставь другу 📋")).catch(() => {});
}
function help() {
const old = document.getElementById("wdHow"); if (old) old.remove();
const s = document.createElement("div");
s.id = "wdHow";
s.innerHTML = `<div class="pt-card"><div class="pt-h">Как играть</div>
      <p>Угадай слово на иврите из 5 букв. После каждой попытки клетки покажут:</p>
      <div class="wd-ex" dir="rtl"><span class="wd-cell wd-ok">ש</span><span class="wd-cell">ל</span><span class="wd-cell wd-near">ו</span><span class="wd-cell">ם</span><span class="wd-cell wd-no">ת</span></div>
      <p>🟩 буква на своём месте · 🟨 есть в слове, но в другом месте · ⬜ такой буквы нет.</p>
      <p>Слова — из нашего курса. Конечные буквы (ך ם ן ף ץ) — та же буква, в конце слова они ставятся сами. Пишется справа налево.</p>
      <p>Каждый день — новое слово, одно на всех. Чем быстрее угадаешь, тем больше очков.</p>
      <button class="btn blue" id="wdHowOk">Понятно</button></div>`;
document.body.appendChild(s);
requestAnimationFrame(() => s.classList.add("show"));
const close = () => { s.classList.remove("show"); setTimeout(() => s.remove(), 250); };
s.onclick = (e) => { if (e.target === s) close(); };
document.getElementById("wdHowOk").onclick = close;
}
const card = document.getElementById("go-wordle");
if (card) card.onclick = () => openWordle();
window.wordleTodayDone = () => { const s = store.get("wordle", null); return !!(s && s.day === dayNum() && s.done); };
const prevToday = window.updateToday;
window.updateToday = function () { prevToday(); if (card) card.classList.toggle("done", wordleTodayDone()); };
if (card) card.classList.toggle("done", wordleTodayDone());
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== minigames.js ===== */
try {
(function () {
const view = () => document.getElementById("minigames");
let mgView = null;
let wdFromMenu = false;
const WORDLE_IC = (() => {
const C = { g: ["#58cc02", "#46a302"], y: ["#ffc800", "#e5a400"], n: ["#c5ced8", "#a8b3bf"] };
const rows = [["n", "y", "n"], ["y", "g", "n"], ["g", "g", "g"]], letters = [["ת", "ל", "ב"], ["ש", "ו", "ר"], ["ם", "ו", "ל"]];
let s = "";
rows.forEach((r, j) => r.forEach((k, i) => {
const x = 4 + i * 16, y = 4 + j * 16;
s += `<rect x="${x}" y="${y + 1.5}" width="14" height="14" rx="3" fill="${C[k][1]}"/><rect x="${x}" y="${y}" width="14" height="13" rx="3" fill="${C[k][0]}"/>` +
`<text x="${x + 7}" y="${y + 10}" text-anchor="middle" font-size="9" font-weight="800" fill="#fff" font-family="Arial, sans-serif">${letters[j][i]}</text>`;
}));
return `<svg viewBox="0 0 56 56" width="44" height="44" aria-hidden="true">${s}</svg>`;
})();
const balance = () => (window.Eco ? Eco.bur() : 0);
async function spend() {
if (!window.Eco) return false;
const r = await Eco.spend("minigame", "wheel");
if (r.need) { need(Eco.PRICE, r.need); return false; }
if (r.error) { showToast(r.error); return false; }
return true;
}
function refreshChips() { if (window.Eco) Eco.paint(); }
const chip = () => `<span class="mg-chip" aria-label="Бурекасы">🥐 <b data-bur>${balance()}</b></span>`;
function need(price, short) {
if (window.Eco) Eco.needSheet("bur", short != null ? short : Math.max(1, price - balance()));
}
window.Wallet = { balance, spend, need, chip, refresh: refreshChips };
function show() {
if (typeof stopHomeBird === "function") stopHomeBird();
document.querySelectorAll("body > section").forEach(s => s.hidden = s.id !== "minigames");
if (tg && tg.BackButton) tg.BackButton.show();
}
window.openMinigames = function () {
show();
mgView = "menu";
const wdDone = typeof window.wordleTodayDone === "function" && wordleTodayDone();
const price = window.WHEEL_PRICE || 30;
const going = window.wheelInProgress && wheelInProgress();
view().innerHTML = `
      <div class="mg-top"><button class="mg-back" id="mgBack" aria-label="Назад">‹</button><div class="mg-title">Мини-игры</div><span></span></div>
      <div class="mg-wallet">
        <button class="mg-wl" data-eco="bur"><span class="mg-coin">🥐</span><span class="mg-wallet-t"><b data-bur>${balance()}</b><span>бурекасов</span></span></button>
        <button class="mg-wl gem" data-eco="gems"><span class="mg-coin">💎</span><span class="mg-wallet-t"><b data-gems>${window.Eco ? Eco.gems() : 0}</b><span>хибриллиантов</span></span></button>
      </div>
      <div class="mg-note">🥐 — за уроки. Игры их тратят, а рейтинг не трогают.</div>
      <button class="mg-game" id="mgWordle">
        <span class="mg-ic mg-ic-wd">${WORDLE_IC}</span>
        <span class="mg-tx"><b>Вордл · слово дня</b><small>Угадай слово за 6 попыток</small></span>
        <span class="mg-price ${wdDone ? "ok" : "free"}">${wdDone ? "✓ сегодня" : "бесплатно"}</span>
      </button>
      <button class="mg-game" id="mgWheel">
        <span class="mg-ic mg-ic-ww" dir="rtl"><i>ש</i><i>ל</i><i>ו</i><i>ם</i></span>
        <span class="mg-tx"><b>Буквы по кругу</b><small>Веди пальцем по буквам — собери слова</small></span>
        <span class="mg-price">${going ? "продолжить" : price + " 🥐"}</span>
      </button>`;
document.getElementById("mgBack").onclick = () => { mgView = null; showHome(); };
if (window.Eco) Eco.refresh();
document.getElementById("mgWordle").onclick = () => { wdFromMenu = true; mgView = null; openWordle(); };
document.getElementById("mgWheel").onclick = () => { if (window.openWheel) { mgView = "wheel"; openWheel(view()); } };
if (!going && window.wheelStatus) wheelStatus().then(st => {
const b = document.getElementById("mgWheel"); if (!b || st.ok) return;
const total = st.doneLessons + st.need, pct = total ? Math.round(st.doneLessons / total * 100) : 0;
b.classList.add("locked");
b.querySelector(".mg-price").textContent = "🔒";
b.querySelector(".mg-tx small").textContent = "Откроется, когда выучишь больше слов";
b.insertAdjacentHTML("afterend", `<div class="mg-lock" id="mgLock">
          <div class="mg-lock-bar"><i style="width:${pct}%"></i></div>
          <div class="mg-lock-t">Пройди ещё <b>${st.need} ${lessonsWord(st.need)}</b></div>
          <button class="btn blue" id="mgLockGo">🎯 К урокам</button></div>`);
b.onclick = () => { vibrate("warning"); const l = document.getElementById("mgLock"); if (l && window.HAnim) HAnim.shake(l); };
document.getElementById("mgLockGo").onclick = () => { mgView = null; showPath(); };
}).catch(() => {});
};
function lessonsWord(n) { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? "урок" : a >= 2 && a <= 4 && (b < 12 || b > 14) ? "урока" : "уроков"; }
window.mgSetView = (v) => { mgView = v; };
window.addEventListener("hirbis:back", () => {
if (mgView === "wheel" || wdFromMenu) { wdFromMenu = false; openMinigames(); }
else mgView = null;
});
const watch = (id, fn) => { const el = document.getElementById(id); if (el) new MutationObserver(() => { if (el.hidden) fn(); }).observe(el, { attributes: true, attributeFilter: ["hidden"] }); };
watch("minigames", () => { mgView = null; });
watch("wordle", () => { setTimeout(() => { wdFromMenu = false; }, 0); });
const card = document.getElementById("go-games");
if (card) card.onclick = () => openMinigames();
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== wordwheel.js ===== */
try {
(function () {
const PRICE = 30, MAX_W = 8, MAX_H = 7, MAX_WORDS = 6;
window.WHEEL_PRICE = PRICE;
const FINAL = { "ך": "כ", "ם": "מ", "ן": "נ", "ף": "פ", "ץ": "צ" };
const TO_FINAL = { "כ": "ך", "מ": "ם", "נ": "ן", "פ": "ף", "צ": "ץ" };
const norm = (c) => FINAL[c] || c;
const shape = (s) => [...s].map((c, i, a) => (i === a.length - 1 ? (TO_FINAL[c] || c) : c)).join("");
const shuf = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let COURSE = null, BY = null;
let R = null, box = null, els = [], path = [], drawing = false, ptr = null, busy = false;
const MIN_WORDS = 3;
let MIN_BASE = 5;
const cache = new Map();
function entry(w) {
if (!w || !w.he || !w.ru || /[{}\/'׳"״]/.test(w.he)) return null;
const plain = w.he.replace(/־/g, " ").replace(/[֑-ׇ]/g, "").replace(/[?!.,]/g, "").trim();
if (!/^[א-ת]{2,6}$/.test(plain)) return null;
return { key: [...plain].map(norm).join(""), he: w.he, tr: w.tr || "", ru: w.ru, audio: w.audio };
}
async function loadDict() {
if (COURSE) return;
const c = (typeof course !== "undefined" && course) || await fetch(`content/${COURSE_LANG}/course.json`).then(r => r.json());
const ids = [];
c.chapters.forEach(ch => (ch.levels || []).forEach(l => (l.lessons || []).forEach(id => ids.push(id))));
const get = (id) => (window.getLesson ? getLesson(id) : fetch(`content/${COURSE_LANG}/lessons/${id}.json`).then(r => r.json()));
const lessons = await Promise.all(ids.map(id => get(id).catch(() => null)));
BY = new Map();
COURSE = ids.map((id, i) => {
const L = lessons[i] || { words: [] }, words = L.words || [], n = L.newCount || words.length;
const conv = (list) => list.map(entry).filter(Boolean).map(e => { if (!BY.has(e.key)) BY.set(e.key, e); return BY.get(e.key); });
return { id, all: conv(words), fresh: conv(words.slice(0, n)), half: conv(words.slice(0, Math.ceil(n / 2))) };
});
}
function fits(w, base) {
const cnt = {};
for (const ch of base) cnt[ch] = (cnt[ch] || 0) + 1;
for (const ch of w) { if (!cnt[ch]) return false; cnt[ch]--; }
return true;
}
function progress() { return { done: new Set(store.get("done", []) || []), parts: store.get("parts", {}) || {} }; }
function knownWords(prog) {
prog = prog || progress();
const known = new Map(); let last = -1;
COURSE.forEach((L, i) => {
const p = +prog.parts[L.id] || 0;
const list = prog.done.has(L.id) ? L.all : p >= 2 ? L.fresh : p === 1 ? L.half : null;
if (!list) return;
last = i;
list.forEach(e => known.set(e.key, e));
});
return { known, last };
}
function rounds(k) {
const sig = MIN_BASE + ":" + k.last + ":" + [...k.known.keys()].sort().join(",");
if (cache.has(sig)) return cache.get(sig);
const pool = new Map();
k.known.forEach(e => { if (e.key.length >= MIN_BASE) pool.set(e.key, e); });
for (let i = 0; i <= k.last; i++) COURSE[i].all.forEach(e => { if (e.key.length >= MIN_BASE && !pool.has(e.key)) pool.set(e.key, e); });
const words = [...k.known.values()], out = [];
pool.forEach(b => {
const sub = words.filter(w => fits(w.key, b.key));
if (sub.length < MIN_WORDS) return;
for (let t = 0; t < 6; t++) if (layout(order(sub)).length >= MIN_WORDS) { out.push({ b, sub }); return; }
});
cache.set(sig, out);
return out;
}
const order = (sub) => shuf(sub).sort((a, c) => c.key.length - a.key.length);
window.wheelStatus = async function () {
await loadDict();
const prog = progress(), k = knownWords(prog), n = rounds(k).length;
const doneLessons = COURSE.filter(L => prog.done.has(L.id)).length;
if (n) return { ok: true, rounds: n, need: 0, doneLessons, known: k.known.size };
const sim = { done: new Set(prog.done), parts: prog.parts };
let need = 0;
for (const L of COURSE) {
if (sim.done.has(L.id)) continue;
sim.done.add(L.id); need++;
if (rounds(knownWords(sim)).length) break;
}
return { ok: false, rounds: 0, need, doneLessons, known: k.known.size };
};
function fits(w, base) {
const cnt = {};
for (const ch of base) cnt[ch] = (cnt[ch] || 0) + 1;
for (const ch of w) { if (!cnt[ch]) return false; cnt[ch]--; }
return true;
}
function layout(list) {
const cells = new Map(), placed = [];
const at = (x, y) => cells.get(x + "," + y);
const box = () => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; cells.forEach((_, k) => { const [x, y] = k.split(",").map(Number); a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); }); return { x0: a, x1: b, y0: c, y1: d }; };
function put(w, x, y, dir) {
const dx = dir === "h" ? 1 : 0, dy = dir === "h" ? 0 : 1, n = w.key.length;
for (let k = 0; k < n; k++) {
const kk = (x + k * dx) + "," + (y + k * dy), c = cells.get(kk) || { ch: w.key[k], fin: false };
c[dir] = true; if (k === n - 1) c.fin = true;
cells.set(kk, c);
}
placed.push({ key: w.key, x, y, dir });
}
function can(key, x, y, dir) {
const dx = dir === "h" ? 1 : 0, dy = dir === "h" ? 0 : 1, n = key.length;
if (at(x - dx, y - dy) || at(x + n * dx, y + n * dy)) return -1;
let cross = 0;
for (let k = 0; k < n; k++) {
const cx = x + k * dx, cy = y + k * dy, c = at(cx, cy);
if (c) {
if (c.ch !== key[k] || c[dir]) return -1;
if (TO_FINAL[key[k]] && (k === n - 1) !== c.fin) return -1;
cross++;
} else if (at(cx + dy, cy + dx) || at(cx - dy, cy - dx)) return -1;
}
if (!cross) return -1;
const b = box(), x0 = Math.min(b.x0, x), x1 = Math.max(b.x1, x + (n - 1) * dx), y0 = Math.min(b.y0, y), y1 = Math.max(b.y1, y + (n - 1) * dy);
if (x1 - x0 + 1 > MAX_W || y1 - y0 + 1 > MAX_H) return -1;
return (x1 - x0 + 1) * (y1 - y0 + 1) - cross * 6;
}
put(list[0], 0, 0, "h");
for (const w of list.slice(1)) {
if (placed.length >= MAX_WORDS) break;
let best = null;
placed.forEach(p => {
for (let i = 0; i < p.key.length; i++) for (let j = 0; j < w.key.length; j++) {
if (p.key[i] !== w.key[j]) continue;
const dir = p.dir === "h" ? "v" : "h";
const cx = p.dir === "h" ? p.x + i : p.x, cy = p.dir === "h" ? p.y : p.y + i;
const x = dir === "h" ? cx - j : cx, y = dir === "h" ? cy : cy - j;
const sc = can(w.key, x, y, dir);
if (sc >= 0 && (!best || sc < best.sc || (sc === best.sc && Math.random() < .5))) best = { x, y, dir, sc };
}
});
if (best) put(w, best.x, best.y, best.dir);
}
return placed;
}
function makeRound() {
const st = store.get("wheel", {}), seen = st.seen || [];
const all = rounds(knownWords());
if (!all.length) return null;
let pool = all.filter(x => !seen.includes(x.b.key));
if (!pool.length) { const far = Math.max(...all.map(x => seen.indexOf(x.b.key))); pool = all.filter(x => seen.indexOf(x.b.key) === far); }
for (let t = 0; t < 40; t++) {
const { b, sub } = pool[Math.floor(Math.random() * pool.length)];
const placed = layout(order(sub));
if (placed.length < MIN_WORDS) continue;
let letters = shuf([...b.key]);
for (let k = 0; k < 5 && letters.join("") === b.key; k++) letters = shuf(letters);
return { base: b.key, words: placed, letters, found: [], open: [], bonus: [], hintFree: true, done: false };
}
return null;
}
function save() { const st = store.get("wheel", {}); st.round = R; store.set("wheel", st); }
window.wheelInProgress = () => { const r = (store.get("wheel", {}) || {}).round; return !!(r && !r.done); };
window.openWheel = async function (el) {
box = el;
if (window.mgSetView) mgSetView("wheel");
if (!COURSE) {
if (window.showLoading) showLoading(box, "Раскладываем буквы"); else box.textContent = "Загрузка…";
try { await loadDict(); } catch (e) { box.innerHTML = `<p class="task">Не удалось загрузить слова 😕</p>`; return; }
}
const saved = (store.get("wheel", {}) || {}).round;
if (saved && !saved.done && saved.words.every(w => BY.has(w.key))) { R = saved; render(); return; }
newRound();
};
let paying = false;
async function newRound() {
if (!window.Wallet || paying) return;
const r = makeRound();
if (!r) { showToast("🔒 Выучи ещё слова — и игра откроется"); if (window.openMinigames) openMinigames(); return; }
paying = true;
const ok = await Wallet.spend(PRICE);
paying = false;
if (!ok) { if (!document.getElementById("wwBoard") && window.openMinigames) openMinigames(); return; }
R = r;
const st = store.get("wheel", {});
st.seen = [r.base, ...(st.seen || []).filter(k => k !== r.base)].slice(0, 300);
st.round = R; store.set("wheel", st);
showToast(`−${PRICE} 🥐 · удачи!`);
render();
}
function render() {
box.innerHTML = `
      <div class="mg-top"><button class="mg-back" id="wwBack" aria-label="Назад">‹</button><div class="mg-title">Буквы по кругу</div>${Wallet.chip()}</div>
      <div class="ww-board" id="wwBoard"></div>
      <div class="ww-info" id="wwInfo">${R.found.length ? "" : `<span class="ww-tip">👆 Веди пальцем по буквам</span>`}</div>
      <div class="ww-play" id="wwPlay">
        <div class="ww-word" id="wwWord" dir="rtl"></div>
        <div class="ww-wheel" id="wwWheel"><svg class="ww-lines" id="wwLines"></svg></div>
        <button class="ww-tool ww-shuf" id="wwShuf" aria-label="Перемешать">🔀</button>
        <button class="ww-tool ww-hint" id="wwHint" aria-label="Подсказка">💡<i id="wwHintP"></i></button>
      </div>`;
document.getElementById("wwBack").onclick = () => openMinigames();
drawBoard();
buildWheel();
hintBadge();
document.getElementById("wwShuf").onclick = shuffle;
document.getElementById("wwHint").onclick = hint;
if (R.done) showWin(false);
}
function cellMap() {
const m = new Map();
R.words.forEach(w => {
const n = w.key.length;
for (let k = 0; k < n; k++) {
const x = w.x + (w.dir === "h" ? k : 0), y = w.y + (w.dir === "h" ? 0 : k), id = x + "," + y;
const c = m.get(id) || { x, y, ch: w.key[k], fin: false, words: [] };
if (k === n - 1) c.fin = true;
c.words.push(w.key); m.set(id, c);
}
});
return m;
}
function drawBoard() {
const m = cellMap(), all = [...m.values()];
const x0 = Math.min(...all.map(c => c.x)), x1 = Math.max(...all.map(c => c.x)), y0 = Math.min(...all.map(c => c.y)), y1 = Math.max(...all.map(c => c.y));
const cols = x1 - x0 + 1, rows = y1 - y0 + 1;
const b = document.getElementById("wwBoard");
const size = Math.max(30, Math.min(46, Math.floor((Math.min(window.innerWidth, 460) - 40) / cols) - 4, Math.floor(260 / rows) - 4));
b.style.setProperty("--ww-c", size + "px");
b.style.gridTemplateColumns = `repeat(${cols}, var(--ww-c))`;
b.style.gridTemplateRows = `repeat(${rows}, var(--ww-c))`;
b.innerHTML = all.map(c => {
const shown = c.fin && TO_FINAL[c.ch] ? TO_FINAL[c.ch] : c.ch;
const found = c.words.some(k => R.found.includes(k)), open = R.open.includes(c.x + "," + c.y);
return `<div class="ww-cell${found ? " on" : open ? " peek" : ""}" data-id="${c.x},${c.y}" style="grid-column:${x1 - c.x + 1};grid-row:${c.y - y0 + 1}">${found || open ? shown : ""}</div>`;
}).join("");
b.querySelectorAll(".ww-cell").forEach(el => el.onclick = () => {
const c = m.get(el.dataset.id), k = c && c.words.find(k => R.found.includes(k));
if (k) { info(BY.get(k)); say(BY.get(k)); }
});
}
function reveal(key) {
const w = R.words.find(w => w.key === key); if (!w) return;
const m = cellMap();
for (let k = 0; k < key.length; k++) {
const x = w.x + (w.dir === "h" ? k : 0), y = w.y + (w.dir === "h" ? 0 : k);
const el = document.querySelector(`.ww-cell[data-id="${x},${y}"]`), c = m.get(x + "," + y);
if (!el) continue;
setTimeout(() => {
el.textContent = c.fin && TO_FINAL[c.ch] ? TO_FINAL[c.ch] : c.ch;
el.classList.remove("peek"); el.classList.add("on", "ww-pop");
}, k * 90);
}
}
function geom() {
const wh = document.getElementById("wwWheel"), D = wh.clientWidth || 250, n = R.letters.length;
const rad = D / 2 - (n > 5 ? 38 : 40);
return { D, pos: R.letters.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return { x: D / 2 + rad * Math.cos(a), y: D / 2 + rad * Math.sin(a) }; }) };
}
function buildWheel() {
const wh = document.getElementById("wwWheel");
els.forEach(e => e.remove()); els = [];
R.letters.forEach(ch => { const e = document.createElement("div"); e.className = "ww-l"; e.setAttribute("dir", "rtl"); e.textContent = ch; wh.appendChild(e); els.push(e); });
place();
wh.onpointerdown = down; wh.onpointermove = move; wh.onpointerup = up; wh.onpointercancel = up;
window.addEventListener("resize", place);
}
function place() {
if (!document.getElementById("wwWheel")) return;
const { pos } = geom();
els.forEach((e, i) => { e.style.left = pos[i].x + "px"; e.style.top = pos[i].y + "px"; });
lines();
}
function local(e) { const r = document.getElementById("wwWheel").getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
function hit(p) {
const { pos } = geom(), r = (els[0] ? els[0].offsetWidth : 60) / 2 + 4;
let best = -1, bd = 1e9;
pos.forEach((q, i) => { const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < r && d < bd) { bd = d; best = i; } });
return best;
}
function down(e) {
if (busy || R.done) return;
const p = local(e), i = hit(p);
if (i < 0) return;
e.preventDefault();
try { e.currentTarget.setPointerCapture(e.pointerId); } catch (er) {}
drawing = true; path = [i]; ptr = p;
vibrate("light"); playSound("pop");
paint();
}
function move(e) {
if (!drawing) return;
ptr = local(e);
const i = hit(ptr);
if (i >= 0) {
if (path.length > 1 && path[path.length - 2] === i) { path.pop(); vibrate("light"); }
else if (!path.includes(i)) { path.push(i); vibrate("light"); playSound("pop"); }
}
paint();
}
function up() {
if (!drawing) return;
drawing = false; ptr = null;
const word = path.map(i => R.letters[i]).join("");
path = [];
paint(word);
if (word.length >= 2) check(word);
}
function paint(keepWord) {
els.forEach((e, i) => e.classList.toggle("sel", path.includes(i)));
const w = document.getElementById("wwWord");
const s = keepWord != null ? keepWord : path.map(i => R.letters[i]).join("");
w.textContent = shape(s);
w.classList.toggle("show", !!s);
lines();
}
function lines() {
const svg = document.getElementById("wwLines"); if (!svg) return;
const { D, pos } = geom();
svg.setAttribute("viewBox", `0 0 ${D} ${D}`);
const pts = path.map(i => pos[i]);
if (drawing && ptr && pts.length) pts.push(ptr);
svg.innerHTML = pts.length > 1 ? `<polyline points="${pts.map(p => p.x.toFixed(1) + "," + p.y.toFixed(1)).join(" ")}"/>` : "";
}
function check(word) {
const w = document.getElementById("wwWord");
const inGrid = R.words.some(x => x.key === word);
if (inGrid && !R.found.includes(word)) {
R.found.push(word); save();
reveal(word);
const e = BY.get(word);
info(e); say(e);
playSound("right"); vibrate("success");
w.classList.add("ok");
setTimeout(() => { w.classList.remove("ok", "show"); w.textContent = ""; }, 700);
if (R.found.length === R.words.length) win();
return;
}
if (inGrid || R.bonus.includes(word)) { bad(g("Это слово уже есть 👍"), false); return; }
if (knownWords().known.has(word)) {
R.bonus.push(word); save();
const e = BY.get(word);
info(e, "⭐ Бонус"); say(e);
playSound("right"); vibrate("success");
w.classList.add("ok");
setTimeout(() => { w.classList.remove("ok", "show"); w.textContent = ""; }, 700);
return;
}
bad("Такого слова нет в уроках", true);
}
function bad(text, wrong) {
const w = document.getElementById("wwWord");
w.classList.remove("ww-shake"); void w.offsetWidth; w.classList.add("ww-shake", "no");
if (wrong) { playSound("wrong"); vibrate("error"); } else vibrate("warning");
document.getElementById("wwInfo").innerHTML = `<span class="ww-tip">${text}</span>`;
setTimeout(() => { w.classList.remove("no", "show", "ww-shake"); w.textContent = ""; }, 650);
}
function info(e, tag) {
const el = document.getElementById("wwInfo"); if (!el || !e) return;
el.innerHTML = `<div class="ww-found${tag ? " bonus" : ""}">${tag ? `<small>${tag}</small>` : ""}<span class="ww-he" dir="rtl">${e.he}</span>
      <span class="ww-ru"><span class="tr">${e.tr}</span> — <b>${g(e.ru)}</b></span><button class="listen small" id="wwSay" aria-label="Послушать">${SPK}</button></div>`;
document.getElementById("wwSay").onclick = () => say(e);
}
const say = (e) => { if (e && typeof speak === "function") speak(e.he, { audio: e.audio }); };
function shuffle() {
if (drawing || R.done) return;
const n = R.letters.length;
let perm = shuf([...Array(n).keys()]);
for (let k = 0; k < 5 && perm.every((p, i) => p === i); k++) perm = shuf(perm);
const L = [], E = [];
perm.forEach((to, from) => { L[to] = R.letters[from]; E[to] = els[from]; });
R.letters = L; els = E; save();
place(); vibrate("light");
}
function hintBadge() {
const p = document.getElementById("wwHintP"); if (!p) return;
p.textContent = R.hintFree ? "1" : "0";
p.classList.toggle("paid", !R.hintFree);
const b = document.getElementById("wwHint"); if (b) b.classList.toggle("used", !R.hintFree);
}
function hint() {
if (R.done || busy) return;
if (!R.hintFree) { showToast("Подсказка уже использована — ещё будет в новом раунде"); vibrate("warning"); return; }
const m = cellMap();
const closed = [...m.values()].filter(c => !R.open.includes(c.x + "," + c.y) && !c.words.some(k => R.found.includes(k)));
if (!closed.length) return;
R.hintFree = false;
const c = closed[Math.floor(Math.random() * closed.length)], id = c.x + "," + c.y;
R.open.push(id);
const el = document.querySelector(`.ww-cell[data-id="${id}"]`);
if (el) { el.textContent = c.fin && TO_FINAL[c.ch] ? TO_FINAL[c.ch] : c.ch; el.classList.add("peek", "ww-pop"); }
vibrate("light"); hintBadge();
R.words.forEach(w => {
if (R.found.includes(w.key)) return;
let all = true;
for (let k = 0; k < w.key.length; k++) { const x = w.x + (w.dir === "h" ? k : 0), y = w.y + (w.dir === "h" ? 0 : k); if (!R.open.includes(x + "," + y)) all = false; }
if (all) { R.found.push(w.key); reveal(w.key); info(BY.get(w.key)); say(BY.get(w.key)); }
});
save();
if (R.found.length === R.words.length) win();
}
function win() {
R.done = true; save();
busy = true;
setTimeout(() => { busy = false; playSound("finish"); vibrate("success"); if (window.HAnim) HAnim.confetti({ size: "big" }); showWin(true); }, 900);
}
function showWin(fresh) {
const play = document.getElementById("wwPlay");
document.getElementById("wwInfo").innerHTML = "";
play.innerHTML = `<div class="ww-win${fresh ? " fresh" : ""}">
        <div class="ww-bird" id="wwBird"></div>
        <div class="ww-win-h">Все слова найдены! 🎉</div>
        <div class="ww-chips">${R.words.concat((R.bonus || []).map(k => ({ key: k, bonus: true }))).map(w => { const e = BY.get(w.key); return e ? `<button class="ww-chip${w.bonus ? " bonus" : ""}" data-k="${w.key}"><span dir="rtl">${e.he}</span><small>${g(e.ru)}</small></button>` : ""; }).join("")}</div>
        <button class="btn blue" id="wwMore">Ещё раунд — ${PRICE} 🥐</button>
        <button class="btn ghost" id="wwMenu">К мини-играм</button></div>`;
play.querySelectorAll(".ww-chip").forEach(b => b.onclick = () => say(BY.get(b.dataset.k)));
document.getElementById("wwMore").onclick = () => newRound();
document.getElementById("wwMenu").onclick = () => openMinigames();
if (window.HAnim) HAnim.mascot(document.getElementById("wwBird"), fresh ? "cheer" : "happy", { size: 100 });
}
window.wwTest = {
round: () => R, check: (k) => check(k), course: () => COURSE,
known: () => [...knownWords().known.keys()], rounds: () => rounds(knownWords()).map(x => x.b.key), status: () => wheelStatus(),
async ladder(minBase) {
await loadDict();
const keep = MIN_BASE; if (minBase) MIN_BASE = minBase;
const out = [], done = new Set();
COURSE.forEach((L, i) => { done.add(L.id); const k = knownWords({ done, parts: {} }); out.push({ lessons: i + 1, id: L.id, words: k.known.size, rounds: rounds(k).length }); });
MIN_BASE = keep;
return out;
}
};
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== chest.js ===== */
try {
(function () {
"use strict";
var W = window, D = document;
var ORDER = ["rare", "super", "epic", "mythic", "legendary"];
var RARITY = {
rare:      { name: "Редкий",       color: "#43c463", glow: "#4dff7d", light: "#a6f2b6" },
super:     { name: "Сверхредкий",  color: "#3d8ff2", glow: "#4fadff", light: "#acd4ff" },
epic:      { name: "Эпический",    color: "#9b5df2", glow: "#be85ff", light: "#dcc2ff" },
mythic:    { name: "Мифический",   color: "#f04b4b", glow: "#ff5c5c", light: "#ffb6ad" },
legendary: { name: "Легендарный",  color: "#ffc634", glow: "#ffd84d", light: "#fff2ab" }
};
var KIND = { chest: "Сундук", big: "Большой сундук", daily: "Ежедневный сундук" };
var uid = 0, active = null;
function reduced() {
if (W.HAnim && W.HAnim.reduced) return true;
return !!(W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches);
}
function vib(kind) {
try {
if (typeof W.vibrate === "function") { W.vibrate(kind); return; }
var hf = W.Telegram && W.Telegram.WebApp && W.Telegram.WebApp.HapticFeedback;
if (hf) { if (kind === "success") hf.notificationOccurred("success"); else hf.impactOccurred(kind); return; }
if (navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive)
navigator.vibrate(kind === "heavy" ? 60 : kind === "medium" ? 30 : kind === "success" ? [30, 60, 40] : 12);
} catch (e) {}
}
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function plural(n, one, few, many) {
var a = Math.abs(n) % 100, b = a % 10;
if (a > 10 && a < 20) return many;
if (b === 1) return one;
if (b >= 2 && b <= 4) return few;
return many;
}
function el(tag, cls, html) { var e = D.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function restart(node, cls) { node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls); }
function view(rw) {
rw = rw || {};
var n = Math.max(0, Math.round(+rw.amount || 0)), it = rw.item || {};
switch (rw.type) {
case "bur":   return { icon: "🥐", n: n, word: plural(n, "бурекас", "бурекаса", "бурекасов"), sub: "Трать на мини-игры, сундуки и полезные вещи" };
case "gems":  return { icon: "💎", n: n, word: plural(n, "хибриллиант", "хибриллианта", "хибриллиантов"), sub: "Редкая валюта: скины, ники, большие сундуки" };
case "plus":  return { icon: "👑", n: n || 1, word: plural(n || 1, "день", "дня", "дней") + " Hirbis Plus", sub: "Бесконечные ❤️ — учись без остановки" };
case "skin":  return { icon: it.icon || "🎨", frame: !it.icon, title: "Скин: " + (it.name || "новый"), sub: "Надень его: Магазин → ✨ Скины" };
case "hearts":return { icon: "❤️", title: "Полные сердечки", sub: "Все ❤️ снова полные" };
case "freeze":return { icon: "❄️", title: "Заморозка серии", sub: "Серия не сгорит, если пропустишь день" };
case "nick_coupon": return { icon: "🎟️", title: "Купон: редкий ник", sub: "Выбери себе особый ник" };
default:      return { icon: "🎁", title: "Награда", sub: "" };
}
}
function label(rw) {
var v = view(rw);
return v.n != null ? "+" + v.n + " " + v.word : v.title;
}
function chestSVG(kind) {
var k = ++uid, g = function (s) { return s + k; };
var OUT = 'stroke="#1b1030" stroke-width="4" stroke-linejoin="round"';
var big = kind === "big", daily = kind === "daily";
var metalBand = function (x) {
return '<rect x="' + x + '" y="104" width="20" height="98" fill="url(#' + g("cxM") + ')" ' + OUT + '/>' +
'<circle cx="' + (x + 10) + '" cy="120" r="3.6" fill="#fff6d0" stroke="#7d5413" stroke-width="1.6"/>' +
'<circle cx="' + (x + 10) + '" cy="186" r="3.6" fill="#fff6d0" stroke="#7d5413" stroke-width="1.6"/>';
};
return '<svg viewBox="0 0 240 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
"<defs>" +
'<linearGradient id="' + g("cxB") + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--c1)"/><stop offset="1" style="stop-color:var(--c2)"/></linearGradient>' +
'<linearGradient id="' + g("cxL") + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--c3)"/><stop offset=".5" style="stop-color:var(--c1)"/><stop offset="1" style="stop-color:var(--c2)"/></linearGradient>' +
'<linearGradient id="' + g("cxM") + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7d8"/><stop offset=".45" stop-color="#ecc764"/><stop offset="1" stop-color="#a06e1c"/></linearGradient>' +
'<linearGradient id="' + g("cxS") + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".18" stop-color="#000" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient>' +
'<radialGradient id="' + g("cxI") + '"><stop offset="0" stop-color="#fff"/><stop offset=".45" style="stop-color:var(--c3)"/><stop offset="1" style="stop-color:var(--glow)" stop-opacity="0"/></radialGradient>' +
'<clipPath id="' + g("cxD") + '"><path d="M28 106V84C28 56 48 44 76 44H164C192 44 212 56 212 84V106Z"/></clipPath>' +
'<filter id="' + g("cxF") + '" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="4"/></filter>' +
"</defs>" +
'<ellipse cx="120" cy="212" rx="96" ry="13" fill="#000" opacity=".45"/>' +
'<rect x="28" y="104" width="184" height="98" rx="18" fill="url(#' + g("cxB") + ')" ' + OUT + '/>' +
'<rect x="30" y="106" width="180" height="94" rx="16" fill="url(#' + g("cxS") + ')"/>' +
'<path d="M32 140H208M32 172H208" stroke="#000" stroke-opacity=".2" stroke-width="3"/>' +
'<rect x="38" y="112" width="9" height="80" rx="4.5" fill="#fff" opacity=".2"/>' +
metalBand(56) + metalBand(164) +
(big ? '<path d="M28 172V184C28 194 36 202 46 202H62V172Z" fill="url(#' + g("cxM") + ')" ' + OUT + '/><path d="M212 172V184C212 194 204 202 194 202H178V172Z" fill="url(#' + g("cxM") + ')" ' + OUT + '/>' : "") +
'<rect x="95" y="110" width="50" height="56" rx="13" fill="url(#' + g("cxM") + ')" ' + OUT + '/>' +
'<path d="M120 121L135 137L120 155L105 137Z" style="fill:var(--c1);stroke:var(--c2)" stroke-width="3" stroke-linejoin="round"/>' +
'<path d="M120 125L127 135L120 137L111 135Z" fill="#fff" opacity=".65"/>' +
(daily ? '<path d="M200 108C214 116 214 130 206 140" fill="none" stroke="#5b3a12" stroke-width="3"/>' +
'<g transform="translate(206 152)"><circle r="17" fill="#ffe27a" stroke="#1b1030" stroke-width="3.5"/>' +
'<g stroke="#d48a08" stroke-width="3" stroke-linecap="round"><path d="M0-10V-6M0 6V10M-10 0H-6M6 0H10M-7-7L-4.5-4.5M4.5 4.5L7 7M-7 7L-4.5 4.5M4.5-4.5L7-7"/></g>' +
'<circle r="4.5" fill="#ffb31a"/></g>' : "") +
'<ellipse class="cx-inner" cx="120" cy="104" rx="92" ry="18" fill="url(#' + g("cxI") + ')"/>' +
'<rect class="cx-seam" x="30" y="99" width="180" height="8" rx="4" style="fill:var(--glow)" filter="url(#' + g("cxF") + ')"/>' +
'<g class="cx-lid">' +
'<path d="M28 106V84C28 56 48 44 76 44H164C192 44 212 56 212 84V106Z" fill="url(#' + g("cxL") + ')" ' + OUT + '/>' +
'<g clip-path="url(#' + g("cxD") + ')"><rect x="56" y="40" width="20" height="70" fill="url(#' + g("cxM") + ')" stroke="#1b1030" stroke-width="3"/><rect x="164" y="40" width="20" height="70" fill="url(#' + g("cxM") + ')" stroke="#1b1030" stroke-width="3"/></g>' +
'<path d="M28 106V84C28 56 48 44 76 44H164C192 44 212 56 212 84V106Z" fill="none" ' + OUT + '/>' +
'<path d="M42 84C42 66 54 56 78 56H118C96 60 70 64 54 88Z" fill="#fff" opacity=".38"/>' +
'<rect x="20" y="96" width="200" height="16" rx="8" fill="url(#' + g("cxM") + ')" ' + OUT + '/>' +
'<rect x="28" y="99" width="150" height="4" rx="2" fill="#fff" opacity=".55"/>' +
(big ? '<path d="M96 46L100 22L110 36L120 16L130 36L140 22L144 46Z" fill="url(#' + g("cxM") + ')" ' + OUT + '/><circle cx="120" cy="16" r="5" style="fill:var(--c1)" stroke="#1b1030" stroke-width="3"/>' : "") +
"</g>" +
"</svg>";
}
var PROBE = {};
function probe(name) {
if (!W.ChestFX.base) return Promise.resolve(null);
var url = W.ChestFX.src(name);
if (!PROBE[url]) PROBE[url] = new Promise(function (res) {
var im = new Image();
im.onload = function () { res(im.naturalWidth ? url : null); };
im.onerror = function () { res(null); };
im.src = url;
});
return PROBE[url];
}
function upTo(p, ms) { return Promise.race([p, new Promise(function (r) { setTimeout(function () { r(null); }, ms); })]); }
var RW_IMG = { bur: "cur_bur", gems: "cur_gem", hearts: "rw_hearts", freeze: "rw_freeze", plus: "rw_plus", nick_coupon: "rw_nick_coupon" };
function rewardImg(rw) {
rw = rw || {};
var it = rw.item || {};
if (rw.type === "skin") return /^badge_/.test(it.id || "") ? it.id : null;
return RW_IMG[rw.type] || null;
}
function prepare(steps, reward) {
var last = steps[steps.length - 1];
var names = steps.map(function (r) { return "chest_" + r + "_closed"; }).concat(["chest_" + last + "_open"]);
var rn = rewardImg(reward);
if (rn) names.push(rn);
return Promise.all(names.map(function (n) { return upTo(probe(n), 900); })).then(function (urls) {
var pics = { reward: rn ? urls[urls.length - 1] : null };
var chest = urls.slice(0, steps.length + 1);
if (chest.every(Boolean)) {
pics.closed = {};
steps.forEach(function (r, j) { pics.closed[r] = chest[j]; });
pics.open = chest[steps.length];
}
return pics;
});
}
function preload() {
var n = [];
ORDER.forEach(function (r) { n.push("chest_" + r + "_closed", "chest_" + r + "_open"); });
for (var k in RW_IMG) n.push(RW_IMG[k]);
return Promise.all(n.map(probe));
}
function sparks(host, n, o) {
if (reduced()) return;
o = o || {};
var cols = o.colors || ["#fff"], d = o.dist || 160;
for (var i = 0; i < n; i++) {
var s = el("span", "cx-spark" + (i % 3 === 0 ? " cx-star" : ""));
var a = Math.random() * Math.PI * 2, r = d * (.45 + Math.random() * .6);
s.style.setProperty("--dx", Math.cos(a) * r + "px");
s.style.setProperty("--dy", Math.sin(a) * r + (o.lift || 0) + "px");
s.style.setProperty("--s", (o.size || 6) + Math.random() * 6 + "px");
s.style.setProperty("--sc", cols[i % cols.length]);
s.style.setProperty("--d", .6 + Math.random() * .5 + "s");
if (o.y != null) s.style.top = o.y;
host.appendChild(s);
(function (s) { setTimeout(function () { s.remove(); }, 1300); })(s);
}
}
function ring(host) {
if (reduced()) return;
var r = el("span", "cx-ring"); host.appendChild(r);
setTimeout(function () { r.remove(); }, 800);
}
function firework(host, x, y) {
var cols = ["#ffd84d", "#fff2ab", "#ff9a3c", "#ffffff", "#ffc634"];
for (var i = 0; i < 18; i++) {
var p = el("span", "cx-fw"), a = i / 18 * Math.PI * 2, r = 70 + Math.random() * 40;
p.style.left = x + "%"; p.style.top = y + "%";
p.style.setProperty("--dx", Math.cos(a) * r + "px");
p.style.setProperty("--dy", Math.sin(a) * r + 20 + "px");
p.style.setProperty("--sc", cols[i % cols.length]);
host.appendChild(p);
(function (p) { setTimeout(function () { p.remove(); }, 1200); })(p);
}
}
function play(o) {
o = o || {};
var steps = (o.steps || []).filter(function (s) { return RARITY[s]; });
if (!steps.length) steps = [o.rarity && RARITY[o.rarity] ? o.rarity : "rare"];
return prepare(steps, o.reward).catch(function () { return {}; }).then(function (pics) { return show(o, steps, pics); });
}
function show(o, steps, pics) {
if (active) active.finish();
var IMG = !!pics.closed;
var kind = KIND[o.kind] ? o.kind : "chest", reward = o.reward || {}, v = view(reward);
var RM = reduced(), timers = [], i = 0, topTaps = 0, need = Math.random() < .5 ? 1 : 2, busy = false, phase = "tap", lastTap = 0;
function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
var ov = el("div", "cx-ov" + (RM ? " cx-rm" : ""));
var title = o.title ? esc(o.title) : KIND[kind];
ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", o.title || KIND[kind]); ov.tabIndex = -1;
ov.innerHTML =
'<div class="cx-bg"></div><div class="cx-flash"></div>' +
'<div class="cx-top"><div class="cx-kind">' + title + '</div><div class="cx-rname"></div><div class="cx-pips">' +
ORDER.map(function (r) { return '<i class="cx-pip" style="--pc:' + RARITY[r].color + '"></i>'; }).join("") + "</div></div>" +
'<div class="cx-up">⬆ Уровень повышен!</div>' +
'<div class="cx-stage"><div class="cx-rays"></div><div class="cx-beam"></div>' +
'<div class="cx-chest' + (IMG ? " cx-imgmode" : "") + '" data-k="' + kind + '"><div class="cx-wrap"><div class="cx-body">' +
(IMG ? '<div class="cx-pic"><span class="cx-shadow"></span><img class="cx-im" alt="" draggable="false" src="' + esc(pics.closed[steps[0]]) + '"></div>' : chestSVG(kind)) +
"</div></div></div>" +
'<div class="cx-reward"><div class="cx-ico">' +
(pics.reward ? '<img class="cx-rimg" alt="" draggable="false" src="' + esc(pics.reward) + '">' :
v.frame ? '<span class="cx-frame"></span>' : '<span class="cx-emo">' + v.icon + "</span>") + "</div>" +
'<div class="cx-title">' + (v.n != null ? '<span class="cx-num">+0</span> ' + esc(v.word) : esc(v.title)) + "</div>" +
(v.sub ? '<div class="cx-sub">' + esc(v.sub) + "</div>" : "") + '<div class="cx-rtag"></div></div>' +
"</div>" +
'<div class="cx-bird"></div>' +
'<div class="cx-foot"><div class="cx-hint">ЖМИ!<small>касайся экрана</small></div><button class="cx-take" type="button" tabindex="-1">ЗАБРАТЬ</button></div>';
D.body.appendChild(ov);
var q = function (s) { return ov.querySelector(s); };
var body = q(".cx-body"), stage = q(".cx-stage"), rname = q(".cx-rname"), pips = ov.querySelectorAll(".cx-pip");
var rays = q(".cx-rays"), up = q(".cx-up"), flash = q(".cx-flash"), bird = q(".cx-bird"), take = q(".cx-take"), hint = q(".cx-hint");
function setRarity(r, pop) {
ov.setAttribute("data-r", r);
rname.textContent = RARITY[r].name;
q(".cx-rtag").textContent = RARITY[r].name;
var n = ORDER.indexOf(r);
for (var j = 0; j < pips.length; j++) { pips[j].classList.toggle("on", j <= n); pips[j].classList.toggle("cur", j === n && phase === "tap"); }
if (pop) restart(rname, "cx-pop");
}
function cols() { var r = RARITY[steps[i]]; return [r.glow, "#ffffff", r.light]; }
function swapPic(url, cls) {
var box = q(".cx-pic"); if (!box || !url) return;
var olds = box.querySelectorAll(".cx-im");
var im = el("img", "cx-im " + cls); im.alt = ""; im.draggable = false; im.src = url;
box.appendChild(im);
later(function () { for (var j = 0; j < olds.length; j++) olds[j].remove(); }, RM ? 0 : 480);
}
function showBird(mood, opt) {
if (!W.HAnim || !W.HAnim.mascot) return;
bird.classList.add("cx-show");
W.HAnim.mascot(bird, mood, opt);
}
function hit() {
body.style.setProperty("--amp", 1 + i * .25 + topTaps * .35);
restart(body, "cx-hit");
sparks(stage, 6, { colors: cols(), dist: 110, size: 4 });
vib("light");
}
function upgrade() {
i++;
var r = steps[i], n = ORDER.indexOf(r);
hit();
setRarity(r, true);
if (IMG) swapPic(pics.closed[r], "cx-fadein");
restart(flash, "cx-go"); ring(stage); restart(up, "cx-go");
rays.classList.add("cx-burst"); later(function () { rays.classList.remove("cx-burst"); }, 520);
sparks(stage, 16 + n * 4, { colors: cols(), dist: 190 });
vib(n >= 2 ? "heavy" : "medium");
if (n >= 2) showBird("surprised", { hold: true });
}
function open() {
phase = "open";
for (var j = 0; j < pips.length; j++) pips[j].classList.remove("cur");
hint.style.visibility = "hidden";
restart(body, "cx-charge");
vib("medium");
var r = steps[i], n = ORDER.indexOf(r);
later(function () {
restart(flash, "cx-go");
ov.classList.add("cx-open");
if (IMG) swapPic(pics.open, "cx-openin");
ring(stage);
sparks(stage, 30 + n * 6, { colors: cols(), dist: 230, lift: -40 });
vib(n >= 3 ? "heavy" : "success");
try { W.dispatchEvent(new CustomEvent("hanim:peak", { detail: { rarity: r, chest: true, kind: kind, reward: reward.type, mode: IMG ? "img" : "svg" } })); } catch (e) {}
later(function () { ov.classList.add("cx-shown"); }, RM ? 0 : 200);
if (v.n != null) later(roll, RM ? 0 : 520);
if (n >= 2) later(function () { showBird("cheer", { then: "dance" }); }, RM ? 0 : 450);
if (W.HAnim && W.HAnim.confetti && !RM) {
if (n === 4) {
later(function () { W.HAnim.confetti("big"); }, 500);
[[22, 18, 650], [76, 14, 950], [50, 9, 1250], [18, 34, 1550], [82, 30, 1850]].forEach(function (f) {
later(function () { firework(ov, f[0], f[1]); }, f[2]);
});
} else if (n === 3) later(function () { W.HAnim.confetti({ size: "small", y: .42, count: 46, colors: ["#ff5c5c", "#ffb6ad", "#ffffff", "#ffd84d"] }); }, 500);
}
later(function () {
phase = "done"; ov.classList.add("cx-done");
take.classList.add("cx-show"); take.tabIndex = 0;
try { take.focus({ preventScroll: true }); } catch (e) {}
}, RM ? 250 : 1350);
}, RM ? 60 : 560);
}
function roll() {
var num = q(".cx-num"); if (!num) return;
var to = v.n, t0 = 0, dur = RM ? 0 : Math.min(1100, 500 + to * 6), last = -1;
if (!dur) { num.textContent = "+" + to; return; }
function fr(t) {
if (!ov.isConnected) return;
if (!t0) t0 = t;
var p = Math.min(1, (t - t0) / dur), val = Math.round(to * (1 - Math.pow(1 - p, 3)));
if (val !== last) {
last = val; num.textContent = "+" + val;
if (val !== to) restart(num, "cx-tick");
}
if (p < 1) W.requestAnimationFrame(fr);
else { restart(num, "cx-tick"); sparks(q(".cx-reward"), 10, { colors: cols(), dist: 90, size: 4, y: "60%" }); }
}
W.requestAnimationFrame(fr);
later(function () { last = to; num.textContent = "+" + to; }, dur + 400);
}
function tap() {
if (phase !== "tap" || busy) return;
lastTap = Date.now();
if (i < steps.length - 1) { busy = true; upgrade(); later(function () { busy = false; }, RM ? 150 : 620); return; }
topTaps++;
if (topTaps >= need) open();
else { busy = true; hit(); later(function () { busy = false; }, RM ? 120 : 380); }
}
(function idle() {
later(function () {
if (phase !== "tap") return;
if (Date.now() - lastTap > 1800 && !RM) restart(body, "cx-idle");
idle();
}, 2300);
})();
var resolveFn;
var promise = new Promise(function (res) { resolveFn = res; });
function finish() {
if (!ov.isConnected || ov._closing) return;
ov._closing = true;
timers.forEach(clearTimeout);
if (active === api) active = null;
ov.classList.add("cx-out");
setTimeout(function () { ov.remove(); }, RM ? 0 : 240);
resolveFn(reward);
}
var api = { finish: finish };
active = api;
ov.addEventListener("pointerdown", function (e) {
if (e.target === take || e.button > 0) return;
e.preventDefault();
tap();
});
ov.addEventListener("keydown", function (e) {
if ((e.key === " " || e.key === "Enter") && phase === "tap") { e.preventDefault(); tap(); }
});
take.addEventListener("click", function (e) { e.stopPropagation(); if (phase === "done") { vib("light"); finish(); } });
setRarity(steps[0]);
W.requestAnimationFrame(function () { ov.classList.add("cx-in"); try { ov.focus({ preventScroll: true }); } catch (e) {} });
return promise;
}
W.ChestFX = {
play: play, label: label, preload: preload, RARITY: RARITY, ORDER: ORDER, KIND: KIND,
base: "",
src: function (name) { return W.ChestFX.base + name + ".webp"; }
};
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== eco.js ===== */
try {
(function () {
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const live = () => !!(window.hirbisSync && hirbisSync.active);
const MINIGAME_PRICE = 30;
const RAR = {
rare: { n: "Редкий", c: "#3cae5c" }, super: { n: "Сверхредкий", c: "#3a8ad6" }, epic: { n: "Эпический", c: "#8b5cf6" },
mythic: { n: "Мифический", c: "#e5484d" }, legendary: { n: "Легендарный", c: "#f2b630" }
};
const KIND = { chest: { n: "Сундук", ic: "🎁" }, big: { n: "Большой сундук", ic: "🧰" }, daily: { n: "Ежедневный сундук", ic: "📦" }, welcome: { n: "Приветственный сундук", ic: "🎉" },
hanukkah: { n: "Сундук «Ханука»", ic: "🕎" } };
const SRC = { lesson: "за урок", level: "за уровень", quest: "за уровень", daily: "ежедневный", shop: "куплен", buy: "куплен", gift: "подарок", admin: "подарок", welcome: "подарок за старт" };
const CAT = [
{ id: "chest", kind: "chest", name: "Сундук", ic: "🎁", price: { bur: 200 }, gives: "chest" },
{ id: "big_chest", kind: "chest", name: "Большой сундук", ic: "🧰", price: { gems: 40 }, gives: "big" },
{ id: "frame_green", kind: "frame", name: "Изумрудная", price: { gems: 50 } },
{ id: "frame_blue", kind: "frame", name: "Морская", price: { gems: 80 } },
{ id: "frame_purple", kind: "frame", name: "Фиолетовая", price: { gems: 120 } },
{ id: "frame_fire", kind: "frame", name: "Огненная", price: { gems: 180 } },
{ id: "frame_gold", kind: "frame", name: "Золотая", price: { gems: 250 } },
{ id: "color_blue", kind: "color", name: "Синий", price: { gems: 30 } },
{ id: "color_purple", kind: "color", name: "Фиолетовый", price: { gems: 50 } },
{ id: "color_red", kind: "color", name: "Красный", price: { gems: 70 } },
{ id: "color_gold", kind: "color", name: "Золотой", price: { gems: 100 } },
{ id: "badge_fire", kind: "badge", name: "Огонь", ic: "🔥", price: { gems: 20 } },
{ id: "badge_cactus", kind: "badge", name: "Кактус", ic: "🌵", price: { gems: 30 } },
{ id: "badge_owl", kind: "badge", name: "Сова", ic: "🦉", price: { gems: 40 } },
{ id: "badge_rocket", kind: "badge", name: "Ракета", ic: "🚀", price: { gems: 50 } },
{ id: "badge_gem", kind: "badge", name: "Бриллиант", ic: "💎", price: { gems: 60 } },
{ id: "badge_hibri", kind: "badge", name: "Хибри", ic: "🐦", price: { gems: 80 } },
{ id: "badge_hanukkah", kind: "badge", name: "Чудо Хануки", ic: "🕎", price: { gems: 0 }, event: "hanukkah" },
{ id: "nick_coupon", kind: "nick_coupon", name: "Купон «редкий ник»", ic: "🏷", price: { gems: 300 } },
{ id: "nick_slot", kind: "nick_slot", name: "Ещё одно место под ник", ic: "➕", price: { gems: 100 } },
{ id: "freeze", kind: "freeze", name: "Заморозка серии", ic: "❄️", price: { bur: 150 } },
{ id: "hearts", kind: "hearts", name: "Полные сердечки", ic: "❤️", price: { bur: 300 } },
{ id: "look_7", kind: "look", look: 7, name: "Спорт", ic: "🏃", price: { bur: 1200 }, alt: { gems: 100 } },
{ id: "look_10", kind: "look", look: 10, name: "Лето", ic: "🏖", price: { bur: 1200 }, alt: { gems: 100 } },
{ id: "look_6", kind: "look", look: 6, name: "Праздник", ic: "🎉", price: { bur: 3000 }, alt: { gems: 150 }, rare: true },
{ id: "look_8", kind: "look", look: 8, name: "Зима", ic: "❄️", price: { bur: 3000 }, alt: { gems: 150 }, rare: true },
{ id: "look_9", kind: "look", look: 9, name: "Ханукальный свитер", ic: "🕎", price: { bur: 0 }, event: "hanukkah" },
{ id: "double_bur", kind: "boost", name: "Двойные бурекасы", ic: "⚡", price: { gems: 60 } }
];
const BOOST_DAY = 864e5, BOOST_DAYS = 7, BOOST_MAX = 28;
CAT.forEach(x => { if (["frame", "color", "badge"].includes(x.kind)) x.rare = (x.price.gems || 0) > 80; });
const PACKS = [{ id: "g100", stars: 50, gems: 100 }, { id: "g350", stars: 150, gems: 350 }, { id: "g1000", stars: 400, gems: 1000 }];
const BY_ID = Object.fromEntries(CAT.map(x => [x.id, x]));
const MAX_FREEZES = 2;
const HIDDEN = ["frame_rainbow"];
function catalog() {
const m = me(), c = m && m.catalog, pk = m && m.packs;
let items = CAT, packs = PACKS;
if (c && typeof c === "object" && !Array.isArray(c) && Object.keys(c).length) {
items = Object.entries(c).filter(([id, v]) => v && typeof v === "object" && /^[a-z0-9_]{1,32}$/.test(id) && !HIDDEN.includes(id)).map(([id, v]) => {
const base = BY_ID[id] || {};
const kind = v.slot || (v.kind === "chest" ? "chest" : v.kind === "look" || v.kind === "boost" ? v.kind : base.kind || id);
const price = v.cur && v.price != null ? { [v.cur === "gems" ? "gems" : "bur"]: +v.price } : base.price || {};
const rare = ["frame", "color", "badge"].includes(kind) ? (price.gems || 0) > 80 : !!(base.rare || v.tier === "epic" || v.tier === "legendary");
const lk = kind === "look" ? (base.look || +(/^look_(\d{1,2})$/.exec(id) || [])[1] || 0) : undefined;
if (kind === "look" && !(lk >= 1 && lk <= 10)) return null;
return Object.assign({}, base, { id, kind, price, rare, name: base.name || String(v.name || id).replace(/^Образ «(.+)»$/, "$1"), ic: base.ic || v.icon, event: base.event || (v.event ? String(v.event) : undefined),
look: lk, alt: v.gems != null ? { gems: +v.gems } : (v.kind ? undefined : base.alt),
need: v.need && typeof v.need === "object" ? v.need : undefined,
gives: base.gives || (kind === "chest" ? (/big/.test(id) ? "big" : "chest") : undefined) });
}).filter(Boolean);
}
if (pk && typeof pk === "object" && !Array.isArray(pk) && Object.keys(pk).length)
packs = Object.entries(pk).map(([id, v]) => ({ id, stars: +v.stars, gems: +v.gems })).sort((a, b) => a.stars - b.stars);
return { items, packs };
}
const itemById = (id) => catalog().items.find(x => x.id === id) || BY_ID[id];
const num = (n) => (+n || 0).toLocaleString("ru-RU");
const priceText = (p) => p.gems != null ? `${num(p.gems)} 💎` : p.bur != null ? `${num(p.bur)} 🥐` : "";
function me() { return store.get("eco", null); }
function setMe(m) {
if (!m || typeof m !== "object") return;
const old = me();
const clean = {
bur: Math.max(0, Math.floor(+m.bur || 0)), gems: Math.max(0, Math.floor(+m.gems || 0)),
chests: Array.isArray(m.chests) ? m.chests.filter(x => x && x.id != null) : [],
inv: { items: (m.inv && Array.isArray(m.inv.items)) ? m.inv.items.map(String) : [], equip: (m.inv && m.inv.equip) || {} },
nick_coupons: Math.max(0, +m.nick_coupons || 0),
daily_ready: !!m.daily_ready, catalog: m.catalog || (old && old.catalog) || null, packs: m.packs || (old && old.packs) || null,
boost_until: Math.max(0, +m.boost_until || 0),
exchange: m.exchange && typeof m.exchange === "object" ? { bur: +m.exchange.bur || 1000, gems: +m.exchange.gems || 10, week: +m.exchange.week || 20,
left: Math.max(0, +m.exchange.left || 0), wait: Math.max(0, +m.exchange.wait || 0) } : null,
cost: (m.minigame_cost && +m.minigame_cost.wheel) || (old && old.cost) || MINIGAME_PRICE, t: Date.now()
};
Object.keys(clean.inv.equip).forEach(k => { if (!clean.inv.equip[k]) delete clean.inv.equip[k]; });
store.set("eco", clean);
if (old) {
const was = new Set((old.chests || []).map(x => String(x.id)));
const fresh = clean.chests.filter(x => !was.has(String(x.id)) && x.src !== "shop" && x.src !== "buy" && x.kind !== "daily");
if (fresh.length && !Eco._quiet) toast(fresh.length > 1 ? `🎁 Новые сундуки: ${fresh.length}!` : "🎁 Новый сундук!");
}
paint();
}
const bur = () => { const m = me(); return m ? m.bur : 0; };
const gems = () => { const m = me(); return m ? m.gems : 0; };
function toast(text) { if (window.HAnim) HAnim.play("toast", { text }); else showToast(text); }
const consented = () => { try { return !!JSON.parse(localStorage.getItem("hirbis_sync_ok") || "false"); } catch (e) { return false; } };
async function call(path, body) {
if (!live()) return Mock.call(path, body || {});
if (!consented()) return { error: "Сначала разреши сохранять прогресс (⚙️ → Аккаунт)" };
try {
const r = await hirbisSync.api("/eco" + path, body || {});
if (r && r.error === "no_consent") return { error: "Сначала разреши сохранять прогресс (⚙️ → Аккаунт)" };
if (r) { try { hirbisSync.gotMe(r); } catch (e) {} }
if (r && r.eco) setMe(r.eco);
return r || {};
} catch (e) { return { error: e.server ? (/not found|http 404/.test(e.message) ? "Магазин скоро откроется" : e.message) : "Нет связи с сервером" }; }
}
async function refresh() { await call("/me"); return me(); }
const cost = () => ((me() || {}).cost) || MINIGAME_PRICE;
const errText = (r) => r.error === "not_enough" ? (r.cur === "gems" ? "Не хватает 💎" : "Не хватает 🥐") : r.error;
function applyPerk(type) {
if (type === "freeze") {
const s = store.get("streak", {}), f = s.freezes == null ? 1 : s.freezes;
s.freezes = Math.min(MAX_FREEZES, f + 1); store.set("streak", s);
if (typeof updateToday === "function" && !document.getElementById("home").hidden) updateToday();
} else if (type === "hearts") {
store.set("hearts", { n: (window.Hearts && Hearts.MAX) || 10, t: Date.now() });
if (window.Hearts) Hearts.render();
}
}
async function spend(what, game) {
const r = await call("/spend", { what: what || "minigame", game: game || "wheel" });
if (r.error === "not_enough") return { need: +r.need || Math.max(1, cost() - bur()) };
if (r.error) return { error: r.error };
return { ok: true };
}
async function buy(item, pay) {
const r = await call("/buy", pay === "gems" ? { item, pay } : { item });
if (!r.error && r.apply && r.apply.type) applyPerk(r.apply.type);
return r;
}
async function equip(slot, item) { return call("/equip", { slot, item: item || "" }); }
async function open(chestId) {
const ch = ((me() || {}).chests || []).find(x => String(x.id) === String(chestId));
Eco._quiet = true;
const r = await call("/open", { id: chestId });
Eco._quiet = false;
if (r.error) { showToast(errText(r)); vibrate("error"); return r; }
const kind = r.kind || (ch && ch.kind) || "chest";
const steps = Array.isArray(r.steps) && r.steps.length ? r.steps : [r.rarity || "rare"];
if (r.reward && (r.reward.type === "hearts" || r.reward.type === "freeze")) applyPerk(r.reward.type);
if (window.ChestFX && typeof ChestFX.play === "function") {
try { await ChestFX.play({ kind: kind === "welcome" || kind === "hanukkah" ? "big" : KIND[kind] ? kind : "chest", title: kind === "hanukkah" ? KIND.hanukkah.n : undefined, steps, reward: r.reward }); }
catch (e) { await simpleShow(kind, steps, r.reward); }
} else await simpleShow(kind, steps, r.reward);
return r;
}
async function daily() {
const before = new Set(((me() || {}).chests || []).map(x => String(x.id)));
Eco._quiet = true;
const r = await call("/daily");
Eco._quiet = false;
if (r.error) { showToast(errText(r)); return r; }
const ch = (r.chest && r.chest.id != null) ? r.chest : ((me() || {}).chests || []).find(x => !before.has(String(x.id)));
if (ch) return open(ch.id);
return r;
}
function rewardText(rw) {
if (!rw) return "Награда";
const id = rw.item && typeof rw.item === "object" ? rw.item.id : rw.item;
const it = id ? Object.assign({}, itemById(id) || {}, typeof rw.item === "object" && !itemById(id) ? { name: rw.item.name } : {}) : null;
switch (rw.type) {
case "bur": return `+${rw.amount} 🥐`;
case "gems": return `+${rw.amount} 💎` + (rw.dup ? " (скин уже был)" : "");
case "skin": return `✨ Скин: ${it ? it.name : rw.item}`;
case "hearts": return "❤️ Полные сердечки";
case "freeze": return "❄️ Заморозка серии";
case "plus": return `✨ Hirbis Plus: ${rw.amount || 1} ${rw.amount > 1 && rw.amount < 5 ? "дня" : rw.amount >= 5 ? "дней" : "день"}`;
case "nick_coupon": return "🎟 Купон «редкий ник»";
default: return "Награда";
}
}
function simpleShow(kind, steps, reward) {
return new Promise(res => {
const w = document.createElement("div");
w.id = "ecoChest";
document.body.appendChild(w);
let i = 0;
const draw = () => {
const r = RAR[steps[i]] || RAR.rare, last = i >= steps.length - 1;
w.style.setProperty("--rc", r.c);
w.innerHTML = `<div class="ec-box">
          <div class="ec-ic ec-bump">${(KIND[kind] || KIND.chest).ic}</div>
          <div class="ec-rar">${r.n}</div>
          ${last ? `<div class="ec-rw">${esc(rewardText(reward))}</div><button class="btn blue" id="ecOk">Забрать</button>`
: `<div class="ec-tap">Нажми — вдруг лучше? 👆</div>`}</div>`;
if (last) { if (window.HAnim) HAnim.confetti({ size: steps.length > 2 ? "big" : "small" }); vibrate("success"); playSound("finish");
w.querySelector("#ecOk").onclick = (e) => { e.stopPropagation(); w.classList.remove("show"); setTimeout(() => { w.remove(); res(); }, 200); }; }
else { vibrate("medium"); playSound("combo"); }
};
w.onclick = () => { if (i < steps.length - 1) { i++; draw(); } };
draw();
requestAnimationFrame(() => w.classList.add("show"));
});
}
const short = (v) => { const n = +v || 0; return n < 10000 ? String(n) : (n < 100000 ? (Math.floor(n / 100) / 10).toString().replace(".", ",") : String(Math.floor(n / 1000))) + "к"; };
const shown = (el, v) => el.closest("#ecoHome") ? short(v) : v;
function chipsHTML(compact) {
const n = ((me() || {}).chests || []).length + ((me() || {}).daily_ready ? 1 : 0);
const f = (v) => compact ? short(v) : v;
return `<button class="eco-chip" data-eco="bur" aria-label="Бурекасы">🥐 <b data-bur>${f(bur())}</b></button>` +
`<button class="eco-chip gem" data-eco="gems" aria-label="Хибриллианты">💎 <b data-gems>${f(gems())}</b></button>` +
`<button class="eco-chip gift" data-eco="chests" aria-label="Сундуки" ${n ? "" : "hidden"}>🎁 <b data-chests>${n}</b></button>`;
}
function paint() {
const n = ((me() || {}).chests || []).length + ((me() || {}).daily_ready ? 1 : 0);
document.querySelectorAll("[data-bur]").forEach(e => { e.textContent = shown(e, bur()); });
document.querySelectorAll("[data-gems]").forEach(e => { e.textContent = shown(e, gems()); });
document.querySelectorAll("[data-chests]").forEach(e => { e.textContent = n; const b = e.closest(".eco-chip"); if (b) b.hidden = !n; });
const sd = document.getElementById("goShopDesc");
if (sd) sd.textContent = n ? `🎁 Сундуков: ${n} — открой!` : "Сундуки, скины, ники";
const gd = document.getElementById("goGamesDesc");
if (gd) gd.textContent = `🥐 ${bur()} · Вордл и «Буквы по кругу»`;
}
document.addEventListener("click", (e) => {
const b = e.target.closest && e.target.closest("[data-eco]"); if (!b) return;
const k = b.dataset.eco;
openShop(k === "gems" ? "gems" : "chests");
});
function homeBar() {
const home = document.getElementById("home"); if (!home) return;
let bar = document.getElementById("ecoHome");
if (!bar) { bar = document.createElement("div"); bar.id = "ecoHome"; bar.className = "eco-bar"; home.prepend(bar); }
bar.innerHTML = chipsHTML(true);
}
const TABS = [["chests", "🎁 Сундуки"], ["skins", "✨ Скины"], ["nicks", "🏷 Ники"], ["useful", "❤️ Полезное"], ["gems", "💎 за ⭐"]];
let tab = "chests", dailyTimer = null;
function openShop(t) {
if (t) tab = t;
if (typeof stopHomeBird === "function") stopHomeBird();
document.querySelectorAll("body > section").forEach(s => s.hidden = s.id !== "shop");
if (tg && tg.BackButton) tg.BackButton.show();
window.scrollTo(0, 0);
renderShop();
refresh().then(() => { if (!document.getElementById("shop").hidden) renderShop(); });
}
function renderShop() {
const v = document.getElementById("shop");
v.innerHTML = `
      <div class="mg-top"><button class="mg-back" id="shBack" aria-label="Назад">‹</button><div class="mg-title">Магазин</div><span></span></div>
      <div class="eco-bar eco-bar-in">${chipsHTML()}</div>
      <div class="sh-tabs" id="shTabs">${TABS.map(([k, n]) => `<button data-t="${k}" class="${k === tab ? "on" : ""}">${n}</button>`).join("")}</div>
      <div id="shBody"></div>`;
v.querySelector("#shBack").onclick = () => showHome();
v.querySelector("#shTabs").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; tab = b.dataset.t; vibrate("light"); renderShop(); };
const on = v.querySelector("#shTabs .on"); if (on && on.scrollIntoView) on.scrollIntoView({ block: "nearest", inline: "center" });
const body = v.querySelector("#shBody");
({ chests: tabChests, skins: tabSkins, nicks: tabNicks, useful: tabUseful, gems: tabGems })[tab](body);
}
const payPrice = (it, pay) => pay === "gems" && it.alt ? it.alt : it.price;
function buyBtn(it, label, pay) {
const p = payPrice(it, pay), can = p.gems != null ? gems() >= p.gems : bur() >= (p.bur || 0);
return `<button class="sh-buy${can ? "" : " poor"}${pay === "gems" ? " alt" : ""}" data-buy="${esc(it.id)}"${pay === "gems" ? ' data-pay="gems"' : ""}>${label || priceText(p)}</button>`;
}
async function buyTap(b, done) {
const it = catalog().items.find(x => x.id === b.dataset.buy); if (!it) return;
const pay = b.dataset.pay || "", p = payPrice(it, pay), short = p.gems != null ? p.gems - gems() : (p.bur || 0) - bur();
if (short > 0) { needSheet(p.gems != null ? "gems" : "bur", short); return; }
if (!b.classList.contains("confirm")) { b.classList.add("confirm"); b.textContent = `Купить за ${priceText(p)}?`; vibrate("light"); return; }
b.disabled = true; b.textContent = "…";
const r = await buy(it.id, pay);
const back = done || (() => renderShop());
if (r.error === "not_enough") { back(r); needSheet(r.cur === "gems" ? "gems" : "bur", +r.need || 1); return; }
if (r.error) { showToast(r.error); vibrate("error"); back(r); return; }
vibrate("success"); playSound("right");
toast(it.kind === "chest" ? "🎁 Сундук в очереди!" : it.kind === "look" ? `✅ Образ «${it.name}» твой!` : it.kind === "boost" ? "⚡ Двойные бурекасы включены!" : `✅ ${it.name}`);
if (it.kind === "look" && window.HAnim) HAnim.confetti({ size: "big" });
back(r);
}
function bindBuy(body) {
body.querySelectorAll("[data-buy]").forEach(b => b.onclick = () => buyTap(b));
}
function msToMskMidnight() {
const now = Date.now(), msk = now + 3 * 3600e3, d = new Date(msk);
const next = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1) - 3 * 3600e3;
return next - now;
}
const hm = (ms) => { const h = Math.floor(ms / 36e5), m = Math.floor(ms % 36e5 / 6e4); return h ? `${h} ч ${String(m).padStart(2, "0")} мин` : `${m} мин`; };
function tabChests(body) {
const m = me() || { chests: [] }, cat = catalog().items;
const ready = m.daily_ready;
body.innerHTML = `
      <div class="sh-daily${ready ? " ready" : ""}">
        <div class="sh-ic">📦</div>
        <div class="sh-tx"><b>Ежедневный сундук</b><small>${ready ? "Бесплатно — забирай!" : `Новый через <span id="shDailyLeft">${hm(msToMskMidnight())}</span>`}</small></div>
        ${ready ? `<button class="sh-buy go" id="shDaily">Открыть</button>` : `<span class="sh-wait">⏳</span>`}
      </div>
      <div class="sh-h">Мои сундуки${m.chests.length ? " · " + m.chests.length : ""}</div>
      ${m.chests.length ? `<div class="sh-queue">${m.chests.map(c => { const k = KIND[c.kind] || KIND.chest; return `
        <div class="sh-chest k-${esc(c.kind)}"><div class="sh-ic">${k.ic}</div>
          <div class="sh-tx"><b>${k.n}</b><small>${esc(SRC[c.src] || (String(c.src || "").startsWith("a1-") ? "за урок" : "награда"))}</small></div>
          <button class="sh-buy go" data-open="${esc(c.id)}">Открыть</button></div>`; }).join("")}</div>`
: `<div class="sh-empty">Пока нет сундуков.<br>Пройди урок — получишь 🎁</div>
           <button class="btn blue sh-learn" id="shLearn">🎯 К урокам</button>`}
      <div class="sh-h">Купить</div>
      ${cat.filter(x => x.kind === "chest").map(it => `<div class="sh-item"><div class="sh-ic">${it.ic || "🎁"}</div>
        <div class="sh-tx"><b>${esc(it.name)}</b><small>${it.gives === "big" ? "Сразу с «Эпического»" : "С «Редкого» и выше"}</small></div>${buyBtn(it)}</div>`).join("")}
      <div class="sh-note">Редкость растёт при открытии: <span class="sh-rars">${Object.values(RAR).map(r => `<i style="--rc:${r.c}">${r.n}</i>`).join("")}</span></div>
      <div class="sh-note">Шансы (обычный сундук): Редкий 50% · Сверхредкий 30% · Эпический 14% · Мифический 3,6% · Легендарный 2,4%. Большой сундук: Эпический 70% · Мифический 18% · Легендарный 12%.</div>`;
const d = body.querySelector("#shDaily");
if (d) d.onclick = async () => { d.disabled = true; await daily(); renderShop(); };
body.querySelectorAll("[data-open]").forEach(b => b.onclick = async () => { b.disabled = true; b.textContent = "…"; await open(b.dataset.open); renderShop(); });
const l = body.querySelector("#shLearn"); if (l) l.onclick = () => showPath();
bindBuy(body);
clearInterval(dailyTimer);
dailyTimer = setInterval(() => {
const el = document.getElementById("shDailyLeft"); if (!el) return clearInterval(dailyTimer);
const ms = msToMskMidnight(); el.textContent = hm(ms);
if (ms < 1500) { clearInterval(dailyTimer); setTimeout(() => refresh().then(renderShop), 2500); }
}, 20000);
}
function myHead(size, frame) {
let svg = "🙂";
try { if (window.HirbisAvatar && typeof myAvatar === "function") svg = HirbisAvatar.svg(myAvatar(), { view: "head" }); } catch (e) {}
return `<span class="sk-ava${frame ? " sk-f-" + frame : ""}" style="width:${size}px;height:${size}px">${svg}</span>`;
}
const myHero = () => { try { const a = typeof myAvatar === "function" ? myAvatar() : null; return a && a.hero ? a : null; } catch (e) { return null; } };
const hasLook = (it) => { const l = (((me() || {}).inv || {}).items) || []; return l.includes(it.id) || (it.look === 9 && l.includes("badge_hanukkah")); };
const needText = (n) => n.streak ? `Нужна серия ${+n.streak} дней 🔥` : n.done ? (/^exam-/.test(n.done) ? "Сначала сдай экзамен главы 🎓" : "Сначала пройди нужный урок") : "";
function wearLook(k) {
const a = myHero();
if (!a || typeof profile === "undefined" || !profile) { showToast("Сначала выбери героя: на главной «Мой герой»"); return false; }
a.look = k; profile.avatar = a; store.set("profile", profile);
if (typeof updateHeroCard === "function") updateHeroCard();
if (k) toast("✅ Образ надет!");
return true;
}
function tabSkins(body) {
const m = me() || { inv: { items: [], equip: {} } }, inv = m.inv || { items: [], equip: {} }, eq = inv.equip || {};
const items = catalog().items, name = (typeof profile !== "undefined" && profile && profile.name) || "Ты";
const owned = (id) => inv.items.includes(id);
const tile = (it) => {
const on = eq[it.kind] === it.id, have = owned(it.id);
const prev = it.kind === "frame" ? myHead(54, it.id) : it.kind === "color" ? `<span class="sk-name sk-c-${it.id}">${esc(name)}</span>` : `<span class="sk-bigb">${it.ic || "⭐"}</span>`;
return `<div class="sk-tile${on ? " on" : ""}${it.rare ? " rare" : ""}">${it.rare ? `<i class="sk-rare">редкий</i>` : it.event ? `<i class="sk-rare">ивент</i>` : ""}
        <div class="sk-prev">${prev}</div><div class="sk-n">${esc(it.name)}</div>
        ${have ? `<button class="sh-buy ${on ? "poor" : "go"}" data-eq="${esc(it.kind)}" data-id="${esc(it.id)}">${on ? "Снять" : "Надеть"}</button>` : buyBtn(it)}</div>`;
};
const group = (kind, title) => { const l = items.filter(x => x.kind === kind && (!x.event || owned(x.id))); return l.length ? `<div class="sh-h">${title}</div><div class="sk-grid">${l.map(tile).join("")}</div>` : ""; };
const badge = eq.badge && BY_ID[eq.badge] ? BY_ID[eq.badge].ic : "";
const hero = myHero();
const lookTile = (it) => {
const have = hasLook(it), on = have && hero && hero.look === it.look;
let prev = `<span class="sk-bigb">${it.ic || "🧥"}</span>`;
try { if (hero && window.HirbisAvatar) prev = HirbisAvatar.svg(Object.assign({}, hero, { look: it.look }), { hero: true }); } catch (e) {}
const btns = have ? `<button class="sh-buy ${on ? "poor" : "go"}" data-look="${on ? 0 : it.look}">${on ? "Снять" : "Надеть"}</button>`
: it.need ? `${buyBtn(it)}<small class="sk-need">${esc(needText(it.need))}</small>` : buyBtn(it) + (it.alt ? buyBtn(it, null, "gems") : "");
return `<div class="sk-tile sk-lk${on ? " on" : ""}${it.rare ? " rare" : ""}">${it.rare ? `<i class="sk-rare">редкий</i>` : it.event ? `<i class="sk-rare">ивент</i>` : ""}
        <div class="sk-prev sk-lkp">${prev}</div><div class="sk-n">${esc(it.name)}</div>${btns}</div>`;
};
const lookList = items.filter(x => x.kind === "look" && (!x.event || hasLook(x)));
body.innerHTML = `
      <div class="sk-me">${myHead(76, eq.frame)}<div><span class="sk-name${eq.color ? " sk-c-" + esc(eq.color) : ""}">${esc(name)}</span>${badge ? ` <span class="sk-badge">${badge}</span>` : ""}<small>Так тебя видят друзья</small></div></div>
      ${lookList.length ? `<div class="sh-h">🧥 Образы героя</div><div class="sk-grid">${lookList.map(lookTile).join("")}</div>
        <div class="sh-note">Образ подходит любому твоему герою. За 🥐 — копишь уроками, за 💎 — сразу.</div>` : ""}
      ${group("frame", "🖼 Рамки")}${group("color", "🎨 Цвет ника")}${group("badge", "🏅 Значок у ника")}
      <div class="sh-note">Скины покупаются за 💎 или выпадают из сундуков.</div>`;
body.querySelectorAll("[data-look]").forEach(b => b.onclick = () => { if (wearLook(+b.dataset.look)) { vibrate("light"); renderShop(); } });
body.querySelectorAll("[data-eq]").forEach(b => b.onclick = async () => {
const on = (eq[b.dataset.eq] === b.dataset.id);
b.disabled = true;
const r = await equip(b.dataset.eq, on ? null : b.dataset.id);
if (r.error) showToast(r.error); else vibrate("light");
renderShop();
});
bindBuy(body);
}
function tabNicks(body) {
const m = me() || {}, items = catalog().items, have = m.nick_coupons || 0;
const it = (id) => items.find(x => x.id === id);
const c = it("nick_coupon"), s = it("nick_slot");
body.innerHTML = `
      ${c ? `<div class="sh-item big"><div class="sh-ic">🎟</div><div class="sh-tx"><b>Купон «редкий ник»</b><small>Короткий ник из 3–4 знаков, например @dag${have ? ` · у тебя: ${have}` : ""}</small></div>${buyBtn(c)}</div>` : ""}
      ${s ? `<div class="sh-item big"><div class="sh-ic">➕</div><div class="sh-tx"><b>Ещё одно место под ник</b><small>Можно держать больше ников</small></div>${buyBtn(s)}</div>` : ""}
      <div class="sh-note">Ник добавляется в ⚙️ → «Аккаунт».<br>Скоро: рынок ников между игроками за 💎.</div>`;
bindBuy(body);
}
function tabUseful(body) {
const items = catalog().items, it = (id) => items.find(x => x.id === id);
const fr = typeof streakInfo === "function" ? (streakInfo() || {}).freezes : null;
const hn = window.Hearts ? Hearts.n() : null;
const f = it("freeze"), h = it("hearts"), bo = it("double_bur");
const m = me() || {}, bu = (+m.boost_until || 0) * 1000, act = bu > Date.now(), x = m.exchange;
const dt = (ms) => new Date(ms).toLocaleDateString("ru-RU", { day: "numeric", month: "long" });
const maxed = act && bu + BOOST_DAYS * BOOST_DAY > Date.now() + BOOST_MAX * BOOST_DAY;
const dn = (n) => { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? "день" : a >= 2 && a <= 4 && (b < 12 || b > 14) ? "дня" : "дней"; };
body.innerHTML = `
      ${bo ? `<div class="sh-item big${act ? " sh-on" : ""}"><div class="sh-ic">⚡</div><div class="sh-tx"><b>Двойные бурекасы · 7 дней</b><small>${act ? `Включено до ${dt(bu)} · ` : ""}За учёбу 🥐 в 2 раза больше</small></div>${maxed ? `<span class="sh-buy poor">Максимум</span>` : buyBtn(bo, act ? `+7 дней · ${priceText(bo.price)}` : null)}</div>` : ""}
      ${x ? `<div class="sh-item big"><div class="sh-ic">🔄</div><div class="sh-tx"><b>Обмен ${num(x.bur)} 🥐 → ${x.gems} 💎</b><small>${x.wait ? `Откроется через ${x.wait} ${dn(x.wait)}` : x.left ? `На этой неделе можно ещё ${x.left} 💎` : "На этой неделе уже всё — новая неделя с понедельника"}</small></div>${x.wait ? `<span class="sh-buy poor">🔒</span>` : !x.left ? `<span class="sh-buy poor">✓</span>` : `<button class="sh-buy${bur() >= x.bur ? "" : " poor"}" id="shExch">${num(x.bur)} 🥐</button>`}</div>` : ""}
      ${f ? `<div class="sh-item big"><div class="sh-ic">❄️</div><div class="sh-tx"><b>Заморозка серии</b><small>Пропустишь день — серия не сгорит${fr != null ? ` · есть: ${fr} из ${MAX_FREEZES}` : ""}</small></div>${fr != null && fr >= MAX_FREEZES ? `<span class="sh-buy poor">Максимум</span>` : buyBtn(f)}</div>` : ""}
      ${h ? `<div class="sh-item big"><div class="sh-ic">❤️</div><div class="sh-tx"><b>Полные сердечки</b><small>Сразу ${(window.Hearts && Hearts.MAX) || 10} ❤️${hn != null ? ` · сейчас: ${hn === Infinity ? "∞" : hn}` : ""}</small></div>${hn === Infinity || hn >= ((window.Hearts && Hearts.MAX) || 10) ? `<span class="sh-buy poor">Уже полные</span>` : buyBtn(h)}</div>` : ""}
      <div class="sh-note">🥐 бурекасы дают за уроки: 1 очко = ${act ? `2 🥐 (ускоритель до ${dt(bu)})` : "1 🥐"}.${x ? "<br>Обратно 💎 в 🥐 не меняются." : ""}</div>`;
bindBuy(body);
const ex = body.querySelector("#shExch");
if (ex) ex.onclick = async () => {
if (bur() < x.bur) { needSheet("bur", x.bur - bur()); return; }
if (!ex.classList.contains("confirm")) { ex.classList.add("confirm"); ex.textContent = `Поменять на ${x.gems} 💎?`; vibrate("light"); return; }
ex.disabled = true; ex.textContent = "…";
const r = await call("/exchange", { gems: x.gems });
if (r.error === "not_enough") { renderShop(); needSheet("bur", +r.need || 1); return; }
if (r.error) { showToast(r.error); vibrate("error"); renderShop(); return; }
vibrate("success"); playSound("right"); toast(`💎 +${x.gems}!`);
renderShop();
};
}
function tabGems(body) {
const packs = catalog().packs;
body.innerHTML = `
      <div class="sh-gems">${packs.map((p, i) => `<button class="sh-pack${i === 1 ? " best" : ""}" data-pack="${esc(p.id)}">
          ${i === 1 ? `<i class="sh-hit">выгодно</i>` : ""}<span class="sh-pack-g">💎 ${p.gems}</span><span class="sh-pack-s">${p.stars} ⭐</span></button>`).join("")}</div>
      <div class="sh-note">💎 — для скинов, редких ников и больших сундуков.<br>Оплата звёздами Telegram, разовая.</div>`;
body.querySelectorAll("[data-pack]").forEach(b => b.onclick = () => payGems(b));
}
async function payGems(b) {
const tgw = window.Telegram && Telegram.WebApp;
if (!live() || !tgw || typeof tgw.openInvoice !== "function") { showToast("Оплата работает в приложении Hirbis в Telegram"); return; }
b.disabled = true;
const r = await call("/gems_invoice", { pack: b.dataset.pack });
if (r.error || !r.link) { showToast(r.error || "Оплата сейчас недоступна"); b.disabled = false; return; }
const before = gems();
tgw.openInvoice(r.link, async (status) => {
if (status !== "paid") { if (status === "failed") showToast("Оплата не прошла"); b.disabled = false; return; }
showToast("Зачисляю 💎…");
for (let i = 0; i < 10 && gems() <= before; i++) { await new Promise(res => setTimeout(res, 1500)); Eco._quiet = true; await refresh(); Eco._quiet = false; }
if (gems() > before) { toast(`💎 +${gems() - before}!`); vibrate("success"); if (window.HAnim) HAnim.confetti({ size: "big" }); }
else showToast("Оплата прошла — 💎 придут через минуту 🙏");
if (!document.getElementById("shop").hidden) renderShop();
});
}
function needSheet(cur, n) {
const old = document.getElementById("mgNeed"); if (old) old.remove();
const s = document.createElement("div");
s.id = "mgNeed";
const isGem = cur === "gems";
s.innerHTML = `<div class="mg-sheet">
        <div class="mg-need-bird" id="mgNeedBird"></div>
        <div class="mg-need-h">Нужно ещё ${num(n)} ${isGem ? "💎" : burWord(n)}</div>
        <div class="mg-need-sub">${isGem ? "💎 есть в сундуках и в магазине" : "Пройди урок — и 🥐 появятся"}</div>
        <button class="btn blue" id="mgNeedGo">${isGem ? "💎 Получить" : "🎯 К урокам"}</button>
        <button class="btn ghost" id="mgNeedNo">Позже</button></div>`;
document.body.appendChild(s);
requestAnimationFrame(() => s.classList.add("show"));
const close = () => { s.classList.remove("show"); setTimeout(() => s.remove(), 250); };
s.onclick = (e) => { if (e.target === s) close(); };
s.querySelector("#mgNeedNo").onclick = close;
s.querySelector("#mgNeedGo").onclick = () => { close(); if (isGem) openShop("gems"); else showPath(); };
if (window.HAnim) HAnim.mascot(s.querySelector("#mgNeedBird"), "think", { size: 80 });
vibrate("warning");
}
function burWord(n) { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? "бурекас" : a >= 2 && a <= 4 && (b < 12 || b > 14) ? "бурекаса" : "бурекасов"; }
function skin(x) {
const ok = (id, kind) => (typeof id === "string" && BY_ID[id] && BY_ID[id].kind === kind) ? id : null;
const f = ok(x && x.frame, "frame"), c = ok(x && x.color, "color"), b = ok(x && x.badge, "badge");
return { frame: f ? " sk-f-" + f : "", color: c ? " sk-c-" + c : "", badge: b ? ` <span class="sk-badge">${BY_ID[b].ic}</span>` : "" };
}
const Mock = (function () {
const K = "eco_mock", CAP = 1500;
const mskDay = () => { const d = new Date(Date.now() + 3 * 3600e3); return d.getUTCFullYear() + "-" + (d.getUTCMonth() + 1) + "-" + d.getUTCDate(); };
const lessonsDone = () => (store.get("done", []) || []).filter(id => /^a1-\d+-\d+$/.test(id));
const questsDone = () => { const o = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^hirbis_quest_q-/.test(k) && localStorage.getItem(k) === "true") o.push(k.slice(7)); } } catch (e) {} return o; };
function earned() {
let s = 0;
try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^hirbis_points_\d{4}-\d{1,2}-\d{1,2}$/.test(k)) s += Math.min(CAP, Number(JSON.parse(localStorage.getItem(k))) || 0); } } catch (e) {}
return s;
}
function st() {
let s = store.get(K, null);
if (!s) s = { spent: 0, bonus: 0, gems: 0, coupons: 0, chests: [{ id: 1, kind: "welcome", src: "welcome", at: Date.now() / 1e3 }], next: 2, items: [], equip: {}, daily: "", seenL: lessonsDone(), seenQ: questsDone() };
lessonsDone().forEach(id => { if (!s.seenL.includes(id)) { s.seenL.push(id); s.chests.push({ id: s.next++, kind: "chest", src: "lesson", at: Date.now() / 1e3 }); } });
const hk = Object.assign({}, ((store.get("hanukkah", {}) || {}).c) || {}, ((store.get("hk_test", {}) || {}).c) || {});
s.hkSeen = s.hkSeen || [];
Object.keys(hk).forEach(d => { if (/^2026-12-(0[4-9]|1[01])$/.test(d) && !s.hkSeen.includes(d)) { s.hkSeen.push(d); s.bonus += 50; } });
if (s.hkSeen.length >= 8 && !s.hkDone) { s.hkDone = 1; s.chests.push({ id: s.next++, kind: "hanukkah", src: "event", at: Date.now() / 1e3 }); ["badge_hanukkah", "look_9"].forEach(k => { if (!s.items.includes(k)) s.items.push(k); }); }
if (!s.created) s.created = Date.now() / 1e3;
questsDone().forEach(id => { if (!s.seenQ.includes(id)) { s.seenQ.push(id); s.chests.push({ id: s.next++, kind: "big", src: "level", at: Date.now() / 1e3 }); } });
return s;
}
const save = (s) => store.set(K, s);
const legacy = () => Number(store.get("wallet_spent", 0)) || 0;
const burOf = (s) => Math.max(0, earned() - legacy() - s.spent + s.bonus);
const SRV_CAT = Object.fromEntries(CAT.map(x => [x.id, Object.assign({ name: x.name, icon: x.ic || "", cur: x.price.gems != null ? "gems" : "bur", price: x.price.gems != null ? x.price.gems : x.price.bur },
["frame", "color", "badge"].includes(x.kind) ? { slot: x.kind }
: x.kind === "look" || x.kind === "boost" ? Object.assign({ kind: x.kind }, x.alt ? { gems: x.alt.gems } : {}, x.event ? { event: x.event } : {}, x.rare ? { tier: "epic" } : {})
: { kind: x.kind === "chest" ? "chest" : /nick/.test(x.kind) ? "nick" : "perk" })]));
const weekMsk = () => { const d = new Date(Date.now() + 3 * 3600e3), m = new Date(d.getTime() - ((d.getUTCDay() + 6) % 7) * 864e5); return m.toISOString().slice(0, 10); };
const exch = (s) => { const rest = 7 * 86400 - (Date.now() / 1e3 - (s.created || 0)); return { bur: 1000, gems: 10, week: 20,
left: Math.max(0, 20 - (s.exW === weekMsk() ? s.exG || 0 : 0)), wait: rest > 0 ? Math.ceil(rest / 86400) : 0 }; };
const SRV_PACKS = Object.fromEntries(PACKS.map(p => [p.id, { stars: p.stars, gems: p.gems }]));
const eco = (s) => ({ bur: burOf(s), gems: s.gems, nick_coupons: s.coupons || 0, daily_ready: s.daily !== mskDay(), chests: s.chests,
inv: { items: s.items, equip: Object.assign({ frame: "", color: "", badge: "" }, s.equip) }, catalog: SRV_CAT, packs: SRV_PACKS, minigame_cost: { wheel: MINIGAME_PRICE },
boost_until: (s.boost || 0) > Date.now() / 1e3 ? s.boost : 0, exchange: exch(s) });
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (l) => l[Math.floor(Math.random() * l.length)];
const ORDER = ["rare", "super", "epic", "mythic", "legendary"], UP = { rare: .5, super: .4, epic: .3, mythic: .4 };
const START = { chest: 0, daily: 0, big: 2, welcome: 2, hanukkah: 2 };
function reward(s, rar) {
const skin = (cheap) => {
const l = CAT.filter(x => ["frame", "color", "badge"].includes(x.kind) && !x.event && ((x.price.gems || 0) <= 80) === cheap && !s.items.includes(x.id));
if (!l.length) { const g = cheap ? 40 : 120; s.gems += g; return { type: "gems", amount: g }; }
const it = pick(l); s.items.push(it.id); return { type: "skin", item: { id: it.id, name: it.name, icon: it.ic || "", slot: it.kind } };
};
if (rar === "rare") { const a = rnd(20, 40); s.bonus += a; return { type: "bur", amount: a }; }
if (rar === "super") { if (Math.random() < .25) return { type: "hearts" }; const a = rnd(60, 100); s.bonus += a; return { type: "bur", amount: a }; }
if (rar === "epic") { const k = pick(["gems", "bur", "freeze"]); if (k === "gems") { const a = rnd(5, 10); s.gems += a; return { type: "gems", amount: a }; } if (k === "bur") { s.bonus += 200; return { type: "bur", amount: 200 }; } return { type: "freeze" }; }
if (rar === "mythic") { const k = pick(["gems", "skin", "plus"]); if (k === "gems") { s.gems += 25; return { type: "gems", amount: 25 }; } return k === "skin" ? skin(true) : { type: "plus", amount: 1 }; }
const k = pick(["gems", "skin", "coupon", "plus"]);
if (k === "gems") { s.gems += 100; return { type: "gems", amount: 100 }; }
if (k === "coupon") { s.coupons = (s.coupons || 0) + 1; return { type: "nick_coupon" }; }
return k === "skin" ? skin(false) : { type: "plus", amount: 3 };
}
async function call(path, b) {
await new Promise(r => setTimeout(r, 120));
const s = st();
const out = (extra) => { save(s); return Object.assign({ eco: eco(s) }, extra || {}); };
const short = (cur, price) => out({ error: "not_enough", need: price - (cur === "gems" ? s.gems : burOf(s)), cur });
switch (path) {
case "/me": return out();
case "/daily":
if (s.daily === mskDay()) return out({ error: "Сегодня сундук уже забран. Новый — завтра 🌙" });
s.daily = mskDay(); s.chests.push({ id: s.next++, kind: "daily", src: "daily", at: Date.now() / 1e3 });
return out({ ok: true });
case "/open": {
const i = s.chests.findIndex(c => String(c.id) === String(b.id));
if (i < 0) return out({ error: "Сундук не найден" });
const c = s.chests.splice(i, 1)[0];
let k = START[c.kind] || 0; const steps = [ORDER[k]];
while (k < 4 && Math.random() < UP[ORDER[k]]) { k++; steps.push(ORDER[k]); }
return out({ ok: true, kind: c.kind, steps, rarity: ORDER[k], reward: reward(s, ORDER[k]) });
}
case "/buy": {
const it = BY_ID[b.item]; if (!it) return out({ error: "Такого товара нет" });
if (it.event) return out({ error: "Это награда ивента — её не купить 🙂" });
if (["frame", "color", "badge"].includes(it.kind) && s.items.includes(it.id)) return out({ error: "Это уже твоё 🙂" });
if (it.kind === "look" && s.items.includes(it.id)) return out({ error: "Этот образ уже твой 🙂" });
let p = it.price;
if (it.kind === "look" && b.pay === "gems") { if (!it.alt) return out({ error: "Этот образ — только за бурекасы 🥐" }); p = it.alt; }
const now = Date.now() / 1e3;
if (it.kind === "boost" && (s.boost || 0) + 7 * 86400 > now + 28 * 86400) return out({ error: "Ускоритель и так включён надолго — больше 28 дней вперёд нельзя 🙂" });
if (p.gems != null) { if (s.gems < p.gems) return short("gems", p.gems); s.gems -= p.gems; }
else { if (burOf(s) < p.bur) return short("bur", p.bur); s.spent += p.bur; }
let apply = {};
if (it.kind === "boost") s.boost = Math.max(now, s.boost || 0) + 7 * 86400;
else if (it.kind === "chest") s.chests.push({ id: s.next++, kind: it.gives, src: "shop", at: Date.now() / 1e3 });
else if (it.kind === "nick_coupon") s.coupons = (s.coupons || 0) + 1;
else if (it.kind === "freeze" || it.kind === "hearts") apply = { type: it.kind };
else if (it.kind !== "nick_slot") s.items.push(it.id);
return out({ ok: true, item: it.id, apply });
}
case "/equip": {
if (b.item && !s.items.includes(b.item)) return out({ error: "Этого скина у тебя нет" });
if (b.item) s.equip[b.slot] = b.item; else delete s.equip[b.slot];
return out({ ok: true });
}
case "/spend": if (burOf(s) < MINIGAME_PRICE) return short("bur", MINIGAME_PRICE); s.spent += MINIGAME_PRICE; return out({ ok: true });
case "/exchange": {
const x = exch(s), n = Math.floor(+b.gems || 0);
if (x.wait) return out({ error: `Обмен откроется через ${x.wait} дн. после начала учёбы 🙂` });
if (n <= 0 || n % 10) return out({ error: "Меняем по 10 💎" });
if (n > x.left) return out({ error: `На этой неделе можно ещё ${x.left} 💎. Новая неделя — с понедельника` });
const c = n / 10 * 1000;
if (burOf(s) < c) return short("bur", c);
const wk = weekMsk();
s.exG = (s.exW === wk ? s.exG || 0 : 0) + n; s.exW = wk; s.spent += c; s.gems += n;
return out({ ok: true });
}
case "/gems_invoice": return { error: "Оплата работает в приложении Hirbis в Telegram" };
default: return { error: "not found" };
}
}
async function wrapped(path, b) { const r = await call(path, b); if (r && r.eco) setMe(r.eco); return r; }
return { call: wrapped, add(o) { const s = st(); if (o.bur) s.bonus += o.bur; if (o.gems) s.gems += o.gems; save(s); return refresh(); } };
})();
let rt = null;
const origSet = store.set.bind(store);
store.set = (k, v) => {
origSet(k, v);
if (k === "done" || k === "hanukkah" || k === "hk_test" || /^quest_q-/.test(k) || /^points_/.test(k)) { clearTimeout(rt); rt = setTimeout(refresh, live() ? 5000 : 400); }
};
const Eco = window.Eco = { me, refresh, spend, buy, open, equip, daily, bur, gems, chipsHTML, paint, openShop, needSheet, burWord, skin, catalog, RAR, KIND, PRICE: MINIGAME_PRICE, _quiet: false, mock: Mock,
buyBtn, buyTap, hasLook, priceText };
const card = document.getElementById("go-shop");
if (card) card.onclick = () => openShop("chests");
const prevToday = window.updateToday;
window.updateToday = function () { prevToday(); homeBar(); paint(); };
homeBar(); paint();
Eco._quiet = true;
setTimeout(() => refresh().then(() => { Eco._quiet = false; }), live() ? 3000 : 300);
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== plus.js ===== */
try {
(function () {
const PRICE = 50, DAYS = 30;
const tg = window.Telegram && Telegram.WebApp;
const consented = () => { try { return !!JSON.parse(localStorage.getItem("hirbis_sync_ok") || "false"); } catch (e) { return false; } };
const canPay = () => !!(tg && tg.initData && typeof tg.openInvoice === "function" && window.hirbisSync && hirbisSync.active && consented());
const whyNot = () => tg && tg.initData && !consented() ? "Сначала разреши сохранять прогресс (⚙️ → Аккаунт)" : "Оплата и промокоды работают в приложении Hirbis в Telegram";
const until = () => { const p = store.get("plus", null); return p && p.until ? p.until : 0; };
const active = () => until() * 1000 > Date.now();
const dateText = t => new Date(t * 1000).toLocaleDateString("ru-RU", { day: "numeric", month: "long" });
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
let promo = null;
function setUntil(t) {
const old = until();
store.set("plus", { until: t || 0 });
if (window.Hearts) Hearts.render();
return t > old;
}
async function call(path, body) {
try { return await hirbisSync.api(path, body || {}); }
catch (e) { return { error: e.server ? e.message : "Нет связи с сервером" }; }
}
function open(from, onClose) {
const old = document.getElementById("plusSheet"); if (old) old.remove();
promo = null;
const w = document.createElement("div");
w.id = "plusSheet";
document.body.appendChild(w);
const close = () => { w.classList.remove("show"); setTimeout(() => w.remove(), 250); if (onClose) onClose(); };
w.onclick = (e) => { if (e.target === w) close(); };
render(w, close);
requestAnimationFrame(() => w.classList.add("show"));
if (canPay()) call("/plus/status").then(r => { if (r && !r.error) { hirbisSync.gotMe(r); if (document.body.contains(w)) render(w, close); } });
}
function render(w, close) {
const on = active(), price = promo ? promo.price : PRICE;
w.innerHTML = `<div class="pl-card">
        <button class="pl-x" aria-label="Закрыть">✕</button>
        <div class="pl-top"><div class="pl-bird" id="plBird"></div>
          <div class="pl-name">Hirbis <b>Plus</b></div></div>
        <div class="pl-big">❤️ <span>∞</span></div>
        <div class="pl-sub">${on ? `Включён до <b>${dateText(until())}</b>` : "Бесконечные сердечки — учись без остановок"}</div>
        <ul class="pl-list"><li>❤️ Ошибки не отнимают сердечки</li><li>🚀 Уроки без ожидания</li><li>💜 Ты помогаешь Hirbis расти</li></ul>
        <button class="btn pl-buy" id="plBuy">${on ? "Продлить на 30 дней" : "Оформить на 30 дней"} · ${promo && promo.price < PRICE ? `<s>${PRICE}</s> ` : ""}${price} ⭐</button>
        ${promo ? `<div class="pl-promo-ok">🎟 Промокод ${esc(promo.code)}: скидка ${promo.discount}%</div>`
: `<button class="pl-link" id="plHave">Есть промокод?</button><div class="pl-promo" id="plPromo" hidden>
              <input id="plCode" maxlength="32" placeholder="ПРОМОКОД" autocomplete="off" autocapitalize="characters">
              <button class="btn blue" id="plApply">Применить</button></div>`}
        <div class="pl-note">Оплата звёздами Telegram. Разовая, без автосписаний.</div>
      </div>`;
if (window.HAnim) HAnim.mascot(w.querySelector("#plBird"), on ? "cheer" : "happy", { size: 74 });
w.querySelector(".pl-x").onclick = close;
const have = w.querySelector("#plHave");
if (have) have.onclick = () => { have.hidden = true; const p = w.querySelector("#plPromo"); p.hidden = false; p.querySelector("input").focus(); };
const ap = w.querySelector("#plApply");
if (ap) ap.onclick = () => applyCode(w, close);
const code = w.querySelector("#plCode");
if (code) code.onkeydown = (e) => { if (e.key === "Enter") applyCode(w, close); };
w.querySelector("#plBuy").onclick = () => buy(w, close);
}
let applying = false;
async function applyCode(w, close) {
const code = (w.querySelector("#plCode").value || "").trim().toUpperCase();
if (!code || applying) return;
if (!canPay()) { showToast(whyNot()); return; }
applying = true;
try { await applyCode2(w, close, code); } finally { applying = false; }
}
async function applyCode2(w, close, code) {
const r = await call("/plus/promo", { code });
if (r.error) { showToast(r.error); if (typeof vibrate === "function") vibrate("error"); return; }
hirbisSync.gotMe(r);
if (r.granted) { celebrate(`Hirbis Plus включён на ${r.granted} ${daysWord(r.granted)} 🎉`); render(w, close); return; }
promo = { code: r.code, price: r.price, discount: r.discount };
showToast(`Скидка ${r.discount}% 🎟`);
render(w, close);
}
async function buy(w, close) {
if (!canPay()) { showToast(whyNot()); return; }
const btn = w.querySelector("#plBuy");
btn.disabled = true; btn.textContent = "Готовлю оплату…";
const r = await call("/plus/invoice", promo ? { code: promo.code } : {});
if (r.error || !r.link) { showToast(r.error || "Оплата сейчас недоступна"); render(w, close); return; }
const before = until();
tg.openInvoice(r.link, (status) => {
if (status === "paid") waitPaid(before, w, close);
else { if (status === "failed") showToast("Оплата не прошла"); render(w, close); }
});
}
async function waitPaid(before, w, close) {
const btn = w.querySelector("#plBuy"); if (btn) { btn.disabled = true; btn.textContent = "Включаю Plus…"; }
for (let i = 0; i < 10; i++) {
await new Promise(res => setTimeout(res, 1500));
const r = await call("/plus/status");
if (r && !r.error) { hirbisSync.gotMe(r); if (until() > before) break; }
}
if (until() > before) celebrate("Hirbis Plus включён! ❤️ ∞");
else showToast("Оплата прошла — Plus включится через минуту 🙏");
promo = null;
if (document.body.contains(w)) render(w, close);
}
function celebrate(text) {
if (typeof vibrate === "function") vibrate("success");
if (window.HAnim) HAnim.play("toast", { text }); else showToast(text);
}
function daysWord(n) { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? "день" : a >= 2 && a <= 4 && (b < 12 || b > 14) ? "дня" : "дней"; }
function settingsHTML() {
const on = active();
return `<button class="pl-set ${on ? "on" : ""}" id="plusOpen"><span class="pl-set-i">${on ? "✨" : "❤️"}</span>
      <span><b>Hirbis Plus</b><i>${on ? "до " + dateText(until()) + " · ∞ сердечек" : "Бесконечные сердечки · " + PRICE + " ⭐"}</i></span><span class="pl-set-a">›</span></button>`;
}
document.addEventListener("click", (e) => { if (e.target.closest && e.target.closest("#plusOpen")) open("settings"); });
window.Plus = { active, until, setUntil, open, settingsHTML, PRICE, DAYS };
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== lessonui.js ===== */
try {
(function () {
const MAX = 10, REGEN_MS = 9 * 60 * 1000;
const HEART = `<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21.2 10.6 20C5.4 15.3 2 12.2 2 8.4 2 5.3 4.4 3 7.4 3c1.8 0 3.5.8 4.6 2.1C13.1 3.8 14.8 3 16.6 3 19.6 3 22 5.3 22 8.4c0 3.8-3.4 6.9-8.6 11.6z" fill="currentColor"/><path d="M6.4 6.6c.9-.9 2.2-1.1 3.2-.6" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity=".55"/></svg>`;
const unlimited = () => (typeof testMode === "function" && testMode()) || !!(window.Plus && Plus.active());
function state() {
const s = Object.assign({ n: MAX, t: Date.now() }, store.get("hearts", {}));
if (!(s.t <= Date.now())) s.t = Date.now();
if (s.n < MAX) {
const gained = Math.floor((Date.now() - s.t) / REGEN_MS);
if (gained > 0) { s.n = Math.min(MAX, s.n + gained); s.t += gained * REGEN_MS; store.set("hearts", s); }
}
return s;
}
function msToNext() { const s = state(); return s.n >= MAX ? 0 : Math.max(0, REGEN_MS - (Date.now() - s.t)); }
function minsText(ms) { const m = Math.ceil(ms / 60000); return m + " мин"; }
const freeId = (id) => /^a1-[123]-\d+$/.test(String(id || ""));
const freeNow = () => !!(lesson && freeId(lesson.id));
const spends = () => lesson && !lesson.practice && !lesson.review && !unlimited() && !freeNow();
const Hearts = {
MAX,
freeId,
n: () => (unlimited() ? Infinity : state().n),
render(bump) {
const el = document.getElementById("hearts");
if (!el) return;
const n = freeNow() && !(lesson.practice || lesson.review) ? Infinity : Hearts.n();
if (n !== Infinity && spends() && /^a1-/.test(String(lesson.id)) && !store.get("heartsIntro", false)) {
store.set("heartsIntro", true);
if (typeof showToast === "function") showToast("❤️ Дальше ошибка стоит сердечко — новое появляется каждые 9 минут");
}
el.className = "hearts" + (n === 0 ? " empty" : "") + (bump ? " lost" : "") + (window.Plus && Plus.active() ? " plus" : "");
el.innerHTML = HEART + `<b>${n === Infinity ? "∞" : n}</b>`;
el.onclick = () => { if (window.Plus) Plus.open("hearts"); };
},
lose() {
if (!spends()) return;
const s = state();
if (s.n >= MAX) s.t = Date.now();
s.n = Math.max(0, s.n - 1);
store.set("hearts", s);
Hearts.render(true);
if (window.HAnim) { const el = document.getElementById("hearts"); if (el) HAnim.shake(el); }
},
gain(k) { const s = state(); s.n = Math.min(MAX, s.n + (k || 1)); if (s.n >= MAX) s.t = Date.now(); store.set("hearts", s); Hearts.render(); },
out: () => spends() && state().n <= 0,
outModal(onClose) {
const old = document.getElementById("hOut"); if (old) old.remove();
const begun = Object.keys(store.get("parts", {})).filter(id => store.get("parts", {})[id] > 0);
let practiceIds = doneLessons().filter(id => /^a1-\d+-\d+$/.test(id));
if (!practiceIds.length) practiceIds = begun.length ? begun : ["a1-1-1"];
const w = document.createElement("div");
w.id = "hOut";
w.innerHTML = `<div class="ho-card">
          <div class="ho-heart">${HEART}</div>
          <h2>Сердечки кончились</h2>
          <p>Новое ❤️ через <b id="hoLeft">${minsText(msToNext())}</b></p>
          ${window.Plus ? `<button class="btn plus-btn" id="hoPlus">✨ Hirbis Plus: ∞ ❤️</button>` : ""}
          ${practiceIds.length ? `<button class="btn blue" id="hoPractice">💪 Тренировка: +1 ❤️</button>` : ""}
          <button class="btn ghost" id="hoWait">Подожду</button>
        </div>`;
document.body.appendChild(w);
requestAnimationFrame(() => w.classList.add("show"));
if (typeof vibrate === "function") vibrate("warning");
if (window.track) track("hearts_out");
const tick = setInterval(() => { const el = document.getElementById("hoLeft"); if (!el) return clearInterval(tick); el.textContent = minsText(msToNext()); }, 20000);
const close = () => { clearInterval(tick); w.classList.remove("show"); setTimeout(() => w.remove(), 250); };
w.querySelector("#hoWait").onclick = () => { close(); (onClose || showPath)(); };
const hp = w.querySelector("#hoPlus");
if (hp) hp.onclick = () => { close(); Plus.open("out", () => (onClose || showPath)()); };
const pb = w.querySelector("#hoPractice");
if (pb) pb.onclick = () => { close(); startPractice(practiceIds[Math.floor(Math.random() * practiceIds.length)]); };
}
};
function startPractice(id) {
getLesson(id).then(raw => {
const data = JSON.parse(JSON.stringify(raw));
data.id = "practice"; data.practice = true; data.title = "Тренировка 💪";
startLesson(data);
}).catch(() => showPath());
}
function askExit() {
if (document.getElementById("exAsk")) return;
const w = document.createElement("div");
w.id = "exAsk";
w.innerHTML = `<div class="ho-card"><div class="ho-bird" id="exBird"></div><h2>Точно выйти?</h2>
      <p>Прогресс этой части не сохранится</p>
      <button class="btn blue" id="exStay">Остаться</button><button class="btn ghost ex-leave" id="exLeave">Выйти</button></div>`;
document.body.appendChild(w);
requestAnimationFrame(() => w.classList.add("show"));
if (window.HAnim) HAnim.mascot(document.getElementById("exBird"), "sad", { size: 90 });
const close = () => { w.classList.remove("show"); setTimeout(() => w.remove(), 250); };
w.querySelector("#exStay").onclick = close;
w.querySelector("#exLeave").onclick = () => {
if (window.track && typeof lessonTag === "function") track("lesson_exit", lessonTag(lesson));
close(); hideFeedback(); showPath();
};
}
const x = document.getElementById("exClose");
if (x) x.onclick = askExit;
window.Hearts = Hearts;
window.startPractice = startPractice;
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== tutorial.js ===== */
try {
(function () {
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const fn = () => (typeof friendName === "function" ? friendName() : "Давид");
const slides = () => [
{ pic: window.HAnim ? `<div class="tu-bird" id="tuBird"></div>` : `<img src="assets/udod.png" alt="Хибри" class="tu-bird">`, h: "Шалом! Я Хибри 👋",
p: `Здесь ты учишься <b>говорить</b> на иврите — как живут в Израиле. Ты прилетаешь к ${fn() === "Циля" ? "Циле" : "Давиду"}, и каждый уровень — новая глава вашей истории.`,
list: ["📚 1 уровень = 7 коротких уроков", "🎬 потом — квест: живая сцена", "🏁 10 уровней — и экзамен A1"] },
{ pic: `<div class="tu-icons"><span>👆</span><span>🔊</span><span>🧩</span><span>⚡</span></div>`, h: "Уроки — это мини-игры",
p: "Выбери перевод, послушай и угадай, собери фразу, блиц на 30 секунд. Урок делится на короткие части по 2–3 минуты.",
list: ["Ошибся — не страшно, слово вернётся", "Без ошибок — урок ★ золотой, очки ×2", "Забыл, как читается? Нажми на динамик"] },
{ pic: `<div class="tu-icons"><span>🔥</span><span>📅</span><span>❄️</span></div>`, h: "Огоньки и серия",
p: "Отвечай правильно подряд — разгорается огонь: 5х, 10х… и очков больше. Занимайся каждый день — растёт серия.",
list: ["❄️ Заморозка спасёт, если пропустил день", "Очки за день видны на главной", "Квест даёт в 1,5 раза больше очков"] },
{ pic: `<div class="tu-icons"><span>🗣️</span></div>`, h: "В квестах ты говоришь сам",
p: "В квесте ты видишь подсказку — фразу на иврите с переводом. Отвечаешь кнопкой, а потом можешь <b>сказать фразу вслух</b> 🎤 — так запоминается лучше всего.",
mic: true,
list: ["💡 Не знаешь как — есть подсказка", "🙊 Нельзя говорить вслух — можно кнопками", "Говорить тяжело — дам уроки повторения"] },
{ pic: `<div class="tu-icons"><span>👥</span><span>🏆</span></div>`, h: "Друзья и награды",
p: "Добавляй друзей по нику во вкладке «Друзья». Проходи уровни на золото — получишь медаль главы.",
list: ["🥇 все уровни золотые — золотая медаль", "⚙️ настройки — звук, транскрипция, аккаунт", "Готов? Первый урок уже ждёт 👇"], last: true },
];
window.showTutorial = function (onDone) {
const S = slides();
let i = 0;
let box = document.getElementById("tutorial");
if (box) box.remove();
box = document.createElement("div");
box.id = "tutorial"; box.className = "tu";
document.body.appendChild(box);
const close = () => { try { store.set("tutorSeen", true); } catch (e) {} box.classList.remove("show"); setTimeout(() => box.remove(), 300); if (onDone) onDone(); };
const render = () => {
const s = S[i];
box.innerHTML = `<div class="tu-card">
        <div class="tu-top"><div class="tu-dots">${S.map((_, k) => `<i class="${k === i ? "on" : k < i ? "was" : ""}"></i>`).join("")}</div><button class="tu-skip" id="tuSkip">Пропустить</button></div>
        <div class="tu-body slide-in">${s.pic}<h2>${s.h}</h2><p>${s.p}</p>
          ${s.mic ? `<div class="tu-mic"><button class="q-mic" id="tuMic" type="button"><span>🎤</span><b>Проверить: скажи «שָׁלוֹם»</b></button><div class="tu-mic-res" id="tuMicRes"></div></div>` : ""}
          <ul>${s.list.map(x => `<li>${x}</li>`).join("")}</ul></div>
        <div class="tu-nav">${i ? `<button class="btn ghost" id="tuBack">Назад</button>` : ""}<button class="btn blue" id="tuNext">${s.last ? "Поехали! 🚀" : "Дальше"}</button></div></div>`;
const tb = box.querySelector("#tuBird");
if (tb && window.HAnim) HAnim.mascot(tb, "wave", { size: 120 });
box.querySelector("#tuSkip").onclick = close;
box.querySelector("#tuNext").onclick = () => { if (S[i].last) close(); else { i++; render(); } if (typeof playSound === "function") playSound("pop"); };
const b = box.querySelector("#tuBack"); if (b) b.onclick = () => { i--; render(); };
const mic = box.querySelector("#tuMic");
if (mic) {
const res = box.querySelector("#tuMicRes");
if (!SR) { mic.disabled = true; res.innerHTML = "На этом устройстве голос не работает — в квестах будешь отвечать кнопками. Это нормально 👍"; }
else mic.onclick = () => {
mic.classList.add("on"); mic.querySelector("b").textContent = "Слушаю…";
listenHe((alts) => {
mic.classList.remove("on"); mic.querySelector("b").textContent = "Ещё раз";
const ok = alts.some(t => heSim(t, "שָׁלוֹם") >= 0.6);
res.innerHTML = ok ? `✅ Отлично! Я услышал «${alts[0]}» — голос работает` : `Услышал «${alts[0] || "…"}». Скажи ещё раз: <b>шалом</b>`;
if (ok && typeof playSound === "function") playSound("right");
}, (err) => {
mic.classList.remove("on"); mic.querySelector("b").textContent = "Ещё раз";
res.innerHTML = (err === "not-allowed" || err === "service-not-allowed") ? "Микрофон не разрешён. Ничего страшного — в квестах будешь отвечать кнопками, а разрешить можно потом."
: err === "no-speech" ? "Ничего не услышал 🙉 Нажми и скажи погромче" : "Голос здесь не заработал — в квестах будут кнопки 👍";
});
};
}
};
render();
requestAnimationFrame(() => box.classList.add("show"));
};
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== path.js ===== */
;
const pathView = document.getElementById("path");
let course = null;
function testMode() { return store.get("testmode", false) === true; }
const MEDAL_PCT = { silver: 0.85, bronze: 0.70 };
function medalNeed(n, k) { return k === "gold" ? n : Math.ceil(n * MEDAL_PCT[k] - 1e-9); }
function levelGold(l) {
if (!l.lessons || !l.lessons.length) return false;
const gold = store.get("perfect", []);
return l.lessons.every(id => gold.includes(id)) && store.get("questGold_q-" + l.quest, false);
}
function levelDone(l) {
if (!l.lessons || !l.lessons.length) return false;
return l.lessons.every(id => store.get("done", []).includes(id)) && store.get("quest_q-" + l.quest, false);
}
function chapterMedal(ch) {
const n = ch.levels.length, g = ch.levels.filter(levelGold).length, d = ch.levels.filter(levelDone).length;
if (d < n) return null;
return g >= medalNeed(n, "gold") ? "gold" : g >= medalNeed(n, "silver") ? "silver" : g >= medalNeed(n, "bronze") ? "bronze" : null;
}
const MEDAL = { gold: ["🥇", "Золотая"], silver: ["🥈", "Серебряная"], bronze: ["🥉", "Бронзовая"] };
function updateMedals() {
if (!course) return;
const m = store.get("medals", {});
const rank = { bronze: 1, silver: 2, gold: 3 };
let won = null;
course.chapters.forEach(ch => { const md = chapterMedal(ch); if (md && (!m[ch.id] || rank[md] > rank[m[ch.id]])) { m[ch.id] = md; won = { type: md, ch: ch }; } });
store.set("medals", m);
if (won && window.HAnim) setTimeout(() => HAnim.play("medal", { type: won.type, title: (won.ch.title || "Глава") + " — пройдена!",
text: MEDAL[won.type][1] + " медаль — твоя!", onPeak: () => { if (typeof playSound === "function") playSound("finish"); } }).catch(() => {}), 500);
}
function doneLessons() { return store.get("done", []); }
function perfectLessons() { return store.get("perfect", []); }
function markPerfect(id) { const d = perfectLessons(); if (!d.includes(id)) { d.push(id); store.set("perfect", d); } }
function markDone(id) { const d = doneLessons(); if (!d.includes(id)) { d.push(id); store.set("done", d); } }
function showPath() {
stopHomeBird(); hideFeedback();
if (typeof closeStage === "function") closeStage();
document.querySelectorAll("body > section").forEach(sec => sec.hidden = sec.id !== "path");
if (tg && tg.BackButton) tg.BackButton.show();
if (course) { if (!autoIntro()) renderPath(); return; }
pathView.innerHTML = `<p class="task">Загрузка…</p>`;
fetch(`content/${COURSE_LANG}/course.json`).then(r => r.json()).then(c => { course = c; if (!autoIntro()) renderPath(); });
}
function autoIntro() {
const lvl = course.chapters[0].levels[0];
if (lvl.intro !== "taxi" || store.get("taxiSeen", false) || autoIntro.tried) return false;
autoIntro.tried = true;
const lesson1 = () => window.startLessonPart ? startLessonPart(lvl.lessons[0]) : startLesson(lvl.lessons[0]);
showTaxi(() => (window.Numbers && !Numbers.done()) ? openNumbers({ fromPath: true, next: lesson1 }) : lesson1());
return true;
}
function levelStarted(l) {
if (!l) return false;
const d = doneLessons(), parts = store.get("parts", {}) || {};
return (l.lessons || []).some(id => d.includes(id) || parts[id] > 0) || !!store.get("quest_q-" + l.quest, false);
}
function gatePassed(ch, i) {
const l = ch.levels[i];
return !l || doneLessons().includes("gate-" + l.id) || levelStarted(ch.levels[i + 1])
|| (i === ch.levels.length - 1 && doneLessons().includes("exam-" + ch.id));
}
function levelOpen(ch, i) { return testMode() || i === 0 || (levelDone(ch.levels[i - 1]) && gatePassed(ch, i - 1)); }
function currentLevelIdx(ch) {
const ready = ch.levels.map((l, i) => l.soon ? -1 : i).filter(i => i >= 0);
const picked = store.get("level_" + ch.id, null);
if (picked !== null && ready.includes(picked) && levelOpen(ch, picked)) return picked;
const open = ready.find(i => !levelDone(ch.levels[i]) || !gatePassed(ch, i));
return open !== undefined ? open : ready[ready.length - 1];
}
function questIcon(img) {
img = img || "gift-shawarma";
const svg = window.placeGift && window.placeGift(img);
return svg ? `<i class="p-quest-svg">${svg}</i>` : `<img src="assets/${img}.png" alt="">`;
}
function renderPath() {
const ch = course.chapters[0];
const lvlIdx = currentLevelIdx(ch);
const lvl = ch.levels[lvlIdx];
updateMedals();
const goldLevels = ch.levels.filter(levelGold).length;
const myMedal = store.get("medals", {})[ch.id];
const isGoldLvl = levelGold(lvl);
const done = doneLessons();
const gold = perfectLessons();
const goldCount = lvl.lessons.filter(id => gold.includes(id)).length;
const allDone = testMode() || lvl.lessons.every(id => done.includes(id));
const questDone = store.get("quest_q-" + lvl.quest, false);
const questGold = store.get("questGold_q-" + lvl.quest, false);
const isQ2 = !!(window.startQuest2 && (window.Q2_READY || []).includes(lvl.quest));
const nextIdx = lvl.lessons.findIndex(id => !done.includes(id));
const numStep = lvlIdx === 0 && !!window.Numbers;
const numDone = !numStep || Numbers.done();
const numFirst = numStep && !numDone && !done.some(id => /^a1-/.test(id));
const numHTML = numStep ? `<button class="p-num${numDone ? " done" : numFirst ? " cur" : ""}" id="p-num">
      ${numFirst ? `<div class="p-start">Старт</div>` : ""}<span class="p-num-ic">${numDone ? "✓" : "123"}</span>
      <span class="p-num-t"><b>Шаг 0 · Цифры от 0 до 10</b><small>${numDone ? "Пройдено · можно повторить" : "Научись считать — 5 минут"}</small></span></button>` : "";
const offs = [0, 60, 90, 60, 0, -60, -90];
const nodes = lvl.lessons.map((id, k) => {
const st = done.includes(id) ? (gold.includes(id) ? "done gold" : "done") : (k === nextIdx || testMode()) ? "current" : "locked";
const icon = st === "done gold" ? "★" : st === "done" ? "✓" : st === "locked" ? "🔒" : (k + 1);
return `<div class="p-node-wrap${st === "current" && k === nextIdx ? " cur" : ""}" style="transform:translateX(${offs[k % offs.length]}px)">
      ${st === "current" && k === nextIdx && !numFirst ? `<div class="p-start">Старт</div>` : ""}
      <button class="p-node ${st}" data-lesson="${id}" data-k="${k}">${icon}</button>
      <div class="p-label">Урок ${k + 1}</div>
    </div>`;
}).join("");
pathView.classList.toggle("p-fresh", !testMode() && !done.some(id => /^a1-/.test(id)));
pathView.innerHTML = `
    <div class="p-nav"><button class="hb-back" id="p-back">‹ Назад</button><button class="p-settings" id="p-settings" aria-label="Настройки">⚙️</button></div>
    ${testMode() ? `<div class="p-test">🔓 Режим тестировщика: всё открыто</div>` : ""}
    <div class="p-chapter">
      <div class="p-ch-badge">${ch.id}</div>
      <div><div class="p-ch-title">${ch.title}</div><div class="p-ch-sub">Уровень ${lvlIdx + 1} из ${ch.levels.length}</div></div>
    </div>
    <div class="p-medals">
      ${["gold", "silver", "bronze"].map(k => `<div class="p-medal ${myMedal === k ? "won" : ""}"><span>${MEDAL[k][0]}</span><small>${
k === "gold" ? `все ${ch.levels.length} уровней золотые` : `${medalNeed(ch.levels.length, k)} из ${ch.levels.length} золотые (${Math.round(MEDAL_PCT[k] * 100)}%)`}</small></div>`).join("")}
      <div class="p-medal-note">Золотых уровней: <b>${goldLevels} из ${ch.levels.length}</b></div>
    </div>
    <div id="p-cur-level">
    <div class="p-level">
      <div class="p-level-title">Уровень ${lvlIdx + 1} · ${lvl.title}${isGoldLvl ? ` <span class="p-lvl-gold">🏅 золотой</span>` : ""}</div>
      <div class="p-level-sub">${done.filter(id => lvl.lessons.includes(id)).length} из ${lvl.lessons.length} уроков${goldCount ? ` · <span class="p-gold">★ ${goldCount} золот${goldCount === 1 ? "ой" : "ых"}</span>` : ""}</div>
      ${isGoldLvl ? "" : `<div class="p-level-hint">Золотой уровень: все уроки ★ золотые + квест без ошибок</div>`}
      <div class="p-level-bar"><div style="width:${done.filter(id => lvl.lessons.includes(id)).length / lvl.lessons.length * 100}%"></div></div>
    </div>
    ${lvl.introButton ? `<button class="p-scene" id="p-taxi">${lvl.introButton}</button>` : ""}
    ${numHTML}
    <div class="p-track">${nodes}</div>
    <button class="p-quest ${allDone ? (questDone ? (questGold ? "done gold" : "done") : "open") : "locked"}" id="p-quest">
      ${questIcon(lvl.questImg)}
      <span><b>Квест: ${lvl.questTitle || lvl.title}</b><br>${allDone ? (questDone ? (questGold ? "Идеально 🏆 · можно ещё раз" : "Пройден ✓ · можно ещё раз") : "Открыт — вперёд!") : `Откроется после ${lvl.lessons.length} уроков 🔒`}</span>
    </button>
    ${testMode() && isQ2 ? `<button class="p-q2" id="p-q2" data-q="${lvl.quest}">🗂 Старый квест (видно только тестировщику)</button>` : ""}
    ${(window.reviewNeeded && (reviewNeeded(lvl.id) || reviewDoneN(lvl.id) > 0)) ? `<div class="p-review">
      <div class="p-review-h">🔁 Повторение после квеста <small>${reviewDoneN(lvl.id)} из ${reviewCount}</small></div>
      <div class="p-review-row">${reviewTitles.map((t, k) => { const id = `rev-${lvl.id}-${k + 1}`, dn = doneLessons().includes(id);
return `<button class="p-rev${dn ? " done" : ""}" data-rev="${k}"><b>${dn ? "✓" : k + 1}</b><span>${t}</span></button>`; }).join("")}</div></div>` : ""}
    ${(() => {
if (!window.startGate || !(levelDone(lvl) || testMode())) return "";
const passed = doneLessons().includes("gate-" + lvl.id), weak = window.WordMarks ? Math.min(10, WordMarks.repeatList().length) : 0;
const last = lvlIdx === ch.levels.length - 1, nextT = last ? "экзамен главы" : `уровень ${lvlIdx + 2}`;
const open = passed || gatePassed(ch, lvlIdx);
return `<button class="p-gate${open ? " done" : " cur"}" id="p-gate">${open ? "" : `<div class="p-start">Дальше</div>`}
        <span class="p-gate-ic">${passed ? "✓" : "🔁"}</span>
        <span class="p-gate-t"><b>Повторение уровня ${lvlIdx + 1}</b><small>${passed ? `Пройдено · ${nextT} открыт · можно ещё раз` : open ? "Можно повторить слова уровня"
: `${weak ? `Слова, которые ты плохо ${g("{m:запомнил}{f:запомнила}")}: ${weak}` : "Повтори слова уровня"} — потом откроется ${nextT}`}</small></span></button>`;
})()}
    ${window.WordMarks && !(window.startGate && levelDone(lvl) && !gatePassed(ch, lvlIdx)) ? WordMarks.pathHTML() : ""}
    </div>
    <div class="p-lvl-list-title">Все уровни</div>
    ${ch.levels.map((l, i) => l.soon ? `<div class="p-soon"><b>Уровень ${i + 1} · ${l.title}</b><span>скоро</span></div>`
: `<button class="p-soon p-lvl-go${i === lvlIdx ? " sel" : ""}${levelOpen(ch, i) ? "" : " locked"}" data-lvl="${i}"><b>Уровень ${i + 1} · ${l.title}</b><span>${i === lvlIdx ? "сейчас" : levelGold(l) ? "🏅" : levelDone(l) ? "✓" : levelOpen(ch, i) ? "›" : "🔒"}</span></button>`).join("")}
    ${(() => { const open = testMode() || (ch.levels.every(levelDone) && gatePassed(ch, ch.levels.length - 1)), passed = doneLessons().includes("exam-" + ch.id);
return `<button class="p-soon exam p-exam${open ? " open" : " locked"}" id="p-exam"><b>📝 ${ch.exam.title}</b><span>${passed ? "сдан ✓" : open ? "открыт — вперёд!" : `после ${ch.levels.length} уровней 🔒`}</span></button>`; })()}
    <div class="p-soon next"><b>Дальше — глава ${ch.next}</b><span>🔒</span></div>`;
if (window.HAnim && !testMode()) {
const curId = nextIdx >= 0 ? lvl.lessons[nextIdx] : null;
const curBtn = curId ? pathView.querySelector(`.p-node[data-lesson="${curId}"]`) : null;
if (curBtn) {
const was = store.get("pathCur", null);
if (was && was !== curId && done.includes(was)) setTimeout(() => { if (curBtn.isConnected) HAnim.play("unlock", { el: curBtn, lockedClass: "p-was-locked", openClass: "p-just-open",
onPeak: () => { if (typeof playSound === "function") playSound("pop"); } }); }, 450);
}
if (curId) store.set("pathCur", curId);
}
if (window.HPack && nextIdx >= 0) lvl.lessons.slice(nextIdx, nextIdx + 2).forEach(id => HPack.warmLesson(id));
pathView.querySelectorAll(".p-node").forEach(b => b.onclick = () => {
if (b.classList.contains("locked")) { showToast("Сначала пройди предыдущий урок"); vibrate("warning"); return; }
const id = b.dataset.lesson;
const go0 = (k) => window.startLessonPart ? startLessonPart(id, k) : startLesson(id);
const go = (k) => (numFirst && +b.dataset.k === 0) ? openNumbers({ fromPath: true, next: () => go0(k) }) : go0(k);
const run = (k) => { if (+b.dataset.k === 0 && lvl.intro === "taxi" && !store.get("taxiSeen", false)) showTaxi(() => go(k)); else go(k); };
if (window.partsPopover) partsPopover(b, +b.dataset.k, run); else run();
});
if (window.partsDecorate) partsDecorate(lvl, pathView);
const pn = document.getElementById("p-num");
if (pn) pn.onclick = () => openNumbers({ fromPath: true, next: numDone ? null : () => window.startLessonPart ? startLessonPart(lvl.lessons[0]) : startLesson(lvl.lessons[0]) });
document.getElementById("p-settings").onclick = openSettings;
document.getElementById("p-back").onclick = () => window.goBack ? goBack() : showHome();
pathView.querySelectorAll(".p-rev").forEach(b => b.onclick = () => startReview(lvl.id, +b.dataset.rev));
const q2 = document.getElementById("p-q2");
if (q2) q2.onclick = () => startQuest(q2.dataset.q);
const rp = document.getElementById("p-repeat");
if (rp) rp.onclick = () => WordMarks.startRepeat();
const gt = document.getElementById("p-gate");
if (gt) gt.onclick = () => startGate(lvl.id);
const tb = document.getElementById("p-taxi");
if (tb) tb.onclick = () => showTaxi(() => showPath());
pathView.querySelectorAll(".p-lvl-go").forEach(b => b.onclick = () => {
if (b.classList.contains("locked")) {
const p = +b.dataset.lvl - 1;
showToast(p >= 0 && levelDone(ch.levels[p]) ? `Сначала пройди «Повторение уровня ${p + 1}» 🔁` : "Сначала пройди предыдущий уровень — все уроки и квест");
vibrate("warning"); return;
}
store.set("level_" + ch.id, +b.dataset.lvl); renderPath();
pathView.scrollTo ? pathView.scrollTo({ top: 0, behavior: "smooth" }) : 0; window.scrollTo({ top: 0, behavior: "smooth" }); });
const ex = document.getElementById("p-exam");
if (ex) ex.onclick = () => {
if (ex.classList.contains("locked")) { showToast(ch.levels.every(levelDone) ? `Сначала пройди «Повторение уровня ${ch.levels.length}» 🔁` : `Экзамен откроется, когда пройдёшь все ${ch.levels.length} уровней`); vibrate("warning"); return; }
if (window.startExam) startExam(ch);
};
document.getElementById("p-quest").onclick = () => {
if (!allDone) { showToast(`Пройди все ${lvl.lessons.length} уроков — и квест откроется`); vibrate("warning"); return; }
if (isQ2) startQuest2(lvl.quest); else startQuest(lvl.quest);
};
const cur = pathView.querySelector(".p-node.current") || pathView.querySelector(".p-gate.cur");
if (cur) setTimeout(() => cur.scrollIntoView({ behavior: "smooth", block: "center" }), 200);
}
/* ===== sync.js ===== */
try {
(function () {
const API = "https://89-23-99-107.sslip.io/hapi";
const NOSYNC = ["testmode", "combo", "nolisten_until", "nospeak_until", "sync_ver", "sync_hash", "sync_ok", "sync_me", "sync_want", "adminmode", "allru", "autoplay", "plus", "eco", "eco_mock", "rig_on", "rig2", "lessonSave", "adm_list", "hk_test"];
const P = "hirbis_";
const tgApp = window.Telegram && window.Telegram.WebApp;
const initData = tgApp && tgApp.initData;
let me = lsGet("sync_me", null);
let busy = false, again = false, timer = null, online = null, ecoT = null;
function lsGet(k, d) { try { const v = localStorage.getItem(P + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
function lsSet(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch (e) {} }
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
function syncKeys() {
try { return Object.keys(localStorage).filter(k => k.startsWith(P) && !NOSYNC.includes(k.slice(P.length))); } catch (e) { return []; }
}
function snapshot() { const o = {}; syncKeys().sort().forEach(k => { o[k.slice(P.length)] = localStorage.getItem(k); }); return o; }
function hash(o) { const s = JSON.stringify(o); let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h + ":" + s.length; }
function applyState(state, ver) {
syncKeys().forEach(k => localStorage.removeItem(k));
localStorage.removeItem(P + "lessonSave");
Object.entries(state || {}).forEach(([k, v]) => { if (!NOSYNC.includes(k)) localStorage.setItem(P + k, v); });
lsSet("sync_ver", ver); lsSet("sync_hash", hash(snapshot()));
}
const admSess = () => { const a = lsGet("adminmode", null); return a && a.t && a.until * 1000 > Date.now() ? a.t : null; };
async function api(path, body, keepalive) {
const extra = path.startsWith("/admin/") ? { session: admSess() } : {};
const ctl = typeof AbortController === "function" && !keepalive ? new AbortController() : null;
const tm = ctl ? setTimeout(() => ctl.abort(), 15000) : 0;
let r;
try {
r = await fetch(API + path, { method: "POST", headers: { "Content-Type": "text/plain" }, keepalive: !!keepalive,
body: JSON.stringify(Object.assign({ initData }, extra, body)), signal: ctl ? ctl.signal : undefined });
} finally { clearTimeout(tm); }
if (!r.ok) {
let msg = "http " + r.status; try { const j = await r.json(); if (j && j.error) msg = j.error; } catch (e) {}
const er = new Error(msg); er.server = true; throw er;
}
const res = await r.json();
if (res && res.error === "need_pin") {
lsSet("adminmode", null); lsSet("adm_list", null);
const sh = document.getElementById("syAdminSheet"); if (sh) sh.classList.remove("show");
if (typeof showToast === "function") showToast("🔒 Введи пароль админа заново (⚙️)");
throw new Error("need_pin");
}
return res;
}
function gotMe(res) {
if (res.handle) { me = { handle: res.handle, nicks: res.nicks || [res.handle], nick_limit: res.nick_limit == null ? 3 : res.nick_limit, admin: !!res.admin, pin_set: !!res.pin_set, tg_id: res.tg_id }; lsSet("sync_me", me); }
if (res.banned) showBan(res.banned);
if (typeof res.plus_until === "number" && window.Plus) Plus.setUntil(res.plus_until);
if (res.notices && res.notices.length) showNotices(res.notices);
}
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
const want = lsGet("sync_want", null);
if (want) {
try { const r2 = await api("/handle", { handle: want }); if (!r2.error) gotMe(r2); else if (typeof showToast === "function") showToast(r2.error + " — ник: @" + me.handle); } catch (e) {}
try { localStorage.removeItem(P + "sync_want"); } catch (e) {}
}
if (res.state) {
const same = hash(res.state) === h;
applyState(res.state, res.ver);
if (!same) { location.reload(); return; }
} else if (res.ver) { lsSet("sync_ver", res.ver); if (changed) lsSet("sync_hash", h); }
if (changed && window.Eco && Eco.refresh) { clearTimeout(ecoT); ecoT = setTimeout(() => { try { Eco.refresh(); } catch (e) {} }, 300); }
} catch (e) { online = false; }
finally { busy = false; if (again) { again = false; schedule(); } }
}
function schedule() { clearTimeout(timer); timer = setTimeout(() => sync(), 2500); }
if (typeof store !== "undefined") {
const orig = store.set.bind(store);
store.set = (k, v) => { orig(k, v); if (!NOSYNC.includes(k)) schedule(); };
}
document.addEventListener("visibilitychange", () => {
if (document.visibilityState === "hidden") { clearTimeout(timer); sync(true); }
else sync();
});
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
if (admSess() && !(admPrefetch && Date.now() - admPrefetch.t < 30000)) {
const p = api("/admin/list", { q: "" });
p.catch(e => { if (e && e.message === "need_pin") { admPrefetch = null; if (typeof openSettings === "function") openSettings(); } });
admPrefetch = { t: Date.now(), p };
}
}
}
let admPrefetch = null;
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
const cached = !q && lsGet("adm_list", null);
if (cached && cached.players) draw(cached, "", true); else card.innerHTML = `<p class="sy-p">Ищу…</p>`;
try {
const pre = !q && admPrefetch && Date.now() - admPrefetch.t < 30000 ? admPrefetch.p : null;
admPrefetch = null;
const res = await (pre || api("/admin/list", { q }));
if (my !== listSeq) return;
if (res.error) { card.innerHTML = `<p class="sy-p">${esc(res.error)}</p>`; return; }
if (!q) lsSet("adm_list", { total: res.total, players: res.players.slice(0, 200) });
draw(res, q, false);
} catch (e) {
if (my !== listSeq) return;
if (e && e.message === "need_pin") { box.classList.remove("show"); return; }
if (cached && cached.players) { draw(cached, "", false); card.querySelector(".set-note").insertAdjacentHTML("beforeend", " · <i>нет связи — список с прошлого раза</i>"); }
else card.innerHTML = `<p class="sy-p">Нет связи с сервером</p>`;
}
};
const openPlayer = async (h) => {
listSeq++;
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
listSeq++;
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
const pl = card.querySelector("#syPlus");
pl.onclick = (e) => {
const b = e.target.closest("button"); if (!b) return;
pl.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
pend.plusDays = +b.dataset.d; labels.plus = +b.dataset.d ? "Plus +" + b.dataset.d + " дн." : "снять Plus"; refresh();
};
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
const note = card.querySelector("#syNote").value.trim();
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
async function reset() {
if (!initData || !lsGet("sync_ok", false)) return;
try { const r = await api("/reset", {}); return r.ver; } catch (e) { return null; }
}
async function checkHandle(h) {
try { return await api("/check", { handle: h }); } catch (e) { return { ok: true, offline: true }; }
}
function chooseHandle(h) { if (h) lsSet("sync_want", String(h).replace(/^@/, "").toLowerCase()); lsSet("sync_ok", true); sync(); }
window.hirbisSync = { sync, reset, settingsHTML, settingsBind, openAdmin, checkHandle, chooseHandle, active: !!initData, me: () => me,
api, gotMe };
if (initData) {
if (lsGet("sync_ok", false)) sync();
else setTimeout(() => { if (typeof profile !== "undefined" && profile && !lsGet("sync_ok", false)) askConsent(); }, 800);
}
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== friends.js ===== */
try {
(function () {
const API = "https://89-23-99-107.sslip.io/hapi";
const tgApp = window.Telegram && window.Telegram.WebApp;
const initData = tgApp && tgApp.initData;
const sec = document.getElementById("friends");
const bar = document.getElementById("tabbar");
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
let incomingCount = 0;
async function api(path, body) {
const r = await fetch(API + path, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(Object.assign({ initData }, body || {})) });
if (!r.ok) throw new Error("http " + r.status);
return r.json();
}
function head(cfg, gender, size, sk) {
const g = gender === "f" ? "f" : "m";
const clean = HirbisAvatar.defaults(g);
if (cfg && typeof cfg === "object") Object.entries(cfg).forEach(([k, v]) => {
if (k in clean && (typeof v === "number" || (typeof v === "string" && /^[#\w-]{1,24}$/.test(v)))) clean[k] = v;
});
clean.gender = g;
return `<span class="fr-ava${sk ? sk.frame : ""}" style="width:${size}px;height:${size}px">${HirbisAvatar.svg(HirbisAvatar.sanitize(clean), { view: "head" })}</span>`;
}
function skinOf(x) {
const s = (x && typeof x.skin === "object" && x.skin) || (x && typeof x.equip === "object" && x.equip) || {};
const pick = (k) => { const v = x && x[k] != null ? x[k] : s[k]; return typeof v === "string" && /^[a-z0-9_]{1,32}$/.test(v) ? v : null; };
return window.Eco ? Eco.skin({ frame: pick("frame"), color: pick("color"), badge: pick("badge") }) : { frame: "", color: "", badge: "" };
}
function updateBar() {
const home = document.getElementById("home");
const show = (home && !home.hidden) || !sec.hidden;
if (bar.hidden !== !show) bar.hidden = !show;
document.body.classList.toggle("has-tabbar", show);
bar.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.tab === (sec.hidden ? "learn" : "friends")));
const badge = bar.querySelector(".tb-badge");
const n = incomingCount + (window.chatUnread ? window.chatUnread.total || 0 : 0);
if (badge.textContent !== String(n)) badge.textContent = n;
if (badge.hidden !== !n) badge.hidden = !n;
}
const mo = new MutationObserver(updateBar);
document.querySelectorAll("body > section").forEach(s => mo.observe(s, { attributes: true, attributeFilter: ["hidden"] }));
bar.onclick = (e) => {
const b = e.target.closest("button"); if (!b) return;
if (b.dataset.tab === "learn") showHome(); else showFriends();
try { if (typeof vibrate === "function") vibrate("light"); } catch (er) {}
};
async function showFriends() {
document.querySelectorAll("body > section").forEach(s => s.hidden = s.id !== "friends");
if (typeof stopHomeBird === "function") stopHomeBird();
window.scrollTo(0, 0);
sec.innerHTML = `<h1 class="fr-title">Друзья</h1><div id="frBody"><p class="fr-note">Загружаю…</p></div>`;
const body = sec.querySelector("#frBody");
if (!initData) { body.innerHTML = `<p class="fr-note">Друзья работают внутри Telegram — открой Hirbis в боте.</p>`; return; }
if (!agreed()) { body.innerHTML = `<p class="fr-note">Чтобы добавлять друзей, разреши сохранять прогресс на сервере: ⚙️ → «Аккаунт» → «включить».</p>`; return; }
let d;
try { d = await api("/friends/list"); }
catch (e) { body.innerHTML = `<p class="fr-note">Нет связи с сервером. Попробуй чуть позже.</p>`; return; }
if (d.banned || d.error) { body.innerHTML = `<p class="fr-note">${esc(d.error || "Аккаунт заблокирован")}</p>`; return; }
incomingCount = d.incoming.length; updateBar();
const row = (x, right) => { const sk = skinOf(x); return `<div class="fr-row" data-h="${esc(x.handle)}">${head(x.avatar, x.gender, 46, sk)}
      <div class="fr-who"><b class="${sk.color.trim()}">${esc(x.name || "@" + x.handle)}${sk.badge}</b><span>@${esc(x.handle)}</span></div>${right || ""}</div>`; };
const un = (h) => (window.chatUnread && window.chatUnread.by && window.chatUnread.by[h]) || 0;
const stat = x => `<div class="fr-stat">🔥 ${+x.streak || 0}<small>⭐ ${+x.points || 0}</small></div>
      <button class="fr-chat" data-chat="${esc(x.handle)}" aria-label="Написать">💬${un(x.handle) ? `<i>${un(x.handle)}</i>` : ""}</button>`;
body.innerHTML = `
      ${row(d.me, `<div class="fr-stat">Мой профиль ›</div>`).replace('class="fr-row"', 'class="fr-row fr-me"')}

      <div class="fr-find"><span>@</span><input id="frFind" placeholder="ник друга" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn blue" id="frGo">Найти</button></div>
      <div id="frFound"></div>

      ${d.incoming.length ? `<div class="fr-h">Заявки в друзья · ${d.incoming.length}</div>
        ${d.incoming.map(x => row(x, `<button class="btn blue fr-mini" data-acc="${esc(x.handle)}">Принять</button><button class="fr-x" data-rm="${esc(x.handle)}">✕</button>`)).join("")}` : ""}

      <div class="fr-h">Мои друзья · ${d.friends.length}</div>
      ${d.friends.length ? d.friends.map((x, i) => row(x, stat(x)).replace('<div class="fr-who">', `<div class="fr-place">${i + 1}</div><div class="fr-who">`)).join("")
: `<p class="fr-note">Пока никого. Найди друга по нику — подойдёт любой из его ников.</p>`}

      ${d.outgoing.length ? `<div class="fr-h">Ждут ответа</div>
        ${d.outgoing.map(x => row(x, `<button class="fr-x" data-rm="${esc(x.handle)}" title="Отменить">✕</button>`)).join("")}` : ""}

      <div class="fr-h">Команда</div>
      <div id="frTeam"><p class="fr-note">Загружаю…</p></div>`;
body.querySelectorAll(".fr-row").forEach(r => r.onclick = (e) => { if (!e.target.closest("button")) openProfile(r.dataset.h); });
body.querySelectorAll("[data-chat]").forEach(b => b.onclick = () => {
const x = d.friends.find(f => f.handle === b.dataset.chat);
if (window.openChat) openChat({ with: b.dataset.chat, title: (x && x.name) || "@" + b.dataset.chat, sub: "@" + b.dataset.chat, ava: x ? head(x.avatar, x.gender, 40) : "" });
});
if (window.loadTeam) loadTeam(body.querySelector("#frTeam"), d);
body.querySelectorAll("[data-acc]").forEach(b => b.onclick = () => act("/friends/accept", b.dataset.acc, "Теперь вы друзья 🎉"));
body.querySelectorAll("[data-rm]").forEach(b => b.onclick = () => act("/friends/remove", b.dataset.rm, "Готово"));
const find = async () => {
const h = sec.querySelector("#frFind").value.trim().replace(/^@/, ""); if (!h) return;
const box = sec.querySelector("#frFound"); box.innerHTML = `<p class="fr-note">Ищу…</p>`;
try {
const r = await api("/profile", { handle: h });
if (r.error) { box.innerHTML = `<p class="fr-note">${esc(r.error)}</p>`; return; }
box.innerHTML = `<div class="fr-card">${row(r.profile, relBtn(r.relation, r.profile.handle))}</div>`;
box.querySelector(".fr-row").onclick = (e) => { if (!e.target.closest("button")) openProfile(r.profile.handle); };
bindRel(box, null);
} catch (e) { box.innerHTML = `<p class="fr-note">Нет связи с сервером</p>`; }
};
sec.querySelector("#frGo").onclick = find;
sec.querySelector("#frFind").onkeydown = (e) => { if (e.key === "Enter") find(); };
}
async function act(path, h, ok) {
try {
const r = await api(path, { handle: h });
if (r.error) { showToast(r.error); return r; }
if (ok) showToast(ok);
if (typeof vibrate === "function") vibrate("success");
if (!sec.hidden) showFriends();
return r;
} catch (e) { showToast("Нет связи с сервером"); }
}
function relBtn(rel, h) {
if (rel === "me") return "";
if (rel === "friend") return `<button class="btn ghost fr-mini" data-rel="remove" data-h="${esc(h)}">✓ В друзьях</button>`;
if (rel === "out") return `<button class="btn ghost fr-mini" data-rel="remove" data-h="${esc(h)}">Заявка отправлена</button>`;
if (rel === "in") return `<button class="btn blue fr-mini" data-rel="accept" data-h="${esc(h)}">Принять заявку</button>`;
return `<button class="btn blue fr-mini" data-rel="add" data-h="${esc(h)}">➕ Добавить</button>`;
}
function bindRel(box, after) {
box.querySelectorAll("[data-rel]").forEach(b => b.onclick = async () => {
const k = b.dataset.rel;
if (k === "remove" && !b.classList.contains("confirm")) { b.classList.add("confirm"); b.textContent = b.textContent.includes("друзьях") ? "Удалить из друзей?" : "Отменить заявку?"; return; }
const r = await act("/friends/" + k, b.dataset.h, k === "add" ? "Заявка отправлена ✉️" : k === "accept" ? "Теперь вы друзья 🎉" : "Готово");
if (r && after) after();
});
}
async function openProfile(h) {
let box = document.getElementById("frProfile");
if (!box) { box = document.createElement("div"); box.id = "frProfile"; document.body.appendChild(box); }
box.innerHTML = `<div class="fr-page"><button class="fr-back" id="frBack">‹ Назад</button><p class="fr-note">Загружаю…</p></div>`;
box.className = "show";
box.querySelector("#frBack").onclick = () => { box.className = ""; };
let r;
try { r = await api("/profile", h ? { handle: h } : {}); } catch (e) { box.querySelector(".fr-note").textContent = "Нет связи с сервером"; return; }
if (r.error) { box.querySelector(".fr-note").textContent = r.error; return; }
const p = r.profile, others = (p.nicks || []).filter(n => n !== p.handle);
const MG = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
const cd = p.created ? new Date(p.created * 1000) : null, since = cd ? MG[cd.getMonth()] + " " + cd.getFullYear() : "";
const medals = Object.values(p.medals || {});
const sk = skinOf(p);
box.innerHTML = `<div class="fr-page">
      <button class="fr-back" id="frBack">‹ Назад</button>
      <div class="fr-top">${head(p.avatar, p.gender, 120, sk)}
        <div class="fr-name"><span class="${sk.color.trim()}">${esc(p.name || "@" + p.handle)}</span>${sk.badge}${p.admin ? " 👑" : ""}</div>
        <div class="fr-since">${since ? "В Hirbis с " + esc(since) : ""}</div>
        <div class="fr-relbox">${relBtn(r.relation, p.handle)}</div>
      </div>

      <div class="fr-block">
        <div class="fr-line"><b>@${esc(p.handle)}</b><span>Имя пользователя</span></div>
        ${others.length ? `<div class="fr-line"><b>${others.map(n => "@" + esc(n)).join(", ")}</b><span>Также</span></div>` : ""}
      </div>

      <div class="fr-h">Статистика</div>
      <div class="fr-grid">
        <div><b>🔥 ${+p.streak || 0}</b><span>серия дней</span></div>
        <div><b>🏆 ${p.best || 0}</b><span>лучшая серия</span></div>
        <div><b>⭐ ${p.points}</b><span>очков</span></div>
        <div><b>📚 ${p.done || 0}</b><span>уроков${p.perfect ? ` · ★ ${p.perfect}` : ""}</span></div>
      </div>
      ${medals.length ? `<div class="fr-h">Медали</div><div class="fr-medals">${medals.map(m => `<span>${esc(m)}</span>`).join("")}</div>` : ""}

      <div class="fr-h">Курсы</div>
      <div class="fr-block"><div class="fr-line"><b>🇮🇱 ${esc(p.course.title)}</b><span>Глава ${esc(p.course.level)}</span></div></div>
    </div>`;
box.querySelector("#frBack").onclick = () => { box.className = ""; };
bindRel(box, () => openProfile(p.handle));
}
const agreed = () => { try { return JSON.parse(localStorage.getItem("hirbis_sync_ok") || "false"); } catch (e) { return false; } };
if (initData) setTimeout(async () => { if (!agreed()) return; try { const d = await api("/friends/list"); incomingCount = (d.incoming || []).length; updateBar(); } catch (e) {} }, 2500);
updateBar();
const OVL = "#settings, #streakSheet, .sy-wrap, #frProfile, #frChat";
let locked = false, savedY = 0;
function lockScroll() {
const open = [...document.querySelectorAll(OVL)].some(e => e.classList.contains("show"));
if (open && !locked) {
savedY = window.scrollY; locked = true;
document.body.style.top = -savedY + "px";
document.documentElement.classList.add("no-scroll"); document.body.classList.add("no-scroll");
} else if (!open && locked) {
locked = false;
document.documentElement.classList.remove("no-scroll"); document.body.classList.remove("no-scroll");
document.body.style.top = ""; window.scrollTo(0, savedY);
}
}
new MutationObserver(lockScroll).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
window.showFriends = showFriends;
window.openProfile = openProfile;
window.hirbisApi = api;
window.hirbisHead = head;
window.hirbisAgreed = () => !!initData && agreed();
window.updateTabBar = updateBar;
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== social.js ===== */
try {
(function () {
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const api = (p, b) => window.hirbisApi(p, b);
const BOT = "https://t.me/HIRBIS_APP_Bot";
window.chatUnread = { by: {}, team: 0, total: 0 };
async function refreshUnread() {
if (!window.hirbisAgreed || !hirbisAgreed() || document.hidden) return;
try {
const u = await api("/chat/unread");
if (u && !u.error && typeof u.total === "number") {
const grew = u.total > (window.chatUnread.total || 0);
window.chatUnread = u;
if (window.updateTabBar) updateTabBar();
if (grew && !document.getElementById("friends").hidden) markRows();
}
} catch (e) {  }
}
function markRows() {
document.querySelectorAll("[data-chat]").forEach(b => {
const n = window.chatUnread.by[b.dataset.chat] || 0;
b.innerHTML = "💬" + (n ? `<i>${n}</i>` : "");
});
const tb = document.getElementById("tmChatN");
if (tb) { tb.textContent = window.chatUnread.team || ""; tb.hidden = !window.chatUnread.team; }
}
setTimeout(refreshUnread, 3500);
setInterval(refreshUnread, 30000);
let C = null;
function hhmm(t) { const d = new Date(t * 1000); return d.getHours() + ":" + String(d.getMinutes()).padStart(2, "0"); }
window.openChat = function (o) {
let box = document.getElementById("frChat");
if (!box) { box = document.createElement("div"); box.id = "frChat"; document.body.appendChild(box); }
const key = o.team ? { team: true } : { with: o.with };
box.innerHTML = `
      <div class="ch-top"><button class="fr-back" id="chBack">‹</button>
        <div class="ch-ava">${o.ava || ""}</div>
        <div class="ch-who"><b>${esc(o.title)}</b><span>${esc(o.sub || "")}</span></div></div>
      <div class="ch-list" id="chList"><p class="fr-note">Загружаю…</p></div>
      <form class="ch-bar" id="chForm"><input id="chIn" maxlength="500" placeholder="${o.team ? "Написать команде…" : "Сообщение…"}" autocomplete="off">
        <button class="ch-send" id="chSend" aria-label="Отправить">➤</button></form>`;
requestAnimationFrame(() => box.className = "show");
if (C) clearInterval(C.timer);
C = { key, lastId: 0, team: !!o.team, timer: null, busy: false };
const close = () => { box.className = ""; if (C) clearInterval(C.timer); C = null; refreshUnread(); if (!document.getElementById("friends").hidden) markRows(); };
box.querySelector("#chBack").onclick = close;
box.querySelector("#chForm").onsubmit = (e) => { e.preventDefault(); send(); };
load(true);
C.timer = setInterval(() => load(false), 4000);
};
async function load(first) {
if (!C || C.busy) return;
const my = C;
try {
const r = await api("/chat/list", Object.assign({ since: my.lastId }, my.key));
if (my !== C) return;
if (r.error) { document.getElementById("chList").innerHTML = `<p class="fr-note">${esc(r.error)}</p>`; return; }
add(r.messages, first);
} catch (e) { if (first) document.getElementById("chList").innerHTML = `<p class="fr-note">Нет связи с сервером</p>`; }
}
function add(msgs, first) {
const list = document.getElementById("chList");
if (!list) return;
if (first) list.innerHTML = msgs.length ? "" : `<p class="fr-note ch-empty">${C.team ? "Здесь пока тихо. Поздоровайся с командой 👋" : "Напиши первым — например «שָׁלוֹם!» 👋"}</p>`;
if (!msgs.length) return;
const empty = list.querySelector(".ch-empty"); if (empty) empty.remove();
const nearBottom = list.scrollHeight - list.scrollTop - list.clientHeight < 80;
msgs.forEach(m => {
if (m.id <= C.lastId) return;
C.lastId = m.id;
const el = document.createElement("div");
el.className = "ch-msg" + (m.me ? " me" : "") + (first ? "" : " new");
el.dataset.id = m.id;
el.innerHTML = `${C.team && !m.me ? `<div class="ch-from">${esc(m.from.name || "@" + m.from.handle)}</div>` : ""}<div class="ch-text"></div><div class="ch-time">${hhmm(m.at)}</div>`;
el.querySelector(".ch-text").textContent = m.text;
if (!m.me) el.onclick = () => report(el, m.id);
list.appendChild(el);
});
if (first || nearBottom || msgs.some(m => m.me)) list.scrollTop = list.scrollHeight;
}
async function send() {
const inp = document.getElementById("chIn");
const text = inp.value.trim();
if (!text || !C || C.busy) return;
C.busy = true; inp.value = "";
try {
const r = await api("/chat/send", Object.assign({ text, since: C.lastId }, C.key));
if (r.error) { showToast(r.error); inp.value = text; }
else { add(r.messages, false); if (typeof vibrate === "function") vibrate("light"); if (typeof playSound === "function") playSound("pop"); }
} catch (e) { showToast("Не отправилось — нет связи"); inp.value = text; }
if (C) C.busy = false;
inp.focus();
}
function report(el, id) {
const b = el.querySelector(".ch-rep");
if (!b) {
document.querySelectorAll(".ch-rep").forEach(x => x.remove());
const btn = document.createElement("button"); btn.className = "ch-rep"; btn.textContent = "🚩 Пожаловаться";
btn.onclick = async (e) => {
e.stopPropagation();
try { const r = await api("/chat/report", { id }); showToast(r.error || "Спасибо, админ посмотрит 🚩"); } catch (er) { showToast("Нет связи"); }
btn.remove();
};
el.appendChild(btn);
}
}
let emojis = ["🦁", "🐪", "🦊", "🐬", "🦉", "🐝", "🌵", "🍉", "🔥", "⭐", "🚀", "🕍"];
window.loadTeam = async function (el) {
if (!el) return;
let r;
try { r = await api("/team/me"); } catch (e) { r = null; }
if (!el.isConnected) return;
if (!r || r.error === "not found" || (!("team" in r) && !r.error)) { el.innerHTML = soon(); return; }
if (r.error) { el.innerHTML = `<p class="fr-note">${esc(r.error)}</p>`; return; }
if (r.emoji) emojis = r.emoji;
r.team ? teamCard(el, r.team) : noTeam(el);
markRows();
};
const soon = () => `<div class="fr-soon"><b>🏆 Команды и чат — уже почти</b><span>Обновление сервера ещё не установлено. Скоро здесь можно будет собрать команду и переписываться с друзьями.</span></div>`;
function noTeam(el) {
el.innerHTML = `<div class="tm-empty">
        <div class="tm-hero">🏆</div>
        <b>Соревнуйся вместе с друзьями</b>
        <span>Команда — до 20 человек. Очки всех за неделю складываются, а команды соревнуются в общем рейтинге. Есть командный чат.</span>
        <div class="tm-btns"><button class="btn blue" id="tmNew">＋ Создать команду</button><button class="btn ghost tm-join-b" id="tmJoin">Вступить по коду</button></div>
        <div id="tmForm"></div>
        <button class="link-btn" id="tmTop">Рейтинг команд</button>
      </div>`;
el.querySelector("#tmNew").onclick = () => createForm(el);
el.querySelector("#tmJoin").onclick = () => joinForm(el);
el.querySelector("#tmTop").onclick = () => topSheet();
}
function createForm(el) {
let pick = emojis[0];
const f = el.querySelector("#tmForm");
f.innerHTML = `<div class="tm-form"><div class="tm-emo">${emojis.map((e, i) => `<button class="${i ? "" : "on"}" data-e="${e}">${e}</button>`).join("")}</div>
      <input id="tmName" maxlength="30" placeholder="Название команды" autocomplete="off"><button class="btn blue" id="tmCreate">Создать</button></div>`;
f.querySelectorAll("[data-e]").forEach(b => b.onclick = () => { pick = b.dataset.e; f.querySelectorAll("[data-e]").forEach(x => x.classList.toggle("on", x === b)); });
f.querySelector("#tmName").focus();
f.querySelector("#tmCreate").onclick = async () => {
const name = f.querySelector("#tmName").value.trim();
if (name.length < 2) { showToast("Название — хотя бы 2 буквы"); return; }
try {
const r = await api("/team/create", { name, emoji: pick });
if (r.error) { showToast(r.error); return; }
if (window.HAnim) HAnim.confetti({ size: "small" });
if (typeof vibrate === "function") vibrate("success");
teamCard(el, r.team, true);
} catch (e) { showToast("Нет связи с сервером"); }
};
}
function joinForm(el) {
const f = el.querySelector("#tmForm");
f.innerHTML = `<div class="tm-form"><input id="tmCode" maxlength="6" placeholder="Код из 6 знаков" autocomplete="off" autocapitalize="characters" class="tm-code-in">
      <button class="btn blue" id="tmGo">Вступить</button></div>`;
f.querySelector("#tmCode").focus();
f.querySelector("#tmGo").onclick = async () => {
const code = f.querySelector("#tmCode").value.trim();
if (code.length < 6) { showToast("В коде 6 знаков"); return; }
try {
const r = await api("/team/join", { code });
if (r.error) { showToast(r.error); return; }
if (window.HAnim) HAnim.confetti({ size: "small" });
if (typeof vibrate === "function") vibrate("success");
teamCard(el, r.team, true);
} catch (e) { showToast("Нет связи с сервером"); }
};
}
function teamCard(el, t, fresh) {
const H = window.hirbisHead;
const n = window.chatUnread.team || 0;
el.innerHTML = `<div class="tm-card${fresh ? " fresh" : ""}">
        <div class="tm-head"><div class="tm-badge">${esc(t.emoji)}</div>
          <div class="tm-title"><b>${esc(t.name)}</b><span>${t.members.length} из ${t.max} · ${t.i_own ? "ты капитан 👑" : "в команде"}</span></div></div>
        <div class="tm-week"><div><b id="tmWeek">${t.week}</b><span>очков команды за неделю</span></div><div id="tmPlace"></div></div>
        <div class="tm-actions">
          <button class="btn blue" id="tmChat">💬 Чат команды <i id="tmChatN" class="tm-n"${n ? "" : " hidden"}>${n || ""}</i></button>
          <button class="btn ghost" id="tmInvite">📨 Пригласить · код <b>${esc(t.code)}</b></button>
        </div>
        <div class="tm-list">${t.members.map((m, i) => `<div class="tm-row${m.me ? " me" : ""}" style="--i:${i}">
            <span class="tm-place">${i + 1}</span>${H ? H(m.avatar, m.gender, 36) : ""}
            <div class="tm-who"><b>${esc(m.name || "@" + m.handle)}${m.owner ? " 👑" : ""}</b><span>@${esc(m.handle)} · 🔥 ${+m.streak || 0}</span></div>
            <div class="tm-pts">⭐ ${m.week}</div>
            ${t.i_own && !m.me ? `<button class="fr-x" data-kick="${esc(m.handle)}" title="Убрать из команды">✕</button>` : ""}
          </div>`).join("")}</div>
        <div class="tm-foot"><button class="link-btn" id="tmTop">🏆 Рейтинг команд</button><button class="link-btn danger" id="tmLeave">Выйти из команды</button></div>
      </div>`;
if (window.HAnim && fresh) HAnim.countUp(el.querySelector("#tmWeek"), 0, t.week, 800);
el.querySelector("#tmChat").onclick = () => openChat({ team: true, title: t.name, sub: `${t.members.length} участник${t.members.length === 1 ? "" : t.members.length < 5 ? "а" : "ов"}`,
ava: `<span class="tm-badge sm">${esc(t.emoji)}</span>` });
el.querySelector("#tmInvite").onclick = () => invite(t);
el.querySelector("#tmTop").onclick = () => topSheet();
const lv = el.querySelector("#tmLeave");
lv.onclick = async () => {
if (!lv.classList.contains("confirm")) { lv.classList.add("confirm"); lv.textContent = "Точно выйти? Нажми ещё раз"; return; }
try { const r = await api("/team/leave"); r.team ? teamCard(el, r.team) : noTeam(el); showToast(g("Ты вышел{m:}{f:а} из команды")); } catch (e) { showToast("Нет связи с сервером"); }
};
el.querySelectorAll("[data-kick]").forEach(b => b.onclick = async () => {
if (!b.classList.contains("confirm")) { b.classList.add("confirm"); b.textContent = "Убрать?"; return; }
try { const r = await api("/team/kick", { handle: b.dataset.kick }); if (r.error) showToast(r.error); else teamCard(el, r.team); } catch (e) { showToast("Нет связи с сервером"); }
});
api("/team/top").then(r => {
const p = el.querySelector("#tmPlace");
if (p && r && r.place) p.innerHTML = `<b>#${r.place}</b><span>из ${r.total} команд</span>`;
}).catch(() => {});
}
function invite(t) {
const text = `Вступай в мою команду «${t.name}» ${t.emoji} в Hirbis — учим иврит вместе! Открой бота → «Друзья» → «Вступить по коду»: ${t.code}`;
const tgApp = window.Telegram && window.Telegram.WebApp;
if (tgApp && tgApp.openTelegramLink) { tgApp.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(BOT)}&text=${encodeURIComponent(text)}`); return; }
if (navigator.clipboard) navigator.clipboard.writeText(text + " " + BOT).then(() => showToast("Приглашение скопировано 📋")).catch(() => showToast("Код: " + t.code));
else showToast("Код: " + t.code);
}
async function topSheet() {
const old = document.getElementById("tmTopSheet"); if (old) old.remove();
const s = document.createElement("div");
s.id = "tmTopSheet";
s.innerHTML = `<div class="pt-card"><div class="pt-h">🏆 Рейтинг команд</div><div class="pt-sub">Очки за эту неделю · обнуляется в понедельник</div>
      <div class="tm-top" id="tmTopList"><p class="fr-note">Загружаю…</p></div><button class="btn ghost" id="tmTopClose">Закрыть</button></div>`;
document.body.appendChild(s);
requestAnimationFrame(() => s.classList.add("show"));
const close = () => { s.classList.remove("show"); setTimeout(() => s.remove(), 250); };
s.onclick = (e) => { if (e.target === s) close(); };
s.querySelector("#tmTopClose").onclick = close;
try {
const r = await api("/team/top");
const list = s.querySelector("#tmTopList");
list.innerHTML = r.top && r.top.length ? r.top.map((x, i) => `<div class="tm-trow${x.id === r.my_id ? " me" : ""}" style="--i:${i}">
          <span class="tm-place">${i < 3 ? ["🥇", "🥈", "🥉"][i] : i + 1}</span><span class="tm-badge sm">${esc(x.emoji)}</span>
          <div class="tm-who"><b>${esc(x.name)}</b><span>${x.size} чел.</span></div><div class="tm-pts">⭐ ${x.week}</div></div>`).join("")
: `<p class="fr-note">Пока ни одной команды — создай первую!</p>`;
} catch (e) { s.querySelector("#tmTopList").innerHTML = `<p class="fr-note">Нет связи с сервером</p>`; }
}
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== alphabet.js ===== */
try {
(function () {
let root = null;
let data = null;
let current = -1;
const MARKS = /[\u0591-\u05C7]/g;
const nk = he => `<span class="ab-nk"><span class="ab-nk-m">${he}</span><span class="ab-nk-c" aria-hidden="true">${String(he).replace(MARKS, "")}</span></span>`;
const pic = (w, size) => (typeof wordIcon === "function" ? wordIcon({ ru: w.ru, img: w.img }, size) : "");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const say = (text, audio) => { if (typeof speak === "function") speak(text, audio ? { audio } : undefined); };
const pop = () => { if (typeof playSound === "function") playSound("pop"); };
const seen = () => (typeof store !== "undefined" ? store.get("ab_seen", []) : []);
function markSeen(id) {
if (typeof store === "undefined") return;
const s = seen();
if (!s.includes(id)) { s.push(id); store.set("ab_seen", s); }
}
async function load() {
if (data) return data;
const r = await fetch("content/he/alphabet/letters.json");
data = await r.json();
return data;
}
window.openAlphabet = async function (el) {
root = el;
root.innerHTML = `<div class="ab-loading">Загрузка…</div>`;
try { await load(); } catch (e) {
root.innerHTML = `<div class="ab-loading">Не получилось загрузить буквы 😕<br><button class="btn blue" onclick="showHome()">На главный</button></div>`;
return;
}
showGrid();
};
window.alphabetBack = function () {
if (current >= 0) { showGrid(); return true; }
return false;
};
function isDark() {
const b = document.body;
if (b.classList.contains("theme-dark")) return true;
if (b.classList.contains("theme-light")) return false;
try { const m = getComputedStyle(b).backgroundColor.match(/\d+(\.\d+)?/g); if (m && m.length >= 3) return (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) < 128; } catch (e) {}
return !!(window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
}
const PAL = 8;
const col = (i) => ` ab-c${i % PAL}`;
const gear = `<button class="ab-gear" id="abGear" aria-label="Настройки">⚙️</button>`;
function showGrid() {
current = -1;
root.classList.toggle("ab-dark", isDark());
const s = seen();
const tiles = data.letters.map((L, i) => `
      <button class="ab-tile${col(i)}${s.includes(L.id) ? " ab-seen" : ""}" data-i="${i}">
        <span class="ab-tile-he" dir="rtl">${L.ch}</span>
        <span class="ab-tile-name">${esc(L.name)}</span>
      </button>`).join("");
root.innerHTML = `
      <div class="ab-wrap ab-in">
        <div class="ab-hero">${gear}<button class="hb-back ab-homeback" id="abBackHome">‹ Назад</button>
          <div class="ab-hero-letters" dir="rtl"><span>א</span><span>ב</span><span>ג</span></div>
          <h2 class="ab-title">Алфавит</h2>
          <p class="ab-sub">Нажми на букву — узнаешь, как она называется и читается</p>
          <div class="ab-prog"><i style="width:${Math.round(s.length / data.letters.length * 100)}%"></i></div>
          <div class="ab-count">⭐ Изучено: <b>${s.length}</b> из ${data.letters.length}</div>
        </div>
        <div class="ab-grid" dir="rtl">${tiles}</div>
        <button class="btn ghost" id="abHome">На главный</button>
      </div>`;
root.querySelectorAll(".ab-tile").forEach(b => b.onclick = () => { pop(); showLetter(+b.dataset.i); });
root.querySelector("#abHome").onclick = () => showHome();
root.querySelector("#abBackHome").onclick = () => showHome();
root.querySelector("#abGear").onclick = () => { if (typeof openSettings === "function") openSettings(); };
window.scrollTo(0, 0);
}
function syllables(form) {
const vowels = form.ch === "ו" ? data.vowels.slice(0, 3) : data.vowels;
return vowels.map(v => ({ he: form.ch + v.mark, tr: form.tr + v.tr }));
}
function showLetter(i) {
current = i;
root.classList.toggle("ab-dark", isDark());
const L = data.letters[i];
markSeen(L.id);
const forms = L.forms.map(f => `
      <button class="ab-form" data-say="${esc(f.ch)}">
        <span class="ab-form-he" dir="rtl">${nk(f.ch)}</span>
        <span class="ab-form-sound">${f.tr ? "«" + esc(f.sound) + "»" : esc(f.sound)}</span>
        ${f.label ? `<span class="ab-form-label">${esc(f.label)}</span>` : ""}
      </button>`).join("");
const rows = L.forms.filter(f => !f.final && !f.noSyl).map(f => `
      <div class="ab-syl-row" dir="rtl">
        ${syllables(f).map(s => `
          <button class="ab-syl" data-say="${esc(s.he)}">
            <span class="ab-syl-he">${nk(s.he)}</span>
            <span class="ab-syl-tr" dir="ltr">${esc(s.tr)}</span>
          </button>`).join("")}
      </div>`).join("");
const legend = data.vowels.map(v =>
`<span class="ab-vw"><bdi class="ab-vw-he" dir="rtl">${nk("◌" + v.mark)}${v.alt ? " " + nk("◌" + v.alt) : ""}</bdi><span class="ab-vw-tr">${v.tr}</span><span class="ab-vw-name">${esc(v.name)}</span></span>`).join("");
const words = L.words.map((w, k) => `
      <button class="ab-word" data-k="${k}">
        ${pic(w, 46) ? `<span class="ab-word-pic">${pic(w, 46)}</span>` : ""}
        <span class="ab-word-he" dir="rtl">${nk(w.he)}</span>
        <span class="ab-word-ans"><span class="ab-word-tr">${esc(w.tr)}</span> — ${esc(w.ru)}</span>
        <span class="ab-word-hint">нажми, чтобы проверить</span>
      </button>`).join("");
const prev = data.letters[i - 1], next = data.letters[i + 1];
root.innerHTML = `
      <div class="ab-wrap ab-in ab-letter${col(i)}">
        <div class="ab-top">
          <button class="ab-back" id="abBack">‹ Все буквы</button>
          <span class="ab-num">${i + 1} / ${data.letters.length}</span>
          ${gear}
        </div>

        <button class="ab-big" id="abBig" dir="rtl">${L.ch}</button>
        <div class="ab-name">${esc(L.name)} <span class="ab-name-he" dir="rtl">${L.nameHe}</span> <span class="ab-spk">${SPK}</span></div>

        <h3 class="ab-h">Как читается</h3>
        <div class="ab-forms">${forms}</div>
        ${L.note ? `<p class="ab-note">${esc(L.note)}</p>` : ""}

        ${rows ? `<h3 class="ab-h">С огласовками</h3>
        ${rows}
        <div class="ab-legend" dir="rtl">${legend}</div>` : ""}

        <h3 class="ab-h">Прочитай сам</h3>
        <p class="ab-sub">Попробуй прочитать слово, потом нажми на него</p>
        <div class="ab-words">${words}</div>

        <div class="ab-nav">
          ${prev ? `<button class="btn ghost ab-prev" id="abPrev">‹ <bdi>${prev.ch}</bdi> ${esc(prev.name)}</button>` : "<span></span>"}
          ${next ? `<button class="btn blue ab-next" id="abNext">${esc(next.name)} <bdi>${next.ch}</bdi> ›</button>`
: `<button class="btn blue ab-next" id="abDone">Все буквы ✓</button>`}
        </div>
      </div>`;
root.querySelector("#abBack").onclick = showGrid;
root.querySelector("#abGear").onclick = () => { if (typeof openSettings === "function") openSettings(); };
const sayName = () => say(L.nameHe, L.audio);
root.querySelector("#abBig").onclick = () => { bounce(root.querySelector("#abBig")); sayName(); };
root.querySelector(".ab-name").onclick = sayName;
root.querySelectorAll("[data-say]").forEach(b => b.onclick = () => { bounce(b); say(b.dataset.say); });
root.querySelectorAll(".ab-word").forEach(b => b.onclick = () => {
const w = L.words[+b.dataset.k];
b.classList.add("ab-open");
say(w.he, w.audio);
});
if (prev) root.querySelector("#abPrev").onclick = () => { pop(); showLetter(i - 1); };
if (next) root.querySelector("#abNext").onclick = () => { pop(); showLetter(i + 1); };
else root.querySelector("#abDone").onclick = () => { if (typeof playSound === "function") playSound("finish"); showGrid(); };
window.scrollTo(0, 0);
}
function bounce(el) { el.classList.remove("ab-bounce"); void el.offsetWidth; el.classList.add("ab-bounce"); }
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== numbers.js ===== */
try {
(function () {
const sec = () => document.getElementById("numbers");
let NUM = null, cur = -1;
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const seen = () => store.get("numSeen", []);
const load = () => NUM ? Promise.resolve(NUM) : fetch("content/he/numbers.json").then(r => r.json()).then(j => (NUM = j.count || []));
const translitOn = () => !(typeof settings === "object" && settings && String(settings.translit) === "false");
const voiceOn = () => !(typeof settings === "object" && settings && +settings.voice === 0) && !(typeof noListen === "function" && noListen());
function show() {
if (typeof stopHomeBird === "function") stopHomeBird();
document.querySelectorAll("body > section").forEach(s => s.hidden = s.id !== "numbers");
window.scrollTo(0, 0);
}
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
function board() {
qid++;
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
const ROUNDS = 6, PASS = 5;
let qid = 0;
const live = (my) => my === qid && !sec().hidden;
function quiz() {
const my = ++qid;
const order = shuffle(NUM.map((_, i) => i)).slice(0, ROUNDS);
let r = 0, ok = 0, deaf = false;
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
sec().querySelector("#nmDeaf").onclick = () => { deaf = true; next(); }; }
let done = false;
sec().querySelectorAll(".nm-opt").forEach(b => b.onclick = () => {
if (done) return; done = true;
const good = +b.dataset.i === i;
b.classList.add(good ? "good" : "bad");
if (!good) { const right = sec().querySelector(`.nm-opt[data-i="${i}"]`); if (right) right.classList.add("good"); }
if (good) ok++;
if (typeof playSound === "function") playSound(good ? "right" : "wrong");
if (typeof vibrate === "function") vibrate(good ? "success" : "error");
if (!ears || !good) say();
r++; setTimeout(next, good ? 700 : 1500);
});
};
const finish = () => {
const perfect = ok === ROUNDS, passed = ok >= PASS;
const first = passed && !window.Numbers.done();
if (passed) store.set("numDone", true);
const next = passed && opts.next;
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
const sk = sec().querySelector("#nmSkip"); if (sk) sk.onclick = goNextStep;
if (first && typeof playSound === "function") playSound("finish");
};
next();
}
function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
})();
} catch (e) { setTimeout(function () { throw e; }); }
/* ===== hanukkah.js ===== */
try {
(function () {
const IMG = "assets/event/hanukkah/";
const DATES = [4, 5, 6, 7, 8, 9, 10, 11].map(d => "2026-12-" + String(d).padStart(2, "0"));
const LAST = "2026-12-12";
const START = Date.UTC(2026, 11, 4);
const sec = () => document.getElementById("hanukkah");
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const G = (s) => (typeof g === "function" ? g(s) : String(s || ""));
const SPK = () => window.SPK || "🔊";
let DATA = null, testDay = 0, inTask = false, tid = 0;
const isTester = () => typeof testMode === "function" && testMode();
const KEY = () => (isTester() && testDay ? "hk_test" : "hanukkah");
function dayNo() {
if (isTester() && testDay) return testDay;
const d = new Date(Date.now() + 3 * 3600e3);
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
const say = (he) => { if (voiceOn() && typeof speak === "function") speak(G(he)); };
const canMic = () => typeof canSpeakNow === "function" && canSpeakNow() && typeof listenHe === "function";
const load = () => DATA ? Promise.resolve(DATA) : fetch("content/he/hanukkah.json").then(r => r.json()).then(j => (DATA = j));
const testing = () => KEY() === "hk_test";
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
function open() { show(); sec().innerHTML = top("Ханука") + `<p class="task">Загрузка…</p>`; bindBack();
load().then(() => { const s = st(); if (!s.seen) intro(); else main(); })
.catch(() => { sec().querySelector(".task").textContent = "Не получилось загрузить 😕 Проверь интернет"; }); }
function intro() {
inTask = false;
sec().innerHTML = top("Ханука") + `<div class="hk-intro">
      <img class="hk-intro-men" src="${IMG}menorah_8.webp" alt="">
      <h2>Ханука — праздник света 🕎</h2>
      <p>8 вечеров в Израиле зажигают свечи на ханукии — каждый вечер на одну больше.</p>
      <p>У нас так же: <b>каждый день — новое слово и короткое задание</b>. ${G("{m:Выполнил}{f:Выполнила}")} — свеча зажглась, <b>+50 🥐</b>.</p>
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
const fx = sec().querySelector("#hkFix");
if (fx) fx.onclick = () => { const d = miss[0]; if (freezes() > 0 || testing()) task(DATES.indexOf(d) + 1, d); };
sec().querySelectorAll(".hk-test [data-d]").forEach(b => b.onclick = () => { testDay = +b.dataset.d; main(); paintCard(); });
const rs = sec().querySelector("#hkReset"); if (rs) rs.onclick = () => {
store.set("hk_test", { seen: true });
const m = store.get("eco_mock", null);
if (m) { delete m.hkSeen; delete m.hkDone; m.chests = (m.chests || []).filter(c => c.kind !== "hanukkah"); m.items = (m.items || []).filter(i => i !== "badge_hanukkah"); store.set("eco_mock", m); }
main();
};
const fo = sec().querySelector("#hkChest"); if (fo) fo.onclick = () => openChest(fo);
}
function dayHTML(k, date, label) {
const D = DATA.days[k - 1], w = D.word;
return `<div class="hk-card"><div class="hk-lbl">${label}</div>
      <div class="hk-word"><div class="hk-he" dir="rtl">${esc(G(w.he))}</div><div class="tr">${esc(w.tr)}</div><div class="hk-ru">${esc(w.ru)}</div>
        <div class="hk-wbtn"><button class="hk-spk" id="hkSpk" aria-label="Послушать">${SPK()}</button>${canMic() ? `<button class="hk-mic" id="hkMic">🎤 Скажи</button>` : ""}</div>
        <div class="hk-micres" id="hkMicRes"></div></div>
      <div class="hk-task">Задание свечи: <b>${esc(G(D.task.title))}</b></div>
      <button class="btn blue" id="hkTask" data-k="${k}" data-date="${date}">Зажечь свечу 🕯</button></div>`;
}
function bindDay() {
const b = sec().querySelector("#hkTask"); if (!b) return;
const k = +b.dataset.k, D = DATA.days[k - 1];
b.onclick = () => task(k, b.dataset.date);
const sp = sec().querySelector("#hkSpk"); if (sp) sp.onclick = () => say(D.word.he);
const mc = sec().querySelector("#hkMic"); if (mc) mc.onclick = () => micCheck(mc, [D.word.he], sec().querySelector("#hkMicRes"));
setTimeout(() => { if (!sec().hidden && sec().querySelector("#hkSpk")) say(D.word.he); }, 400);
}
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
if (err === "aborted") { if (out) out.textContent = ""; return; }
if (out) out.textContent = err === "no-speech" ? "Ничего не слышно — нажми и говори" : "Микрофон не работает — отвечай кнопками";
if (cb) cb(-1, err);
});
}
function light(date) {
const s = st(); if (s.c[date]) return main();
if (date < todayDate()) {
if (s.fix || (!testing() && freezes() < 1)) { if (typeof showToast === "function") showToast("Дозажечь можно только один раз и только за ❄️"); return main(); }
if (!testing()) { const sk = store.get("streak", {}) || {}; sk.freezes = freezes() - 1; store.set("streak", sk); }
s.fix = date;
}
s.c[date] = 1; save(s);
if (!testing() && typeof todayKey === "function") store.set(todayKey(), (+store.get(todayKey(), 0) || 0) + 10);
const n = litN(s);
main();
const m = sec().querySelector("#hkMen"); if (m) { m.src = IMG + "menorah_" + (n - 1) + ".webp"; setTimeout(() => { m.src = IMG + "menorah_" + n + ".webp"; m.parentNode.classList.add("hk-glow"); }, 450); }
if (typeof playSound === "function") playSound(n >= 8 ? "finish" : "right");
if (typeof vibrate === "function") vibrate("success");
const msg = n >= 8 ? "Все 8 свечей горят! Чудо Хануки 🕎" : `🕯 Свеча зажжена! +50 🥐 · горит ${n} из 8`;
if (window.HAnim) { try { HAnim.play("toast", { text: msg }); if (n >= 8) HAnim.play("confetti", { size: "big" }); } catch (e) {} }
else if (typeof showToast === "function") showToast(msg);
paintCard();
if (window.Eco && typeof Eco.refresh === "function" && !testing()) [6000, 20000].forEach(ms => setTimeout(() => { try { Eco.refresh(); } catch (e) {} }, ms));
}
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
const t0 = (Eco.me() || {}).t;
try { await Eco.refresh(); } catch (e) {}
net = (Eco.me() || {}).t !== t0;
ch = find(); if (ch || hasBadge()) break;
await new Promise(r => setTimeout(r, 2500));
}
if (!ch && hasBadge()) {
const s = st(); s.opened = true; save(s); msg("Сундук уже открыт — в Магазине 🙂"); if (!sec().hidden) main(); return;
}
if (!ch) { btn.disabled = false; btn.textContent = "🎁 Открыть сундук «Ханука»"; msg(net ? "Сундук ещё в пути — попробуй через минуту" : "Нет связи с сервером — попробуй позже"); return; }
const r = await Eco.open(ch.id);
if (r && !r.error) { const s = st(); s.opened = true; save(s); }
if (!sec().hidden) main();
}
function task(k, date) {
const T = DATA.days[k - 1].task, my = ++tid;
inTask = true;
const live = () => my === tid && !sec().hidden;
const win = () => { if (!live()) return; inTask = false; light(date); };
const head = (title) => { sec().innerHTML = top(esc(G(title))); bindBack(back); window.scrollTo(0, 0); };
({ lesson: tLesson, count: tCount, dreidel: tDreidel, bakery: tBakery, recipe: tRecipe, gelt: tGelt, story: tStory, greet: tGreet }[T.type] || tLesson)(T, head, win, live);
}
function tLesson(T, head, win) {
head("Свеча 1");
const done = typeof streakInfo === "function" && !!(streakInfo() || {}).todayDone;
sec().insertAdjacentHTML("beforeend", `<div class="hk-card">${done
? `<div class="hk-ok">✓ Сегодня ты уже ${G("{m:занимался}{f:занималась}")}!</div><button class="btn blue" id="hkWin">Зажечь свечу 🕯</button>`
: `<p>Пройди <b>любую часть урока</b> — и возвращайся зажечь свечу. Карточка «Ханука» на главной напомнит.</p><button class="btn blue" id="hkLearn">К урокам ›</button>`}</div>`);
const w = sec().querySelector("#hkWin"); if (w) w.onclick = win;
const l = sec().querySelector("#hkLearn"); if (l) l.onclick = () => { tid++; inTask = false; if (typeof showPath === "function") showPath(); };
}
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
say(S.he);
const npc = sec().querySelector(".hk-npc"); if (npc) setTimeout(() => npc.classList.remove("talking"), 1800);
sec().querySelector("#hkAgain").onclick = () => say(S.he);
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
} catch (e) { setTimeout(function () { throw e; }); }
