const HERO = [
  { img: "assets/cat-kadin.webp", cls: "kadin", title: "h1a", note: "h1b", cta: "toCatalog", href: url({ cat: "kadin" }) },
  { duo: ["turuncu-suet-biker", "taba-suet-dugmeli"], title: "h2a", note: "h2b", cta: "view", href: url({ mat: "Süet Deri" }) },
  { img: "assets/cat-erkek.webp", cls: "erkek", title: "h3a", note: "h3b", cta: "toCatalog", href: url({ cat: "erkek" }) },
  { img: "assets/hero.webp", title: "h4a", note: "h4b", cta: "ourStory", href: "about.html" },
];
const HERO_MS = 6000;
const TRENDS = [["tr1", "turuncu-suet-biker"], ["tr2", "bordo-kruvaze-blazer"], ["tr3", "siyah-puskullu-biker"], ["tr4", "haki-suet-trenckot"], ["tr5", "siyah-orgu-bomber"], ["tr6", "zeytin-deri-parka"], ["tr7", "kahve-deri-pelerin"], ["tr8", "mavi-suet-gomlek"], ["tr9", "krem-kroko-elbise"], ["tr10", "kahve-eskitme-ceket"], ["tr11", "siyah-buyuk-yaka"], ["tr12", "yilan-desenli-ceket"]];
const pic = (id, view) => imageOf(productById(id), view);
const CATS = [
  [L(KINDS.jacket), { kind: "jacket" }, "siyah-kemerli-crop"], [L(KINDS.coat), { kind: "coat" }, "bordo-deri-parka"], ["Bomber", { q: "bomber" }, "haki-suet-bomber"], ["Blazer", { q: "blazer" }, "vizon-suet-blazer"],
  ["Biker", { q: "biker" }, "turuncu-suet-biker"], [t("suede"), { mat: "Süet Deri" }, "turuncu-suet-kargo"], [L(KINDS.pelerin), { kind: "pelerin" }, "kahve-deri-pelerin"], [L(KINDS.vest), { kind: "vest" }, "siyah-deri-vyaka"], [L(KINDS.elbise), { kind: "elbise" }, "krem-kroko-elbise"], [L(KINDS.pantolon), { kind: "pantolon" }, "haki-suet-pantolon"],
];
const split = (flip, icon, k, href, id, bg) => `<section class="split ${flip ? "flip" : ""}">
  <div class="split-txt">${icon}<h2 class="mid">${t(k + "a")}</h2><p>${t(k + "b")}</p><a class="link" href="${esc(href)}">${t("view")}</a></div>
  <a class="split-media" style="--bg:${bg}" href="${esc(href)}" tabindex="-1" aria-hidden="true"><img src="${pic(id)}" alt="" loading="lazy"></a></section>`;

