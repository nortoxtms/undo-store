document.title = `${t("cart")} | UNDO`;
function draw() {
  const c = Store.cart, s = Store.totals();
  const seen = Store.viewed.filter(id => !c.some(l => l.id === id)).slice(0, 4).map(productById);
  const lines = c.map(l => { const p = productById(l.id), key = `data-id="${p.id}" data-size="${l.size}"`; return `<article class="lineitem"><a href="${productUrl(p)}" tabindex="-1" aria-hidden="true"><img src="${imageOf(p)}" alt=""></a>
    <div><h2><a href="${productUrl(p)}">${esc(L(p.name))}</a></h2><p class="muted">${esc(L(COLORS[p.color].name))} / ${t("size")}: ${esc(l.size)}</p>
      <div class="qty"><button type="button" data-step="-1" ${key} aria-label="${t("less")}">−</button><span aria-live="polite">${l.qty}</span><button type="button" data-step="1" ${key} aria-label="${t("more")}">+</button></div>
      <button type="button" class="rm" data-step="0" ${key}>${t("remove")}</button></div>
    <div class="r"><span>${money(priceIn(p.price) * l.qty)}</span>${p.old ? `<s>${money(priceIn(p.old) * l.qty)}</s>` : ""}</div></article>`; }).join("");
  $("#main").innerHTML = (c.length ? `<h1 class="mid page-t">${t("cart")} (${Store.count})</h1><div class="two"><div>${lines}</div>
    <aside class="sumbox"><h2>${t("summary")}</h2><p class="kv"><span>${t("subtotal")}</span><i class="dots"></i><span>${money(s.full)}</span></p>${s.full > s.pay ? `<p class="kv"><span>${t("discount")}</span><i class="dots"></i><span>-${money(s.full - s.pay)}</span></p>` : ""}<p class="kv"><span>${t("ship")}</span><i class="dots"></i><span>${t("free")}</span></p><p class="kv tot"><span>${t("total")}</span><i class="dots"></i><span>${money(s.pay)}</span></p><a class="btn dark" href="checkout.html">${t("checkout")}</a></aside></div>`
    : `<div class="empty"><h1 class="mid">${t("cartEmpty")}</h1><a class="btn dark" href="${url()}">${t("toCatalog")}</a></div>`)
    + (seen.length ? `<section class="block"><h2 class="mid">${t("viewed")}</h2><div class="grid grid-4">${seen.map(p => card(p)).join("")}</div></section>` : "");
}
draw(); initChrome(); document.addEventListener("store", draw);
$("#main").addEventListener("click", e => {
  const b = e.target.closest("[data-step]"); if (!b) return;
  const { id, size, step } = b.dataset, line = Store.cart.find(l => l.id === id && l.size === size);
  Store.setQty(id, size, +step ? line.qty + +step : 0);
  /* Yeniden çizimden sonra klavye odağı aynı düğmede kalsın */
  $$(`[data-step="${step}"]`).find(x => x.dataset.id === id && x.dataset.size === size)?.focus();
});
