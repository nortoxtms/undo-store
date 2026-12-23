const P = productById(new URLSearchParams(location.search).get("id"));

function chartTable(kind, sizes, sel) {
  const c = SIZE_CHARTS[kind];
  return `<p>${L(c.fit)}</p><div class="tbl"><table><thead><tr><th scope="col">${t("size")}</th>${c.cols.map(x => `<th scope="col">${L(x)}</th>`).join("")}</tr></thead><tbody>${Object.entries(c.rows).filter(([z]) => !sizes || sizes.includes(z)).map(([z, r]) => `<tr class="${z === sel ? "sel" : ""}"><th scope="row">${z}</th>${r.map(v => `<td>${v}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="muted">${t("cm")}</p>`;
}

if (!P) {
  $("#main").innerHTML = `<div class="empty"><h1 class="mid">${t("notFound")}</h1><a class="btn dark" href="${url()}">${t("toCatalog")}</a></div>`;
  initChrome(); 
} else {
  const name = L(P.name), kindCls = P.cat === "kadin" ? "women" : "men", viewed = Store.viewed.filter(id => id !== P.id).map(productById);
  document.title = `${name} | UNDO`;
  /* Galeri ritmi: üç ve üzeri görselde iki küçük + büyükler, daha azında yalnızca büyükler */
  const small = P.views.length >= 3 ? 2 : 0;
  const kv = (a, b) => `<p class="kv"><span>${a}</span><i class="dots"></i><span>${esc(b)}</span></p>`;
  const buy = id => `<div class="buy"><button type="button" class="btn dark" data-add ${id ? `id="${id}"` : ""}>${t("addCart")}</button>${wishBtn(P)}</div>`;
  const sameKind = PRODUCTS.filter(p => p.id !== P.id && p.cat === P.cat);
  const related = sameKind.sort((a, b) => ((b.kind === P.kind) * 2 + (b.material === P.material) + (b.color === P.color)) - ((a.kind === P.kind) * 2 + (a.material === P.material) + (a.color === P.color))).slice(0, 4);

  $("#main").innerHTML = `
  <div class="pdp">
    <div class="gal">${P.views.map((v, i) => `<figure class="${i < small ? "" : "w"}"><img src="${imageOf(P, v)}" alt="${esc(name)}, ${esc(L(VIEWS[v]))}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}><figcaption>${esc(L(VIEWS[v]))}</figcaption></figure>`).join("")}</div>
    <div class="sum">
      ${crumbs([[t("home"), "index.html"], [t("catalog"), url()], [t(kindCls), url({ cat: P.cat })], [L(KINDS[P.kind]), url({ cat: P.cat, kind: P.kind })], [name, "#"]])}
      <h1>${esc(name)}</h1>
      <div class="pp">${priceHtml(P)}</div>
      ${P.old ? `<div class="now">${kv(t("discount"), "-" + money(priceIn(P.old) - priceIn(P.price)))}</div>` : ""}
      <p class="hue"><i class="sw" style="background:${COLORS[P.color].hex}"></i>${esc(L(COLORS[P.color].name))}</p>
      <fieldset style="border:0;padding:0;min-width:0"><legend class="skip">${t("size")}</legend><div class="sizes" id="sizes">${P.sizes.map(z => `<label><input type="radio" name="size" value="${z}"><span>${z}</span></label>`).join("")}</div></fieldset>
      <p class="err" id="err" role="alert"></p>
      <button type="button" class="guide" id="guide">${t("sizes")} ${IC.right}</button>
      ${buy("add-main")}
      <button type="button" class="btn pay" id="buy-now"><span>${t("buyNow")}</span><small>${t("freeShip")}</small></button>
      <div class="note"><div class="dots"></div><p><span class="av">${IC.user}</span><span><a href="account.html">${t("signInfo")}</a> ${t("signInfo2")}</span></p><div class="dots"></div></div>
      ${kv(t("dispatch"), t("dispatchV"))}${kv(t("delivery"), t("free"))}${kv(t("returns"), t("returnV"))}${kv(t("warranty"), t("warrantyV"))}
      <div class="seg" role="tablist"><button type="button" role="tab" id="tab-a" aria-controls="pan-a" aria-selected="true">${t("aboutItem")}</button><button type="button" role="tab" id="tab-b" aria-controls="pan-b" aria-selected="false" tabindex="-1">${t("specs")}</button></div>
      <div class="tab" id="pan-a" role="tabpanel" aria-labelledby="tab-a"><p>${esc(L(P.desc))}</p><p>${L(SIZE_CHARTS[P.kind].fit)}</p></div>
      <div class="tab" id="pan-b" role="tabpanel" aria-labelledby="tab-b" hidden>${kv(t("kind"), L(KINDS[P.kind]))}${kv(t("material"), L(MATERIALS[P.material]))}${kv(t("colour"), L(COLORS[P.color].name))}${kv(t("lining"), t("lined"))}${kv(t("making"), t("byHand"))}</div>
      <div class="acc"><details><summary>${t("care")}${IC.down}</summary><div><ul>${CARE[isSuede(P) ? "suet" : "deri"].map(c => `<li>${L(c)}</li>`).join("")}</ul></div></details>
        <details><summary>${t("shipping")}${IC.down}</summary><div><p>${INFO_TEXT.shipping[LANG]}</p></div></details><details><summary>${t("returns")}${IC.down}</summary><div><p>${INFO_TEXT.returns[LANG]}</p></div></details></div>
    </div>
  </div>
  <section class="block"><h2 class="mid">${t("related")}</h2><div class="grid grid-4">${related.map(p => card(p)).join("")}</div></section>
  ${viewed.length ? `<section class="block"><h2 class="mid">${t("viewed")}</h2><div class="grid grid-4">${viewed.slice(0, 4).map(p => card(p)).join("")}</div></section>` : ""}
  <div class="buybar" id="buybar"><img src="${imageOf(P)}" alt=""><span>${esc(name)}</span><span>${price(P.price)}</span><span id="bar-size"></span>${buy()}</div>
  <dialog class="box" id="chart" aria-label="${t("sizes")}"><div class="dlg-head"><h2>${t("sizes")}</h2><button type="button" class="ic" data-close aria-label="${t("close")}">${IC.close}</button></div><div class="in"></div></dialog>`;
  initChrome(); Store.see(P.id);

  const size = () => $("#sizes input:checked")?.value;
  const needSize = () => {
    if (size()) return true;
    $("#err").textContent = t("chooseSize");
    $("#sizes").scrollIntoView({ block: "center", behavior: "smooth" }); $("#sizes input").focus({ preventScroll: true });
    return false;
  };
  $("#sizes").addEventListener("change", () => { $("#err").textContent = ""; $("#bar-size").textContent = `${t("size")}: ${size()}`; });
  $$("[data-add]").forEach(b => b.addEventListener("click", () => { if (needSize()) { Store.add(P.id, size()); toast(`${t("added")} <a href="cart.html">${t("goCart")}</a>`); } }));
  $("#buy-now").addEventListener("click", () => { if (needSize()) { Store.add(P.id, size()); location.href = "checkout.html"; } });
  $("#guide").addEventListener("click", () => { $("#chart .in").innerHTML = chartTable(P.kind, P.sizes, size()); $("#chart").showModal(); });
  $("#chart").addEventListener("click", e => { if (e.target === $("#chart") || e.target.closest("[data-close]")) $("#chart").close(); });
  const tabs = $$("[role=tab]");
  const pick = b => tabs.forEach(x => { const on = x === b; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; $("#" + x.getAttribute("aria-controls")).hidden = !on; });
  tabs.forEach((b, i) => { b.addEventListener("click", () => pick(b)); b.addEventListener("keydown", e => { if (/Arrow(Left|Right)/.test(e.key)) { pick(tabs[1 - i]); tabs[1 - i].focus(); } }); });
  /* Asıl düğme yukarıda kaybolunca masaüstünde sabit satın alma çubuğu çıkar */
  new IntersectionObserver(([e]) => $("#buybar").classList.toggle("on", !e.isIntersecting && e.boundingClientRect.top < 0), { rootMargin: "-52px 0px 0px" }).observe($("#add-main"));
}
