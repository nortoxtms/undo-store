/* Ortak arayüz: header, menü, arama, footer, kart ve küçük yardımcılar */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const svg = (d, w = 16) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC = {
  search: svg('<circle cx="11" cy="11" r="7"/><path d="m21 21-5-5"/>'),
  user: svg('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M6.5 19c1-3 3-4 5.5-4s4.5 1 5.5 4"/>'),
  heart: svg('<path d="M12 20 4.5 12.500a4.7 4.7 0 0 1 0-6.7 4.7 4.7 0 0 1 6.7 0l.8.8.8-.8a4.7 4.7 0 0 1 6.7 0 4.7 4.7 0 0 1 0 6.700z"/>'),
  bag: svg('<path d="M4 8h16v13H4zM8.5 8V6a3.5 3.5 0 0 1 7 0v2"/>'),
  menu: svg('<path d="M3 6h18M3 12h18M3 18h18"/>'), close: svg('<path d="m5 5 14 14M19 5 5 19"/>'),
  right: svg('<path d="m9 5 7 7-7 7"/>'), left: svg('<path d="m15 5-7 7 7 7"/>'), down: svg('<path d="m5 9 7 7 7-7"/>'), arrow: svg('<path d="M3 12h18m-6-6 6 6-6 6"/>'),
  filter: svg('<path d="M3 8h10m6 0h2M3 16h2m6 0h10"/><circle cx="16" cy="8" r="2.5"/><circle cx="8" cy="16" r="2.5"/>'), sort: svg('<path d="M8 4v16m0 0-4-4m4 4 4-4M16 20V4m0 0-4 4m4-4 4 4"/>'),
  /* Bölüm işaretleri: düğme, iğne-iplik, dikiş yıldızı */
  button: '<svg viewBox="0 0 60 60" width="60" height="60" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="30" cy="30" r="27"/><circle cx="30" cy="30" r="20" stroke-width="1.5"/><g fill="currentColor" stroke="none"><circle cx="24" cy="24" r="3.2"/><circle cx="36" cy="24" r="3.2"/><circle cx="24" cy="36" r="3.2"/><circle cx="36" cy="36" r="3.2"/></g><path d="m24 24 12 12m0-12L24 36"/></svg>',
  needle: '<svg viewBox="0 0 60 60" width="60" height="60" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M8 52 44 16"/><path d="M44 16c-2-5 1-9 6-11 1 6-1 10-6 11z"/><path d="M48 9c10 6 6 20-6 21s-16 12-6 16 18-1 18 8" stroke-width="1.5"/></svg>',
  star: '<svg viewBox="0 0 60 60" width="116" height="116" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true"><path d="M30 5v17m0 16v17M5 30h17m16 0h17M12 12l12 12m12 12 12 12M48 12 36 24M24 36 12 48"/></svg>',
};
const MARK = '<svg class="mark" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true"><path d="M4 2v11c0 6 3.5 8.5 8 8.500s8-2.5 8-8.500V2"/></svg>';

const url = (o = {}) => { const q = new URLSearchParams(Object.entries(o).filter(([, v]) => v)).toString(); return "catalog.html" + (q ? "?" + q : ""); };
const productUrl = p => `product.html?id=${p.id}`;
const isSuede = p => p.material === "Süet Deri";

const SECTIONS = [
  { key: "women", params: { cat: "kadin" }, match: p => p.cat === "kadin" },
  { key: "men", params: { cat: "erkek" }, match: p => p.cat === "erkek" },
  { key: "suede", params: { mat: "Süet Deri" }, match: isSuede },
];
const HELP = [["shipping", "info.html?p=shipping"], ["returns", "info.html?p=returns"], ["sizes", "info.html?p=sizes"], ["care", "info.html?p=care"]];
const activeSection = () => {
  const q = new URLSearchParams(location.search), p = productById(q.get("id"));
  if (document.body.dataset.page === "product" && p) return p.cat === "kadin" ? "women" : "men";
  if (document.body.dataset.page === "about") return "about";
  return q.get("cat") === "kadin" ? "women" : q.get("cat") === "erkek" ? "men" : q.get("mat") === "Süet Deri" ? "suede" : null;
};

const prefButtons = () => `
  <div class="prefs"><span class="muted">${t("language")}</span>
    ${["tr", "en"].map(l => `<button type="button" data-lang="${l}" aria-pressed="${l === LANG}">${l.toUpperCase()}</button>`).join("")}</div>
  <div class="prefs"><span class="muted">${t("currency")}</span>
    ${Object.entries(CURRENCIES).map(([c, v]) => `<button type="button" data-cur="${c}" aria-pressed="${c === CURRENCY}" aria-label="${c}">${v.symbol}</button>`).join("")}</div>`;

