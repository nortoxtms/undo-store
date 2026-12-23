const PAGES = ["shipping", "returns", "sizes", "care"];
const q0 = new URLSearchParams(location.search).get("p"), page = PAGES.includes(q0) ? q0 : "shipping";
const tables = () => Object.entries(SIZE_CHARTS).map(([k, c]) => `<h2 class="mid">${L(KINDS[k])}</h2><p>${L(c.fit)}</p><div class="tbl"><table><thead><tr><th scope="col">${t("size")}</th>${c.cols.map(x => `<th scope="col">${L(x)}</th>`).join("")}</tr></thead><tbody>${Object.entries(c.rows).map(([z, r]) => `<tr><th scope="row">${z}</th>${r.map(v => `<td>${v}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`).join("") + `<p class="muted">${t("cm")}</p>`;
const BODY = {
  shipping: () => `<p>${INFO_TEXT.shipping[LANG]}</p>`, returns: () => `<p>${INFO_TEXT.returns[LANG]}</p>`, sizes: tables,
  care: () => [["deri", { tr: "Düz deri", en: "Smooth leather" }], ["suet", { tr: "Süet", en: "Suede" }]].map(([k, n]) => `<h2 class="mid">${L(n)}</h2><ul>${CARE[k].map(c => `<li>${L(c)}</li>`).join("")}</ul>`).join(""),
};
document.title = `${t(page)} | UNDO`;
$("#main").innerHTML = `<h1 class="mid page-t">${t(page)}</h1><nav class="tabs info-tabs" aria-label="${t("fHelp")}">${PAGES.map(k => `<a href="info.html?p=${k}" ${k === page ? 'aria-current="page"' : ""}>${t(k)}</a>`).join("")}</nav><div class="prose">${BODY[page]()}</div>`;
initChrome();
