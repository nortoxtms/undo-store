/* Dil ve para birimi. Metin eklemek: STR'ye anahtar: [Türkçe, İngilizce].
   <head> içinde yüklenir; html lang değeri büyük harf dönüşümünü (i → İ) de belirler. */
const read = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* gizli mod: kalıcı olmaz */ } };

const LANG = read("undo2_lang", "tr") === "en" ? "en" : "tr";
document.documentElement.lang = LANG;

/* Kur: TCMB döviz satış, 06.11.2026. Güncellemek için yalnızca rate değerlerini değiştirin. */
const CURRENCIES = {
  USD: { symbol: "$", rate: 50.0724 },
  GBP: { symbol: "£", rate: 67.2010 },
  TRY: { symbol: "₺", rate: 1 },
};
const CURRENCY = CURRENCIES[read("undo2_currency")] ? read("undo2_currency") : "USD";
/* TL birim fiyatı seçili birime çevirir; toplamlar bu yuvarlanmış fiyatlardan hesaplanır */
const priceIn = (tl, cur = CURRENCY) => cur === "TRY" ? tl : Math.round(tl / CURRENCIES[cur].rate / 5) * 5;
const money = (n, cur = CURRENCY) => new Intl.NumberFormat(LANG === "tr" ? "tr-TR" : "en-GB", {
  style: "currency", currency: cur, currencyDisplay: "narrowSymbol", minimumFractionDigits: 0, maximumFractionDigits: 0,
}).format(n);
const price = tl => money(priceIn(tl));

