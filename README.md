# UNDO mağaza

Hakiki deri giyim markası UNDO için çevrim içi mağaza ön yüzü. Düz HTML, CSS ve JavaScript: derleme adımı ve bağımlılık yok.

## Çalıştırma

```bash
python -m http.server 8010
```

Ardından <http://localhost:8010> adresini açın. Herhangi bir statik barındırmada olduğu gibi yayınlanabilir.

## Yapı

| Yol | İçerik |
|---|---|
| `js/data.js` | Ürünler, renkler, türler, ölçü tabloları (Türkçe ve İngilizce) |
| `js/i18n.js` | Arayüz metinleri, dil, para birimi ve kurlar |
| `js/store.js` | Sepet, favoriler, profil ve siparişler (`localStorage`) |
| `js/ui.js` | Header, menü, arama, footer, ürün kartı |
| `js/info-text.js` | Kargo ve iade metinleri |
| `js/pages/` | Her sayfanın kendi kodu |
| `css/style.css` | Tüm stiller; renkler en üstte `:root` içinde |
| `assets/products/` | Ürün fotoğrafları: `<ürün-id>-<açı>.webp` |

## Ürün eklemek

`js/data.js` içindeki `PRODUCTS` listesine bir satır ekleyin ve `views` alanındaki her açı için `assets/products/` klasörüne görsel koyun. Fiyatlar TL girilir; dolar ve sterlin karşılıkları `js/i18n.js` içindeki kurla hesaplanır.

## Demo olan kısımlar

- Ödeme alınmaz, kart bilgisi istenmez. Siparişler ve profil yalnızca tarayıcıda saklanır.
- Bülten formu bir yere kayıt göndermez.
- Fiyatlar ve beden ölçüleri temsilîdir.
