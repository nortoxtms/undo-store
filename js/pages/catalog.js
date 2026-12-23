/* Filtre durumu adres çubuğunda tutulur: paylaşılabilir ve geri tuşuyla çalışır */
const MULTI = ["size", "color"];
const readState = () => { const q = new URLSearchParams(location.search); return { cat: q.get("cat"), mat: q.get("mat"), kind: q.get("kind"), badge: q.get("badge"), sale: q.get("sale"), q: q.get("q"), min: q.get("min"), max: q.get("max"), sort: q.get("sort"), size: q.get("size")?.split(",").filter(Boolean) || [], color: q.get("color")?.split(",").filter(Boolean) || [] }; };
let S = readState();
const toUrl = s => url({ ...s, size: s.size.join(","), color: s.color.join(",") });

const TESTS = {
  cat: p => !S.cat || p.cat === S.cat, mat: p => !S.mat || p.material === S.mat, kind: p => !S.kind || p.kind === S.kind,
  badge: p => !S.badge || p.badge === S.badge, sale: p => !S.sale || !!p.old,
  size: p => !S.size.length || p.sizes.some(z => S.size.includes(z)), color: p => !S.color.length || S.color.includes(p.color),
  price: p => { const v = priceIn(p.price); return (!S.min || v >= +S.min) && (!S.max || v <= +S.max); },
};
let pool = [];
const setPool = () => pool = S.q ? searchProducts(S.q) : PRODUCTS;
/* skip: bir filtrenin seçenek sayıları kendisi hariç diğer filtrelere göre hesaplanır */
const filtered = (skip = []) => pool.filter(p => Object.entries(TESTS).every(([k, f]) => skip.includes(k) || f(p)));
const RANK = { "Çok Satan": 0, "Öne Çıkan": 1, "Yeni": 2, "İndirim": 3 };
const SORTS = { featured: (a, b) => (RANK[a.badge] ?? 9) - (RANK[b.badge] ?? 9), newest: (a, b) => (b.badge === "Yeni") - (a.badge === "Yeni"), cheap: (a, b) => a.price - b.price, dear: (a, b) => b.price - a.price };
const sortKey = () => SORTS[S.sort] ? S.sort : "featured";

const opt = (type, name, value, on, label, n, sw = "") => `<label class="opt"><input type="${type}" name="${name}" value="${esc(value)}" ${on ? "checked" : ""}>${sw}<span>${esc(label)}</span>${n == null ? "" : `<span class="muted">${n}</span>`}</label>`;
const PARTS = {
  size: () => { const l = filtered(["size"]); return `<div class="opts">${SIZE_ORDER.map(z => [z, l.filter(p => p.sizes.includes(z)).length]).filter(([z, n]) => n || S.size.includes(z)).map(([z, n]) => opt("checkbox", "size", z, S.size.includes(z), z, n)).join("")}</div>`; },
  color: () => { const l = filtered(["color"]); return `<div class="opts">${Object.entries(COLORS).map(([k, c]) => [k, c, l.filter(p => p.color === k).length]).filter(([k, , n]) => n || S.color.includes(k)).map(([k, c, n]) => opt("checkbox", "color", k, S.color.includes(k), L(c.name), n, `<i class="sw" style="background:${c.hex}"></i>`)).join("")}</div>`; },
  price: () => `<div class="range">${["min", "max"].map(k => `<label>${t(k)} (${CURRENCIES[CURRENCY].symbol})<input type="number" min="0" inputmode="numeric" name="${k}" value="${esc(S[k] || "")}"></label>`).join("")}</div>`,
  mat: () => { const l = filtered(["mat"]); return `<div class="opts">${opt("radio", "mat", "", !S.mat, t("all"))}${Object.entries(MATERIALS).map(([k, v]) => opt("radio", "mat", k, S.mat === k, L(v), l.filter(p => p.material === k).length)).join("")}</div>`; },
  cat: () => { const l = filtered(["cat"]); return `<div class="opts">${opt("radio", "cat", "", !S.cat, t("all"))}${[["kadin", "women"], ["erkek", "men"]].map(([k, v]) => opt("radio", "cat", k, S.cat === k, t(v), l.filter(p => p.cat === k).length)).join("")}</div>`; },
  sale: () => `<div class="opts">${opt("checkbox", "sale", "1", S.sale, t("onlySale"))}</div>`,
  sort: () => `<div class="opts">${Object.keys(SORTS).map(k => opt("radio", "sort", k, sortKey() === k, t(k))).join("")}</div>`,
};
const activeCount = () => S.size.length + S.color.length + !!(S.min || S.max) + !!S.sale;
const pop = (part, label, cls = "", icon = IC.down) => `<details class="pop ${cls}"><summary><span data-lab="${part}">${label}</span>${icon}</summary><div class="pop-body" data-part="${part}"></div></details>`;

