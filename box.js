/**
 * Royal Ice-Cream - Shared Box / Cart (localStorage)
 */
(function () {
  const STORAGE_KEY = "royal-icecream-box";

  window.RoyalBox = {
    get() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch {
        return [];
      }
    },

    save(items) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      this.updateBadge();
      window.dispatchEvent(new CustomEvent("box-updated"));
    },

    add(item) {
      // item: { id, name, price, qty, type? }
      const items = this.get();
      const existing = items.find((i) => i.id === item.id);
      if (existing) {
        existing.qty += item.qty || 1;
      } else {
        items.push({ ...item, qty: item.qty || 1 });
      }
      this.save(items);
      return items;
    },

    remove(id) {
      const items = this.get().filter((i) => i.id !== id);
      this.save(items);
      return items;
    },

    updateQty(id, qty) {
      const items = this.get();
      const item = items.find((i) => i.id === id);
      if (item) {
        item.qty = Math.max(0, qty);
        if (item.qty === 0) {
          return this.remove(id);
        }
        this.save(items);
      }
      return items;
    },

    clear() {
      this.save([]);
    },

    total() {
      return this.get().reduce((sum, i) => sum + i.price * i.qty, 0);
    },

    count() {
      return this.get().reduce((sum, i) => sum + i.qty, 0);
    },

    updateBadge() {
      const count = this.count();
      document.querySelectorAll("[data-box-badge]").forEach((el) => {
        el.textContent = count;
        el.style.display = count > 0 ? "flex" : "none";
      });
    },
  };

  document.addEventListener("DOMContentLoaded", () => {
    window.RoyalBox.updateBadge();
  });
})();
