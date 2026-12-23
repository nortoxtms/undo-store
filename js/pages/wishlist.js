document.title = `${t("wishlist")} | UNDO`;
function draw() {
  const l = Store.wish.map(productById);
  $("#main").innerHTML = l.length ? `<h1 class="mid page-t">${t("wishlist")}</h1><div class="grid">${l.map(p => card(p)).join("")}</div>`
    : `<div class="empty"><h1 class="mid">${t("wishEmpty")}</h1><a class="btn dark" href="${url()}">${t("toCatalog")}</a></div>`;
}
draw(); initChrome(); document.addEventListener("store", draw);