const STR = {
  women: ["Kadın", "Women"], men: ["Erkek", "Men"], suede: ["Süet", "Suede"], about: ["Hakkımızda", "About"],
  search: ["Ara", "Search"], profile: ["Profil", "Profile"], wishlist: ["Favoriler", "Wishlist"], cart: ["Sepet", "Cart"],
  menu: ["Menü", "Menu"], close: ["Kapat", "Close"], home: ["Ana sayfa", "Home"], catalog: ["Katalog", "Catalogue"],
  all: ["Tümü", "All"], allProducts: ["Tüm ürünler", "All products"], newIn: ["Yeni gelenler", "New in"],
  best: ["Çok satanlar", "Best sellers"], sale: ["İndirim", "Sale"], language: ["Dil", "Language"], currency: ["Para birimi", "Currency"],
  skip: ["İçeriğe geç", "Skip to content"],
  womenTitle: ["Kadın deri giyim", "Women's leather"], menTitle: ["Erkek deri giyim", "Men's leather"], suedeTitle: ["Süet koleksiyonu", "Suede collection"],
  promo: ["Türkiye'nin dört bir yanına ücretsiz ve sigortalı kargo", "Free insured shipping across Türkiye"],
  toCatalog: ["Kataloğa git", "To the catalogue"], view: ["İncele", "View"], viewAll: ["Tümünü gör", "View all"], discover: ["Keşfet", "Discover"],
  h1a: ["Kadın koleksiyonu", "The women's collection"], h1b: ["Hakiki deri ceket ve palto", "Genuine leather jackets and coats"],
  h2a: ["Sezonun süetleri", "Suede of the season"], h2b: ["Taba, konyak, haki", "Tan, cognac, khaki"],
  h3a: ["Erkek koleksiyonu", "The men's collection"], h3b: ["Bomber, gömlek ve eskitme deri", "Bombers, shirts and distressed leather"],
  h4a: ["35 yıllık ustalık", "35 years of craft"], h4b: ["1989'dan bu yana", "Since 1989"], ourStory: ["Hikâyemiz", "Our story"],
  slide: ["Slayt", "Slide"], trends: ["Trendler", "Trends"], prev: ["Önceki", "Previous"], next: ["Sonraki", "Next"],
  shopTrend: ["Ürünü gör", "Shop the piece"], categories: ["Kategoriler", "Categories"],
  tr1: ["Süet biker", "Suede biker"], tr2: ["Kruvaze blazer", "Double-breasted"], tr3: ["Püskül", "Fringe"], tr4: ["Süet trençkot", "Suede trench"],
  tr5: ["Örgü deri", "Woven leather"], tr6: ["Şehir parkası", "City parka"], tr7: ["Pelerin", "The cape"], tr8: ["Buz mavisi", "Ice blue"],
  tr9: ["Kroko doku", "Croc texture"], tr10: ["Eskitme deri", "Distressed leather"], tr11: ["Büyük yaka", "Oversized collar"], tr12: ["Yılan desen", "Snake print"],
  v1a: ["Bordo tonları", "Shades of burgundy"], v1b: ["Sezonun en derin rengi", "The deepest colour of the season"],
  b1a: ["Her dikişte bir hikâye", "A story in every stitch"], b1b: ["Her üründe bir iz", "A mark on every piece"],
  v2a: ["Bomber zamanı", "Bomber season"], v2b: ["Süet, örgü ve düz deri", "Suede, woven and plain leather"],
  b2a: ["Palto ve parka", "Coats and parkas"], b2b: ["Soğuk günler için uzun kesimler", "Longer cuts for colder days"],
  c1a: ["Yeni gelen parça", "New arrival"], season: ["Kış'26", "Winter'26"],
  subTitle: ["Yeni koleksiyondan ilk siz haberdar olun", "Be first to hear about new collections"], email: ["E-posta", "Email"], subscribe: ["Abone ol", "Subscribe"],
  subDemo: ["Demo mağaza: bülten kaydı henüz gönderilmiyor", "Demo store: sign-ups are not sent yet"],
  fShop: ["Alışveriş", "Shop"], fHelp: ["Yardım", "Help"], fCompany: ["Kurumsal", "Company"], fAccount: ["Hesabım", "My account"], fPrefs: ["Tercihler", "Preferences"],
  shipping: ["Kargo ve teslimat", "Shipping"], returns: ["İade ve değişim", "Returns"], sizes: ["Beden tablosu", "Size guide"], care: ["Deri bakımı", "Leather care"],
  rights: ["© 2026 UNDO. Tüm hakları saklıdır", "© 2026 UNDO. All rights reserved"], orders: ["Siparişlerim", "My orders"],
  filters: ["Filtreler", "Filters"], size: ["Beden", "Size"], colour: ["Renk", "Colour"], priceL: ["Fiyat", "Price"], material: ["Malzeme", "Material"], section: ["Bölüm", "Section"],
  featured: ["Öne çıkanlar", "Featured"], newest: ["Önce yeniler", "Newest first"], cheap: ["Fiyat artan", "Price: low to high"], dear: ["Fiyat azalan", "Price: high to low"], sort: ["Sıralama", "Sort"],
  clear: ["Temizle", "Clear"], show: ["Göster", "Show"], min: ["En az", "Min"], max: ["En çok", "Max"], onlySale: ["Yalnızca indirimdekiler", "Sale only"],
  noneFound: ["Ürün bulunamadı", "No products found"], noneHint: ["Filtreleri değiştirmeyi deneyin", "Try changing the filters"], resultsFor: ["Arama", "Search"],
  popular: ["Popüler aramalar", "Popular searches"], allResults: ["Tüm sonuçlar", "All results"],
  addWish: ["Favorilere ekle", "Add to wishlist"], remWish: ["Favorilerden çıkar", "Remove from wishlist"],
  addCart: ["Sepete ekle", "Add to cart"], chooseSize: ["Beden seçin", "Choose a size"], buyNow: ["Hemen al", "Buy now"], freeShip: ["Ücretsiz kargo", "Free shipping"],
  added: ["Sepete eklendi", "Added to cart"], goCart: ["Sepete git", "Go to cart"], discount: ["İndirim", "Discount"],
  dispatch: ["Kargoya veriliş", "Dispatch"], dispatchV: ["1–3 iş günü", "1–3 working days"], delivery: ["Teslimat", "Delivery"], free: ["Ücretsiz", "Free"],
  returnV: ["14 gün", "14 days"], warranty: ["Garanti", "Warranty"], warrantyV: ["2 yıl", "2 years"],
  aboutItem: ["Ürün hakkında", "About"], specs: ["Özellikler", "Details"], art: ["Ürün kodu", "Item code"], kind: ["Tür", "Type"], lining: ["Astar", "Lining"], lined: ["Astarlı", "Lined"], making: ["Üretim", "Made"], byHand: ["El işçiliği", "By hand"],
  fit: ["Kalıp", "Fit"], related: ["Bunları da beğenebilirsiniz", "You may also like"], viewed: ["Son baktıklarınız", "Recently viewed"],
  signInfo: ["Profil oluşturun", "Create a profile"], signInfo2: ["ve siparişlerinizi tek yerde görün", "and keep your orders in one place"],
  cm: ["Ölçüler santimetredir, ürün düz zemine serilerek alınır.", "Measurements are in centimetres, taken with the garment laid flat."],
  cartEmpty: ["Sepetiniz boş", "Your cart is empty"], wishEmpty: ["Favori listeniz boş", "Your wishlist is empty"], remove: ["Kaldır", "Remove"], less: ["Azalt", "Decrease"], more: ["Arttır", "Increase"],
  summary: ["Sipariş özeti", "Order summary"], subtotal: ["Ürünler", "Items"], ship: ["Kargo", "Shipping"], total: ["Toplam", "Total"], checkout: ["Ödemeye geç", "Checkout"], qty: ["adet", "pcs"],
  payment: ["Ödeme", "Payment"], contact: ["İletişim bilgileri", "Contact details"], fname: ["Ad", "First name"], lname: ["Soyad", "Last name"], phone: ["Telefon", "Phone"],
  address: ["Teslimat adresi", "Delivery address"], street: ["Adres", "Address"], city: ["Şehir", "City"], district: ["İlçe", "District"],
  card: ["Kredi / banka kartı", "Credit / debit card"], bank: ["Havale / EFT", "Bank transfer"], cod: ["Kapıda ödeme", "Cash on delivery"],
  demoPay: ["Bu bir demo mağazasıdır. Ödeme alınmaz, kart bilgisi istenmez; girdikleriniz yalnızca bu tarayıcıda saklanır.", "This is a demo store. No payment is taken and no card details are requested; what you enter stays in this browser."],
  place: ["Siparişi tamamla", "Place order"], thanks: ["Demo siparişiniz oluşturuldu", "Your demo order is placed"], orderNo: ["Sipariş no", "Order no"],
  demoDone: ["Bu bir denemedir: ödeme alınmadı, ürün gönderilmeyecek.", "This is a trial: no payment was taken and nothing will be shipped."],
  save: ["Kaydet", "Save"], saved: ["Profil kaydedildi", "Profile saved"], signOut: ["Profili sil", "Delete profile"], noOrders: ["Henüz siparişiniz yok", "You have no orders yet"],
  profDemo: ["Profil yalnızca bu tarayıcıda saklanır. Şifre istenmez.", "Your profile is stored in this browser only. No password is needed."],
  notFound: ["Ürün bulunamadı", "Product not found"],
};
const t = k => STR[k][LANG === "tr" ? 0 : 1];
const L = o => o[LANG];
const countText = n => LANG === "tr" ? `${n} ürün` : `${n} ${n === 1 ? "product" : "products"}`;
const setPref = (k, v) => { write(k, v); location.reload(); };
