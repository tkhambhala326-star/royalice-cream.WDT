/**
 * Royal Ice-Cream - Box Builder page logic
 */
(function () {
  const containerOptions = [
    { id: "cone", name: "Single Cone", price: 30, desc: "Crispy waffle cone" },
    { id: "cup", name: "Cup", price: 20, desc: "Eco paper cup" },
    { id: "box-small", name: "Small Box (2 scoops)", price: 40, desc: "Takeaway box" },
    { id: "box-large", name: "Large Box (4 scoops)", price: 60, desc: "Family box" },
    { id: "tub", name: "Tub only", price: 0, desc: "For tubs from menu" },
  ];

  const availableFlavours = [
    { id: "kesar-pista", name: "Kesar Pista", price: 160 },
    { id: "belgian-dark", name: "Belgian Dark Chocolate", price: 170 },
    { id: "alphonso-mango", name: "Alphonso Mango", price: 150 },
    { id: "rose-falooda", name: "Rose Falooda", price: 165 },
    { id: "vanilla-bean", name: "Madagascar Vanilla Bean", price: 140 },
    { id: "strawberry", name: "Fresh Strawberry", price: 145 },
    { id: "butterscotch", name: "Butterscotch Crunch", price: 155 },
    { id: "pista-kulfi", name: "Pista Kulfi Scoop", price: 160 },
  ];

  let selectedContainer = null;
  let selectedFlavours = {}; // id -> qty

  function renderContainers() {
    const el = document.getElementById("container-options");
    if (!el) return;
    el.innerHTML = containerOptions
      .map(
        (c) => `
      <button type="button" class="option-card ${selectedContainer === c.id ? "selected" : ""}" data-container="${c.id}">
        <strong>${c.name}</strong>
        <span>${c.price > 0 ? "₹" + c.price : "—"} · ${c.desc}</span>
      </button>
    `
      )
      .join("");

    el.querySelectorAll("[data-container]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedContainer = btn.getAttribute("data-container");
        renderContainers();
        updateSummary();
      });
    });
  }

  function renderFlavours() {
    const el = document.getElementById("flavour-list");
    if (!el) return;
    el.innerHTML = availableFlavours
      .map((f) => {
        const qty = selectedFlavours[f.id] || 0;
        return `
        <div class="summary-item" style="border:1px solid var(--border);border-radius:10px;padding:0.75rem 1rem;margin-bottom:0.5rem;">
          <div>
            <strong>${f.name}</strong>
            <div style="font-size:0.85rem;color:var(--text-muted)">₹${f.price} each</div>
          </div>
          <div class="qty-control">
            <button type="button" class="qty-btn" data-dec="${f.id}" aria-label="Decrease">−</button>
            <span class="qty-value">${qty}</span>
            <button type="button" class="qty-btn" data-inc="${f.id}" aria-label="Increase">+</button>
          </div>
        </div>
      `;
      })
      .join("");

    el.querySelectorAll("[data-inc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-inc");
        selectedFlavours[id] = (selectedFlavours[id] || 0) + 1;
        renderFlavours();
        updateSummary();
      });
    });

    el.querySelectorAll("[data-dec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-dec");
        if (selectedFlavours[id] > 0) {
          selectedFlavours[id]--;
          if (selectedFlavours[id] === 0) delete selectedFlavours[id];
          renderFlavours();
          updateSummary();
        }
      });
    });
  }

  function updateSummary() {
    const listEl = document.getElementById("summary-list");
    const totalEl = document.getElementById("summary-total");
    const submitBtn = document.getElementById("submit-order");
    if (!listEl || !totalEl) return;

    let total = 0;
    let html = "";

    if (selectedContainer) {
      const c = containerOptions.find((x) => x.id === selectedContainer);
      if (c && c.price > 0) {
        html += `<div class="summary-item"><span>${c.name}</span><span>₹${c.price}</span></div>`;
        total += c.price;
      } else if (c) {
        html += `<div class="summary-item"><span>${c.name}</span><span>—</span></div>`;
      }
    }

    Object.entries(selectedFlavours).forEach(([id, qty]) => {
      if (qty <= 0) return;
      const f = availableFlavours.find((x) => x.id === id);
      if (f) {
        const line = f.price * qty;
        total += line;
        html += `<div class="summary-item"><span>${f.name} × ${qty}</span><span>₹${line}</span></div>`;
      }
    });

    // Also show items already in the shared box
    if (window.RoyalBox) {
      const boxItems = window.RoyalBox.get();
      boxItems.forEach((item) => {
        const line = item.price * item.qty;
        total += line;
        html += `<div class="summary-item"><span>${item.name} × ${item.qty} <small>(from menu)</small></span><span>₹${line}</span></div>`;
      });
    }

    if (!html) {
      html = `<div class="empty-state" style="padding:1rem 0">Add a container and flavours to see your total.</div>`;
    }

    listEl.innerHTML = html;
    totalEl.innerHTML = `<span>Total</span><span>₹${total}</span>`;

    if (submitBtn) {
      submitBtn.disabled = total === 0 && Object.keys(selectedFlavours).length === 0;
    }
  }

  function submitOrder() {
    const msg = document.getElementById("order-confirm");
    const total = document.getElementById("summary-total")?.textContent || "";
    if (msg) {
      msg.textContent = `Thank you! Your sample order has been noted. ${total}. Our team will contact you shortly. (This is a demo – no real payment was taken.)`;
      msg.classList.add("show");
    }

    // Optionally clear local builder state but keep menu box
    selectedFlavours = {};
    selectedContainer = null;
    renderContainers();
    renderFlavours();
    updateSummary();

    // Clear the shared box after "order"
    if (window.RoyalBox) {
      window.RoyalBox.clear();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("container-options")) return;
    renderContainers();
    renderFlavours();
    updateSummary();

    const submitBtn = document.getElementById("submit-order");
    if (submitBtn) {
      submitBtn.addEventListener("click", submitOrder);
    }

    // Refresh summary when box changes from other pages
    window.addEventListener("box-updated", updateSummary);
  });
})();