$("#main").innerHTML = `
<h1 class="skip">UNDO</h1>
<section class="hero" aria-roledescription="carousel" style="--dur:${HERO_MS}ms">
  ${HERO.map((s, i) => `<article class="slide ${s.duo ? "dark" : ""} ${i ? "" : "on"}" ${i ? "inert" : ""}>
    ${s.duo ? `<img class="duo l" src="${pic(s.duo[0])}" alt=""><img class="duo r" src="${pic(s.duo[1])}" alt="">` : `<img class="${s.cls || ""}" src="${s.img}" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>`}
    <div class="slide-txt"><h2 class="big">${t(s.title)}</h2><a class="btn sm" href="${esc(s.href)}">${t(s.cta)}</a></div><p class="slide-note">${t(s.note)}</p></article>`).join("")}
  <div class="pager">${HERO.map((s, i) => `<button type="button" aria-label="${t("slide")} ${i + 1}: ${t(s.title)}"><i></i></button>`).join("")}</div>
</section>
<section class="sect">
  <header class="row-head"><h2>${t("trends")}</h2><a href="${url({ badge: "Yeni" })}">${t("viewAll")} ${IC.right}</a></header>
  <div class="trend" id="trend">${[...TRENDS, ...TRENDS].map(([k, id], i) => `<button type="button" class="tr" data-i="${i}" tabindex="-1" aria-label="${t(k)}"><img src="${pic(id)}" alt="" loading="lazy"></button>`).join("")}</div>
  <div class="trend-txt" aria-live="off"><div class="trend-nav"><button type="button" class="ic" id="tr-prev" aria-label="${t("prev")}">${IC.left}</button><h3 class="mid" id="tr-title"></h3><button type="button" class="ic" id="tr-next" aria-label="${t("next")}">${IC.right}</button></div><a class="link" id="tr-link">${t("shopTrend")}</a></div>
</section>
<section class="sect">
  <header class="row-head"><h2>${t("categories")}</h2><a href="${url()}">${t("toCatalog")} ${IC.right}</a></header>
  <div class="cats">${CATS.map(([a, q, id]) => `<a href="${esc(url(q))}"><img src="${pic(id)}" alt="" loading="lazy">${esc(a)}</a>`).join("")}</div>
</section>
${split(false, IC.button, "v1", url({ color: "bordo" }), "bordo-kruvaze-blazer", "#c9aaa3")}
<section class="wide"><img src="assets/story.webp" alt="" loading="lazy"><div class="wide-txt shift">${IC.needle}<h2 class="big">${t("b1a")}</h2><p>${t("b1b")}</p><a class="link" href="about.html">${t("ourStory")}</a></div></section>
${split(true, IC.needle, "v2", url({ q: "bomber" }), "siyah-orgu-bomber", "#cdc6ba")}
<section class="wide line"><div class="wide-txt"><h2 class="big">${t("b2a")}</h2><p>${t("b2b")}</p><a class="link" href="${url({ kind: "coat" })}">${t("view")}</a></div>
  <div class="lineup">${["siyah-kruvaze-palto", "zeytin-deri-parka", "haki-suet-trenckot", "bordo-deri-parka"].map(id => `<a href="${productUrl(productById(id))}" aria-label="${esc(L(productById(id).name))}"><img src="${pic(id)}" alt="" loading="lazy"></a>`).join("")}</div></section>
<section class="split"><div class="panel"><h2 class="big">${t("c1a")}</h2>${IC.star}<p class="mid">${t("season")}</p></div>
  <div class="panel-media"><img src="assets/hero.webp" alt="" loading="lazy">${card(productById("siyah-buyuk-yaka"))}</div></section>`;
initChrome();

/* Hero: süre dolunca ilerler; klavye odağındayken durur, hareket azaltma açıksa ilerlemez */
(() => {
  const hero = $(".hero"), slides = $$(".slide", hero), btns = $$(".pager button", hero), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let i = 0;
  const go = n => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => { s.classList.toggle("on", k === i); s.inert = k !== i; });
    btns.forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-current", k === i); });
    const dark = slides[i].classList.contains("dark");
    $(".pager", hero).classList.toggle("dark", dark); document.body.dataset.heroTheme = dark ? "dark" : "light"; onScroll();
  };
  btns.forEach((b, k) => b.addEventListener("click", () => go(k)));
  hero.addEventListener("animationend", e => { if (e.animationName === "fill" && !calm) go(i + 1); });
  hero.addEventListener("focusin", e => hero.classList.toggle("paused", e.target.matches(":focus-visible"))); hero.addEventListener("focusout", () => hero.classList.remove("paused"));
  let x0 = null; hero.addEventListener("touchstart", e => x0 = e.touches[0].clientX, { passive: true });
  hero.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1)); });
  go(0);
})();

/* Trend şeridi: ortadaki kart büyür, liste iki kez dizildiği için sonsuz döner */
(() => {
  const items = $$("#trend .tr"), n = items.length; let a = 0;
  const go = k => {
    a = (k + n) % n;
    items.forEach((el, i) => {
      let d = (i - a + n) % n; if (d > n / 2) d -= n;
      el.style.setProperty("--d", d); el.style.setProperty("--s", Math.sign(d));
      el.classList.toggle("on", !d); el.classList.toggle("off", Math.abs(d) >= n / 2 - 1);
    });
    const [k2, id] = TRENDS[a % TRENDS.length]; $("#tr-title").textContent = t(k2); $("#tr-link").href = productUrl(productById(id));
  };
  $("#trend").addEventListener("click", e => { const b = e.target.closest(".tr"); if (!b) return; +b.dataset.i === a ? location.href = $("#tr-link").href : go(+b.dataset.i); });
  $("#tr-prev").onclick = () => go(a - 1); $("#tr-next").onclick = () => go(a + 1);
  let x0 = 0; $("#trend").addEventListener("touchstart", e => x0 = e.touches[0].clientX, { passive: true });
  $("#trend").addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(a + (dx < 0 ? 1 : -1)); });
  go(0);
})();
