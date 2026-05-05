// ============================================
// NEXASHOP — Cart State (in-memory)
// ============================================
const cart = {
  items: [],

  add(product, qty = 1) {
    const existing = this.items.find(i => i.product.id === product.id);
    if (existing) {
      existing.quantity = Math.min(existing.quantity + qty, product.stock || 99);
    } else {
      this.items.push({ product, quantity: qty });
    }
    this._notify();
  },

  remove(productId) {
    this.items = this.items.filter(i => i.product.id !== productId);
    this._notify();
  },

  updateQty(productId, qty) {
    const item = this.items.find(i => i.product.id === productId);
    if (!item) return;
    if (qty <= 0) { this.remove(productId); return; }
    item.quantity = qty;
    this._notify();
  },

  clear() { this.items = []; this._notify(); },

  total() {
    return this.items.reduce((sum, i) => sum + parseFloat(i.product.price) * i.quantity, 0);
  },

  count() {
    return this.items.reduce((sum, i) => sum + i.quantity, 0);
  },

  _notify() {
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = this.count();
      el.style.display = this.count() > 0 ? 'flex' : 'none';
    });
    window.dispatchEvent(new CustomEvent('cart:updated'));
  }
};
