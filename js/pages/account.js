document.title = `${t("profile")} | UNDO`;
const FIELDS = [["fname", "fname", "text", "given-name"], ["lname", "lname", "text", "family-name"], ["email", "email", "email", "email"], ["phone", "phone", "tel", "tel"], ["street", "street", "text", "street-address", 1], ["city", "city", "text", "address-level1"], ["district", "district", "text", "address-level2"]];
function draw() {
  const u = Store.user || {}, o = Store.orders;
  $("#main").innerHTML = `<h1 class="mid page-t">${u.fname ? esc(u.fname + " " + (u.lname || "")) : t("profile")}</h1><div class="two">
    <section id="orders"><h2 class="mid" style="margin-bottom:24px">${t("orders")}</h2><div class="orders">${o.length ? o.map(x => `<article class="order"><p class="kv"><span>${esc(x.no)}</span><i class="dots"></i><span>${new Date(x.at).toLocaleDateString(LANG === "tr" ? "tr-TR" : "en-GB")}</span></p><p class="kv"><span>${x.items.reduce((n, l) => n + l.qty, 0)} ${t("qty")}</span><i class="dots"></i><span>${money(x.total, x.cur)}</span></p>
      <div class="th">${x.items.map(l => productById(l.id)).filter(Boolean).map(p => `<a href="${productUrl(p)}" aria-label="${esc(L(p.name))}"><img src="${imageOf(p)}" alt=""></a>`).join("")}</div></article>`).join("") : `<p>${t("noOrders")}</p><p><a class="link" href="${url()}">${t("toCatalog")}</a></p>`}</div></section>
    <form class="form" id="prof"><fieldset><legend>${t("contact")}</legend>${FIELDS.map(([n, l, ty, ac, full]) => `<label class="fld ${full ? "full" : ""}">${t(l)}<input name="${n}" type="${ty}" autocomplete="${ac}" maxlength="200" value="${esc(u[n] || "")}" ${n === "fname" || n === "email" ? "required" : ""}></label>`).join("")}</fieldset>
      <div><button class="btn dark" type="submit">${t("save")}</button></div><p class="muted">${t("profDemo")}</p>${Store.user ? `<p><button type="button" class="link" id="out">${t("signOut")}</button></p>` : ""}</form></div>`;
}
draw(); initChrome();
if (location.hash === "#orders") $("#orders").scrollIntoView();
$("#main").addEventListener("submit", e => { e.preventDefault(); Store.user = Object.fromEntries(new FormData(e.target)); draw(); toast(t("saved")); });
$("#main").addEventListener("click", e => { if (e.target.closest("#out")) { Store.user = null; draw(); } });