function sectionLinks(s) {
  const list = PRODUCTS.filter(s.match), has = f => list.some(f);
  const items = [[t("all"), url(s.params)]];
  if (has(p => p.badge === "Yeni")) items.push([t("newIn"), url({ ...s.params, badge: "Yeni" })]);
  if (has(p => p.badge === "Çok Satan")) items.push([t("best"), url({ ...s.params, badge: "Çok Satan" })]);
  Object.keys(KINDS).filter(k => has(p => p.kind === k)).forEach(k => items.push([L(KINDS[k]), url({ ...s.params, kind: k })]));
  if (has(p => p.old)) items.push([t("sale"), url({ ...s.params, sale: 1 })]);
  return items.map(([a, b]) => `<a href="${esc(b)}">${esc(a)}</a>`).join("");
}

function renderChrome() {
  const act = activeSection();
  document.body.insertAdjacentHTML("afterbegin", `
  <a class="skip" href="#main">${t("skip")}</a>
  <header class="hdr" id="hdr">
    <nav class="hdr-nav only-desk" aria-label="${t("menu")}">
      ${SECTIONS.map(s => `<a href="${esc(url(s.params))}" data-menu="${s.key}" class="${act === s.key ? "on" : ""}">${t(s.key)}</a>`).join("")}
      <a href="about.html" class="${act === "about" ? "on" : ""}">${t("about")}</a>
    </nav>
    <div class="hdr-nav only-mob">
      <button type="button" class="ic" data-act="menu" aria-label="${t("menu")}" aria-expanded="false">${IC.menu}</button>
      <button type="button" class="ic" data-act="search" aria-label="${t("search")}">${IC.search}</button>
    </div>
    <a class="logo" href="index.html" aria-label="UNDO"><span>UNDO</span>${MARK}</a>
    <div class="hdr-acts">
      <button type="button" class="only-desk" data-act="search" aria-expanded="false">${IC.search}<span>${t("search")}</span></button>
      <a class="only-desk" href="account.html">${IC.user}<span>${t("profile")}</span></a>
      <a href="wishlist.html" aria-label="${t("wishlist")}"><i class="only-mob">${IC.heart}</i><span class="only-desk">${t("wishlist")} (<b data-n="wish">0</b>)</span></a>
      <a href="cart.html" aria-label="${t("cart")}"><i class="only-mob">${IC.bag}<b class="dot" data-dot></b></i><span class="only-desk">${t("cart")} (<b data-n="cart">0</b>)</span></a>
    </div>
  </header>
  <div class="shade" id="shade"></div>
  <aside class="drawer" id="drawer" inert aria-label="${t("menu")}">
    <div class="drawer-tabs only-mob">${SECTIONS.map(s => `<button type="button" data-tab="${s.key}">${t(s.key)}</button>`).join("")}</div>
    ${SECTIONS.map(s => `<nav class="drawer-links" data-sec="${s.key}" hidden>${sectionLinks(s)}</nav>`).join("")}
    <div class="drawer-meta">
      <div class="only-mob drawer-extra"><a href="account.html">${t("profile")}</a><a href="about.html">${t("about")}</a></div>
      ${prefButtons()}
      <div class="drawer-extra">${HELP.map(([k, h]) => `<a href="${h}">${t(k)}</a>`).join("")}</div>
    </div>
  </aside>
  <section class="search" id="search" inert aria-label="${t("search")}">
    <div class="search-res" id="search-res"></div>
    <form class="search-form" action="catalog.html" role="search">
      <div class="search-field"><input name="q" type="search" autocomplete="off" placeholder="${t("search")}" aria-label="${t("search")}">
      <button type="submit" aria-label="${t("allResults")}">${IC.arrow}</button></div>
      <p class="muted">${t("popular")}</p>
      <div class="search-pop">${[L(KINDS.jacket), L(COLORS.konyak.name), L(COLORS.bordo.name), "Bomber", "Blazer", t("suede")].map(x => `<button type="button" data-q="${esc(x)}">${esc(x)}</button>`).join("")}</div>
    </form>
  </section>`);

  const group = (k, links) => `<details open><summary>${t(k)}${IC.down}</summary>${links.map(([a, b]) => `<a href="${esc(b)}">${esc(a)}</a>`).join("")}</details>`;
  document.body.insertAdjacentHTML("beforeend", `
  <footer class="ftr">
    <div class="ftr-in">
      <form class="sub" id="sub">
        ${IC.needle}<h2>${t("subTitle")}</h2>
        <div class="line-field"><input type="email" required placeholder="${t("email")}" aria-label="${t("email")}"><button type="submit">${t("subscribe")} ${IC.arrow}</button></div>
        <p>${t("subDemo")}</p>
      </form>
      <div class="ftr-nav">
        ${group("fShop", [[t("allProducts"), url()], ...SECTIONS.map(s => [t(s.key), url(s.params)]), [t("newIn"), url({ badge: "Yeni" })], [t("sale"), url({ sale: 1 })]])}
        ${group("fHelp", HELP.map(([k, h]) => [t(k), h]))}
        ${group("fCompany", [[t("about"), "about.html"]])}
        ${group("fAccount", [[t("profile"), "account.html"], [t("orders"), "account.html#orders"], [t("wishlist"), "wishlist.html"], [t("cart"), "cart.html"]])}
        <div class="ftr-prefs"><h3>${t("fPrefs")}</h3>${prefButtons()}</div>
      </div>
    </div>
    <div class="ftr-end"><span class="ftr-logo">UNDO</span><small>${t("rights")}</small></div>
  </footer>
  <div class="toast" id="toast" role="status"></div>`);
  if (!read("undo2_promo_off", false) && !["checkout", "product"].includes(document.body.dataset.page))
    document.body.insertAdjacentHTML("beforeend", `<div class="promo" id="promo"><p>${t("promo")}</p><button type="button" class="ic" data-act="promo" aria-label="${t("close")}">${IC.close}</button></div>`);
  if (matchMedia("(max-width:899px)").matches) $$(".ftr details").forEach(d => d.open = false);
  else $$(".ftr summary").forEach(s => { s.tabIndex = -1; s.addEventListener("click", e => { if (innerWidth > 899) e.preventDefault(); }); });
}