$("#main").innerHTML = `
  <header class="cat-head"><div id="crumbs"></div><h1 id="title"></h1><p id="count" aria-live="polite"></p></header><div class="dots"></div>
  <nav class="tabs" id="tabs" aria-label="${t("categories")}"></nav>
  <div class="bar" id="bar"><button type="button" id="open-side">${IC.filter}<span id="f-lab"></span></button>
    ${pop("size", t("size"))}${pop("color", t("colour"))}${pop("price", t("priceL"))}${pop("sort", "", "sorter", IC.sort)}</div>
  <div id="list"></div>
  <dialog class="side" id="side" aria-label="${t("filters")}"><div class="dlg-head"><h2>${t("filters")}</h2><button type="button" class="ic" data-close aria-label="${t("close")}">${IC.close}</button></div>
    <div class="side-body">${[["cat", "section"], ["size", "size"], ["color", "colour"], ["mat", "material"], ["price", "priceL"], ["sale", "sale"]].map(([p, l]) => `<section><h3>${t(l)}</h3><div data-part="${p}"></div></section>`).join("")}</div>
    <div class="side-foot"><button type="button" class="btn" data-clear>${t("clear")}</button><button type="button" class="btn dark" data-close id="side-show"></button></div></dialog>`;
initChrome();

function heading() {
  if (S.q) return `${t("resultsFor")}: ${S.q}`;
  if (S.kind && KINDS[S.kind]) return L(KINDS[S.kind]);
  if (S.badge) return S.badge === "Yeni" ? t("newIn") : S.badge === "Çok Satan" ? t("best") : BADGES[S.badge] ? L(BADGES[S.badge]) : t("allProducts");
  if (S.sale) return t("sale");
  if (S.cat) return t(S.cat === "kadin" ? "womenTitle" : "menTitle");
  return S.mat === "Süet Deri" ? t("suedeTitle") : t("allProducts");
}
function draw(list = true) {
  setPool();
  const items = filtered().sort(SORTS[sortKey()]), h = heading();
  document.title = `${h} | UNDO`; $("#title").textContent = h; $("#count").textContent = countText(items.length);
  const secName = S.cat ? t(S.cat === "kadin" ? "women" : "men") : S.mat === "Süet Deri" ? t("suede") : null;
  $("#crumbs").innerHTML = crumbs([[t("home"), "index.html"], [t("catalog"), url()], ...(secName ? [[secName, url({ cat: S.cat, mat: S.cat ? null : S.mat })]] : []), ...(h !== secName && (S.kind || S.q || S.badge || S.sale) ? [[h, "#"]] : [])]);
  const tabPool = filtered(["kind"]);
  $("#tabs").innerHTML = [["", t("all")], ...Object.entries(KINDS).filter(([k]) => S.kind === k || tabPool.some(p => p.kind === k)).map(([k, v]) => [k, L(v)])]
    .map(([k, l]) => `<a href="${esc(toUrl({ ...S, kind: k || null }))}" data-kind="${k}" ${(S.kind || "") === k ? 'aria-current="page"' : ""}>${esc(l)}</a>`).join("");
  $("#f-lab").textContent = t("filters") + (activeCount() ? ` (${activeCount()})` : ""); $("#side-show").textContent = `${t("show")} (${items.length})`;
  $("[data-lab=size]").textContent = t("size") + (S.size.length ? ` (${S.size.length})` : ""); $("[data-lab=color]").textContent = t("colour") + (S.color.length ? ` (${S.color.length})` : ""); $("[data-lab=sort]").textContent = t(sortKey());
  const focus = document.activeElement?.name && [document.activeElement.name, document.activeElement.value, document.activeElement.closest("[data-part]")];
  /* Yazılan fiyat kutusunu yeniden çizmek imleci bozar; onu atla */
  $$("[data-part]").forEach(el => { if (el.dataset.part !== "price" || !el.contains(document.activeElement)) el.innerHTML = PARTS[el.dataset.part](); });
  if (focus?.[2] && !focus[2].contains(document.activeElement)) $$(`[name="${focus[0]}"]`, focus[2]).find(i => i.value === focus[1])?.focus();
  if (list) $("#list").innerHTML = items.length ? `<div class="grid">${items.map((p, i) => card(p, i < 3)).join("")}</div>` : `<div class="empty"><h2 class="mid">${t("noneFound")}</h2><p>${t("noneHint")}</p><button type="button" class="btn dark" data-clear>${t("clear")}</button></div>`;
}
const commit = (push = true) => { history[push ? "pushState" : "replaceState"](null, "", toUrl(S)); draw(); };

$("#main").addEventListener("change", e => {
  const { name, value, checked, type } = e.target; if (!name) return;
  if (MULTI.includes(name)) S[name] = checked ? [...S[name], value] : S[name].filter(v => v !== value);
  else S[name] = type === "checkbox" ? (checked ? value : null) : value || null;
  commit(false);
  if (name === "sort") $(".sorter").open = false;
});
$("#main").addEventListener("click", e => {
  const tab = e.target.closest("[data-kind]");
  if (tab && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); S.kind = tab.dataset.kind || null; commit(); }
  if (e.target.closest("[data-clear]")) { S = { ...S, size: [], color: [], min: null, max: null, sale: null, mat: S.cat ? null : S.mat, badge: null, q: null }; commit(); }
  if (e.target.closest("[data-close]") || e.target === $("#side")) $("#side").close();
  if (e.target.closest("#open-side")) $("#side").showModal();
});
/* Açık filtre kutusu dışarı tıklanınca veya Escape ile kapanır */
document.addEventListener("click", e => $$(".pop[open]").forEach(d => { if (!d.contains(e.target) && document.contains(e.target)) d.open = false; }));
addEventListener("keydown", e => { if (e.key === "Escape") $$(".pop[open]").forEach(d => { d.open = false; $("summary", d).focus(); }); });
addEventListener("popstate", () => { S = readState(); draw(); });
draw();
