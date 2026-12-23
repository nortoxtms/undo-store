/* Tarayıcıda saklanan durum: sepet, favoriler, son bakılanlar, profil, siparişler */
const Store = {
  get cart() { return read("undo2_cart", []).filter(l => productById(l.id)); },
  set cart(v) { write("undo2_cart", v); document.dispatchEvent(new Event("store")); },
  get wish() { return read("undo2_wish", []).filter(productById); },
  set wish(v) { write("undo2_wish", v); document.dispatchEvent(new Event("store")); },
  get viewed() { return read("undo2_viewed", []).filter(productById); },
  get user() { return read("undo2_user", null); },
  set user(v) { write("undo2_user", v); },
  get orders() { return read("undo2_orders", []); },
  set orders(v) { write("undo2_orders", v); },

  add(id, size) {
    const c = this.cart, line = c.find(l => l.id === id && l.size === size);
    if (line) line.qty = Math.min(99, line.qty + 1); else c.push({ id, size, qty: 1 });
    this.cart = c;
  },
  setQty(id, size, qty) {
    this.cart = this.cart.map(l => l.id === id && l.size === size ? { ...l, qty: Math.min(99, qty) } : l).filter(l => l.qty > 0);
  },
  toggleWish(id) {
    const w = this.wish, on = !w.includes(id);
    this.wish = on ? [id, ...w] : w.filter(x => x !== id);
    return on;
  },
  see(id) { write("undo2_viewed", [id, ...this.viewed.filter(x => x !== id)].slice(0, 8)); },
  get count() { return this.cart.reduce((n, l) => n + l.qty, 0); },
  /* İndirimsiz tutar ve ödenecek tutar, seçili para biriminde */
  totals() {
    return this.cart.reduce((s, l) => {
      const p = productById(l.id);
      s.full += priceIn(p.old || p.price) * l.qty; s.pay += priceIn(p.price) * l.qty;
      return s;
    }, { full: 0, pay: 0 });
  },
};