/* ---- Menü ve arama ---- */
let lastFocus = null, closeTimer;
const isOpen = id => document.body.classList.contains(id + "-open");
function showSection(key) {
  $$("#drawer [data-sec]").forEach(n => n.hidden = n.dataset.sec !== key);
  $$("#drawer [data-tab]").forEach(b => b.setAttribute("aria-pressed", b.dataset.tab === key));
  $$(".hdr [data-menu]").forEach(a => a.classList.toggle("open", a.dataset.menu === key));
}
function openPanel(id, key) {
  clearTimeout(closeTimer);
  if (!isOpen(id)) { closePanels(false); lastFocus = document.activeElement; }
  if (id === "drawer") showSection(key || "women");
  document.body.classList.add(id + "-open");
  $("#" + id).inert = false;
  syncPanelButtons();
  if (id === "search") { renderSearch($("#search input").value); $("#search input").focus({ preventScroll: true }); }
}
function closePanels(refocus = true) {
  if (!isOpen("drawer") && !isOpen("search")) return;
  ["drawer", "search"].forEach(id => { document.body.classList.remove(id + "-open"); $("#" + id).inert = true; });
  $$(".hdr .open").forEach(a => a.classList.remove("open"));
  syncPanelButtons();
  if (refocus) lastFocus?.focus?.({ preventScroll: true });
}
function syncPanelButtons() {
  $$(".hdr [data-act]").forEach(b => {
    const on = isOpen(b.dataset.act === "menu" ? "drawer" : "search");
    b.setAttribute("aria-expanded", on);
    b.querySelector("svg").outerHTML = on ? IC.close : IC[b.dataset.act];
  });
  onScroll();
}
const fold = s => String(s).toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
/* Her kelime ürünün iki dildeki adı, rengi, türü veya malzemesinde geçmeli */
function searchProducts(q) {
  const words = fold(q).split(/\s+/).filter(Boolean);
  return PRODUCTS.filter(p => {
    const hay = fold([p.name, COLORS[p.color].name, KINDS[p.kind], MATERIALS[p.material], p.cat === "kadin" ? { tr: "kadın", en: "women" } : { tr: "erkek", en: "men" }].map(o => o.tr + " " + o.en).join(" "));
    return words.every(w => hay.includes(w));
  });
}
function renderSearch(q) {
  q = q.trim();
  const list = q ? searchProducts(q) : PRODUCTS.filter(p => p.badge === "Çok Satan" || p.badge === "Yeni");
  $("#search-res").innerHTML = list.length
    ? `<div class="grid grid-search">${list.slice(0, 6).map(p => card(p)).join("")}</div>${q && list.length > 6 ? `<a class="link" href="${esc(url({ q }))}">${t("allResults")} (${list.length})</a>` : ""}`
    : `<p class="search-none">${t("noneFound")}</p>`;
}

