/**
 * Royal Ice-Cream - Menu filters, search, card style, add to box
 */
(function () {
  const flavours = [
    {
      id: "kesar-pista",
      name: "Kesar Pista",
      desc: "Saffron-infused cream with roasted pistachio crunch.",
      price: 160,
      category: "scoops",
      tags: ["best-seller", "eggless"],
    },
    {
      id: "belgian-dark",
      name: "Belgian Dark Chocolate",
      desc: "Intense 70% dark chocolate from Belgium.",
      price: 170,
      category: "scoops",
      tags: ["best-seller"],
    },
    {
      id: "alphonso-mango",
      name: "Alphonso Mango",
      desc: "Pure Alphonso pulp, no artificial flavour.",
      price: 150,
      category: "scoops",
      tags: ["eggless", "seasonal"],
    },
    {
      id: "rose-falooda",
      name: "Rose Falooda",
      desc: "Delicate rose syrup with vermicelli & basil seeds.",
      price: 165,
      category: "scoops",
      tags: ["eggless"],
    },
    {
      id: "vanilla-bean",
      name: "Madagascar Vanilla Bean",
      desc: "Real vanilla beans, rich and creamy.",
      price: 140,
      category: "scoops",
      tags: ["eggless", "nut-free"],
    },
    {
      id: "strawberry",
      name: "Fresh Strawberry",
      desc: "Hand-crushed strawberries in silky cream.",
      price: 145,
      category: "scoops",
      tags: ["eggless", "nut-free"],
    },
    {
      id: "butterscotch",
      name: "Butterscotch Crunch",
      desc: "Caramelised butterscotch with toffee bits.",
      price: 155,
      category: "scoops",
      tags: ["eggless"],
    },
    {
      id: "pista-kulfi",
      name: "Pista Kulfi Scoop",
      desc: "Traditional kulfi flavour with cardamom.",
      price: 160,
      category: "scoops",
      tags: ["eggless"],
    },
    {
      id: "sundae-royal",
      name: "Royal Sundae",
      desc: "Three scoops, hot fudge, nuts & cherry.",
      price: 320,
      category: "sundaes",
      tags: ["best-seller"],
    },
    {
      id: "sundae-mango",
      name: "Mango Cream Sundae",
      desc: "Alphonso scoops with mango coulis & cream.",
      price: 290,
      category: "sundaes",
      tags: ["eggless", "seasonal"],
    },
    {
      id: "sundae-chocolate",
      name: "Dark Chocolate Sundae",
      desc: "Belgian chocolate, brownie pieces & sauce.",
      price: 310,
      category: "sundaes",
      tags: [],
    },
    {
      id: "tub-kesar",
      name: "Kesar Pista Tub (500ml)",
      desc: "Family-size tub of our signature flavour.",
      price: 450,
      category: "tubs",
      tags: ["eggless", "best-seller"],
    },
    {
      id: "tub-chocolate",
      name: "Belgian Dark Tub (500ml)",
      desc: "Rich dark chocolate for sharing.",
      price: 480,
      category: "tubs",
      tags: ["best-seller"],
    },
    {
      id: "tub-mango",
      name: "Alphonso Mango Tub (500ml)",
      desc: "Seasonal favourite in a take-home tub.",
      price: 420,
      category: "tubs",
      tags: ["eggless", "seasonal"],
    },
    {
      id: "sorbet-mango",
      name: "Alphonso Mango Sorbet",
      desc: "Dairy-free, pure fruit sorbet.",
      price: 140,
      category: "sorbets",
      tags: ["eggless", "nut-free"],
    },
    {
      id: "sorbet-lychee",
      name: "Lychee Rose Sorbet",
      desc: "Light, floral and refreshing.",
      price: 145,
      category: "sorbets",
      tags: ["eggless", "nut-free"],
    },
    {
      id: "sorbet-pomegranate",
      name: "Pomegranate Sorbet",
      desc: "Tangy-sweet with real pomegranate.",
      price: 135,
      category: "sorbets",
      tags: ["eggless", "nut-free"],
    },
  ];

  let currentCategory = "all";
  let currentTag = "all";
  let searchQuery = "";
  let cardStyle = localStorage.getItem("royal-card-style") || "light";

  function renderCards() {
    const grid = document.getElementById("menu-grid");
    if (!grid) return;

    const filtered = flavours.filter((f) => {
      const matchCat = currentCategory === "all" || f.category === currentCategory;
      const matchTag = currentTag === "all" || f.tags.includes(currentTag);
      const matchSearch =
        !searchQuery ||
        f.name.toLowerCase().includes(searchQuery) ||
        f.desc.toLowerCase().includes(searchQuery);
      return matchCat && matchTag && matchSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state">No flavours match your filters. Try clearing search or tags.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (f) => `
      <article class="card card-${cardStyle}" data-id="${f.id}">
        <h3 class="card-title">${f.name}</h3>
        <p class="card-desc">${f.desc}</p>
        <div class="card-tags">
          ${f.tags.map((t) => `<span class="tag">${formatTag(t)}</span>`).join("")}
        </div>
        <div class="card-price">₹${f.price}</div>
        <div class="card-actions">
          <button class="btn btn-primary btn-sm" data-add="${f.id}" type="button">Add to Box</button>
        </div>
      </article>
    `
      )
      .join("");

    grid.querySelectorAll("[data-add]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-add");
        const item = flavours.find((f) => f.id === id);
        if (item && window.RoyalBox) {
          window.RoyalBox.add({
            id: item.id,
            name: item.name,
            price: item.price,
            qty: 1,
            type: item.category,
          });
          btn.textContent = "Added!";
          btn.disabled = true;
          setTimeout(() => {
            btn.textContent = "Add to Box";
            btn.disabled = false;
          }, 1200);
        }
      });
    });
  }

  function formatTag(t) {
    return t
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  }

  function setActive(group, value) {
    document.querySelectorAll(`[data-filter-group="${group}"]`).forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-value") === value);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("menu-grid")) return;

    // Category buttons
    document.querySelectorAll('[data-filter-group="category"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        currentCategory = btn.getAttribute("data-value");
        setActive("category", currentCategory);
        renderCards();
      });
    });

    // Tag buttons
    document.querySelectorAll('[data-filter-group="tag"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        currentTag = btn.getAttribute("data-value");
        setActive("tag", currentTag);
        renderCards();
      });
    });

    // Search
    const searchInput = document.getElementById("menu-search");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value.trim().toLowerCase();
        renderCards();
      });
    }

    // Card style toggle
    document.querySelectorAll("[data-card-style]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cardStyle = btn.getAttribute("data-card-style");
        localStorage.setItem("royal-card-style", cardStyle);
        document.querySelectorAll("[data-card-style]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderCards();
      });
    });

    // Set initial active card style button
    const styleBtn = document.querySelector(`[data-card-style="${cardStyle}"]`);
    if (styleBtn) styleBtn.classList.add("active");

    renderCards();
  });
})();
