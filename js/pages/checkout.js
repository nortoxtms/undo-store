document.title = `${t("payment")} | UNDO`;
const u = Store.user || {}, c = Store.cart, s = Store.totals();
const fld = (n, l, a = {}) => `<label class="fld ${a.full ? "full" : ""}">${t(l)}<input name="${n}" type="${a.type || "text"}" autocomplete="${a.ac}" value="${esc(u[n] || "")}" maxlength="200" required></label>`;
if (!c.length) $("#main").innerHTML = `<div class="empty"><h1 class="mid">${t("cartEmpty")}</h1><a class="btn dark" href="${url()}">${t("toCatalog")}</a></div>`;
else $("#main").innerHTML = `<h1 class="mid page-t">${t("payment")}</h1><form class="two" id="pay">
  <div class="form"><fieldset><legend>${t("contact")}</legend>${fld("fname", "fname", { ac: "given-name" })}${fld("lname", "lname", { ac: "family-name" })}${fld("email", "email", { type: "email", ac: "email" })}${fld("phone", "phone", { type: "tel", ac: "tel" })}</fieldset>
    <fieldset><legend>${t("address")}</legend>${fld("street", "street", { full: 1, ac: "street-address" })}${fld("city", "city", { ac: "address-level1" })}${fld("district", "district", { ac: "address-level2" })}</fieldset>
    <fieldset><legend>${t("payment")}</legend><div class="full opts">${["card", "bank", "cod"].map((k, i) => `<label class="opt"><input type="radio" name="method" value="${k}" ${i ? "" : "checked"}><span>${t(k)}</span></label>`).join("")}</div><p class="full muted">${t("demoPay")}</p></fieldset></div>
  <aside class="sumbox"><h2>${t("summary")}</h2>${c.map(l => { const p = productById(l.id); return `<p class="kv"><span>${esc(L(p.name))} / ${esc(l.size)} × ${l.qty}</span><i class="dots"></i><span>${money(priceIn(p.price) * l.qty)}</span></p>`; }).join("")}<p class="kv"><span>${t("ship")}</span><i class="dots"></i><span>${t("free")}</span></p><p class="kv tot"><span>${t("total")}</span><i class="dots"></i><span>${money(s.pay)}</span></p><button class="btn dark" type="submit">${t("place")}</button></aside></form>`;
initChrome();
$("#pay")?.addEventListener("submit", e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target)), no = "U-" + Date.now().toString(36).toUpperCase().slice(-6), { method, ...user } = f;
  Store.orders = [{ no, at: Date.now(), cur: CURRENCY, total: s.pay, method, items: c }, ...Store.orders];
  Store.user = user; Store.cart = [];
  $("#main").innerHTML = `<div class="empty">${IC.button}<h1 class="mid" tabindex="-1">${t("thanks")}</h1><p>${t("orderNo")}: ${no}</p><p class="muted">${t("demoDone")}</p><a class="btn dark" href="account.html#orders">${t("orders")}</a></div>`;
  scrollTo(0, 0); $("#main h1").focus();
});