/* ---- Ürün kartı ---- */
const discountOf = p => p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
const priceHtml = p => `<span class="price">${price(p.price)}</span>${p.old ? `<s>${price(p.old)}</s><em>-${discountOf(p)}%</em>` : ""}`;
const wishBtn = (p, cls = "") => { const on = Store.wish.includes(p.id); return `<button type="button" class="wish ${cls}" data-wish="${p.id}" aria-pressed="${on}" aria-label="${t(on ? "remWish" : "addWish")}: ${esc(L(p.name))}">${IC.heart}</button>`; };
function card(p, eager = false) {
  return `<article class="card">
    <a class="card-media" href="${productUrl(p)}" tabindex="-1" aria-hidden="true">
      <img src="${imageOf(p)}" alt="" width="1000" height="1250" ${eager ? "" : 'loading="lazy"'} decoding="async">
      ${p.views[1] ? `<img class="alt" src="${imageOf(p, p.views[1])}" alt="" width="1000" height="1250" loading="lazy" decoding="async">` : ""}
      ${p.badge && !p.old ? `<span class="badge">${esc(L(BADGES[p.badge]))}</span>` : ""}
    </a>
    ${wishBtn(p)}
    <div class="card-body"><h3><a href="${productUrl(p)}">${esc(L(p.name))}</a></h3><p class="card-price">${priceHtml(p)}</p></div>
  </article>`;
}
const crumbs = items => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map(([a, b], i) => i < items.length - 1 ? `<li><a href="${esc(b)}">${esc(a)}</a></li>` : `<li aria-current="page">${esc(a)}</li>`).join("")}</ol></nav>`;

let toastTimer;
function toast(html) {
  const el = $("#toast"); el.innerHTML = html; el.classList.add("on");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("on"), 3500);
}
function syncCounts() {
  $$("[data-n=wish]").forEach(b => b.textContent = Store.wish.length);
  $$("[data-n=cart]").forEach(b => b.textContent = Store.count);
  $$("[data-dot]").forEach(b => b.textContent = Store.count || "");
  $$("[data-wish]").forEach(b => { const on = Store.wish.includes(b.dataset.wish); b.setAttribute("aria-pressed", on); b.setAttribute("aria-label", t(on ? "remWish" : "addWish") + ": " + L(productById(b.dataset.wish).name)); });
}
function onScroll() {
  const h = $("#hdr"), y = scrollY, home = document.body.dataset.page === "home";
  h.classList.toggle("compact", y > 80 && !isOpen("drawer") && !isOpen("search"));
  const hero = $(".hero"), over = home && hero && y < hero.offsetHeight - 52 && !isOpen("drawer") && !isOpen("search");
  h.classList.toggle("overlay", !!over && y < 80);
  h.classList.toggle("dark-text", !!over && document.body.dataset.heroTheme === "dark");
}

function initChrome() {
  renderChrome(); syncCounts(); onScroll();
  document.addEventListener("store", syncCounts);
  addEventListener("storage", syncCounts);
  addEventListener("scroll", onScroll, { passive: true });

  const canHover = matchMedia("(hover:hover) and (min-width:900px)");
  $$(".hdr [data-menu]").forEach(a => a.addEventListener("mouseenter", () => { if (canHover.matches && !isOpen("search")) openPanel("drawer", a.dataset.menu); }));
  /* İmleç header ve çekmecenin dışına çıkınca kapanır; arada geçiş için kısa pay */
  [$("#hdr"), $("#drawer")].forEach(el => {
    el.addEventListener("mouseleave", () => { if (canHover.matches && isOpen("drawer")) closeTimer = setTimeout(() => closePanels(false), 220); });
    el.addEventListener("mouseenter", () => clearTimeout(closeTimer));
  });
  $$(".hdr [data-menu]").forEach(a => a.addEventListener("keydown", e => { if (e.key === "ArrowDown") { e.preventDefault(); openPanel("drawer", a.dataset.menu); $("#drawer [data-sec]:not([hidden]) a").focus(); } }));
  $("#shade").addEventListener("click", () => closePanels());
  addEventListener("keydown", e => { if (e.key === "Escape") closePanels(); });
  let deb; $("#search input").addEventListener("input", e => { clearTimeout(deb); deb = setTimeout(() => renderSearch(e.target.value), 150); });
  $("#sub").addEventListener("submit", e => { e.preventDefault(); toast(t("subDemo")); });

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-act],[data-tab],[data-lang],[data-cur],[data-q],[data-wish]"); if (!b) return;
    const d = b.dataset;
    if (d.act === "menu") isOpen("drawer") ? closePanels() : openPanel("drawer", activeSection() in { women: 1, men: 1, suede: 1 } ? activeSection() : "women");
    else if (d.act === "search") isOpen("search") ? closePanels() : openPanel("search");
    else if (d.act === "promo") { write("undo2_promo_off", true); $("#promo").remove(); }
    else if (d.tab) showSection(d.tab);
    else if (d.lang) setPref("undo2_lang", d.lang);
    else if (d.cur) setPref("undo2_currency", d.cur);
    else if (d.q) { $("#search input").value = d.q; renderSearch(d.q); }
    else if (d.wish) Store.toggleWish(d.wish);
  });
}
