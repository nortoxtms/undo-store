const A = {
  tr: { t: "35 yıllık ustalık", s: "1989'dan bu yana, hakiki deriyi sabır, ustalık ve tutkuyla zamansız parçalara dönüştürüyoruz.",
    a: ["Bir atölye, bir tutku", "1989 yılında küçük bir atölyede, tek bir dikiş makinesi ve büyük bir hayalle yola çıktık. Amacımız basitti: kullanıldıkça güzelleşen, nesilden nesle aktarılabilecek deri parçalar üretmek.", "Bugün üç kuşaktır aynı özenle çalışıyoruz. Makineler değişti, ustalarımız çoğaldı; ama her ürüne dokunan el emeği hiç değişmedi."],
    b: ["Yalnızca en iyisi", "Her ceket, özenle seçilmiş %100 hakiki dana, kuzu ve koyun derisinden üretilir. Deriyi doğrudan güvenilir tabakhanelerden temin eder, her partiyi tek tek elden geçiririz.", "Doğal tabaklama yöntemlerini tercih ederiz. Böylece deriniz zamanla yumuşar ve size özel bir patina kazanır."],
    c: ["Bir ömürlük parçalar", "Bir sezon değil, bir ömür için."] },
  en: { t: "35 years of craft", s: "Since 1989 we have been turning genuine leather into timeless pieces with patience, skill and passion.",
    a: ["One workshop, one passion", "We set out in 1989 in a small workshop, with one sewing machine and a big dream. Our aim was simple: to make leather pieces that grow more beautiful with use and can be passed down through generations.", "Three generations on, we work with the same care. The machines have changed and our team has grown, but the handwork in every piece has not."],
    b: ["Only the best", "Every jacket is made from carefully selected 100% genuine calfskin, lambskin and sheepskin. We buy directly from trusted tanneries and inspect every batch by hand.", "We prefer natural tanning methods, so your leather softens over time and develops a patina of its own."],
    c: ["Pieces for a lifetime", "Not for a season, but for a lifetime."] },
}[LANG];
document.title = `${t("about")} | UNDO`;
const part = (flip, icon, [h, ...ps], img) => `<section class="split ${flip ? "flip" : ""}"><div class="split-txt">${icon}<h2 class="mid">${h}</h2>${ps.map(p => `<p>${p}</p>`).join("")}</div><div class="split-media"><img src="assets/${img}" alt="" loading="lazy"></div></section>`;
$("#main").innerHTML = `<div class="about"><section class="wide" style="margin-top:0"><img src="assets/story.webp" alt=""><div class="wide-txt shift">${IC.needle}<h1 class="big">${A.t}</h1><p style="max-width:440px">${A.s}</p></div></section>
${part(false, IC.button, A.a, "footer.webp")}${part(true, IC.needle, A.b, "hero.webp")}
<section class="empty"><h2 class="big">${A.c[0]}</h2><p>${A.c[1]}</p><a class="btn dark" href="${url()}">${t("toCatalog")}</a></section></div>`;
initChrome();
