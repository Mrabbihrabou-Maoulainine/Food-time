// Food Time — JS (FR) : navigation, menu, filtres, contact + MAD

const formatMAD = (n) => `${Number(n).toFixed(0)} MAD`;

const data = {
  featured: [
    { name: "Burger Poulet Croustillant", desc: "Sauce épicée, salade, frites", price: 65 },
    { name: "Bowl Végétarien", desc: "Salade fraîche + céréales + sauce", price: 52 },
    { name: "Pack Dîner", desc: "Plat + accompagnement + boisson", price: 99 }
  ],
  food: [
    { id: "f1", name: "Burger Classique", desc: "Steak haché, cheddar, cornichons", price: 60, tag: "Plat", img: "assets/images/burger.jpg" },
    { id: "f2", name: "Wrap Poulet", desc: "Poulet grillé, sauce à l’ail", price: 55, tag: "Plat", img: "assets/images/wrap.jpg" },
    { id: "f3", name: "Pizza Margherita", desc: "Tomate, mozzarella, basilic", price: 75, tag: "Plat", img: "assets/images/pizza.jpg" },
    { id: "f4", name: "Pâtes Alfredo", desc: "Sauce crémeuse, parmesan", price: 70, tag: "Plat", img: "assets/images/pasta.jpg" },
    { id: "f5", name: "Salade Grecque", desc: "Feta, olives, concombre", price: 48, tag: "Plat", img: "assets/images/salad.jpg" },
    { id: "f6", name: "Frites", desc: "Frites croustillantes", price: 25, tag: "Accompagnement", img: "assets/images/fries.jpg" }
  ],
  packs: [
    { id: "p1", name: "Pack Petit Déjeuner", desc: "Croissant + œufs + jus", price: 69, tag: "Pack", img: "assets/images/breakfast-pack.jpg" },
    { id: "p2", name: "Pack Déjeuner", desc: "Wrap + frites + boisson", price: 84, tag: "Pack", img: "assets/images/lunch-pack.jpg" },
    { id: "p3", name: "Pack Dîner", desc: "Pizza + salade + boisson", price: 99, tag: "Pack", img: "assets/images/dinner-pack.jpg" },
    { id: "p4", name: "Pack Famille", desc: "4 plats + 2 accompagnements + boissons", price: 260, tag: "Pack", img: "assets/images/family-pack.jpg" }
  ]
};

function $(sel) { return document.querySelector(sel); }
function $all(sel) { return [...document.querySelectorAll(sel)]; }

function setYear() {
  const el = $("#year");
  if (el) el.textContent = new Date().getFullYear();
}

function setupMobileNav() {
  const btn = $(".nav-toggle");
  const nav = $(".nav");
  if (!btn || !nav) return;

  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  nav.addEventListener("click", (e) => {
    if (e.target.matches("a")) {
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    }
  });
}

function renderFeatured() {
  const list = $("#featuredList");
  if (!list) return;

  list.innerHTML = data.featured.map(item => `
    <div class="card-item">
      <div>
        <strong>${item.name}</strong>
        <span class="muted">${item.desc}</span>
      </div>
      <div class="price">${formatMAD(item.price)}</div>
    </div>
  `).join("");
}

function animateCounts() {
  const counters = $all("[data-count]");
  if (!counters.length) return;

  counters.forEach(el => {
    const target = Number(el.dataset.count || 0);
    let current = 0;
    const steps = 24;
    const inc = Math.max(1, Math.floor(target / steps));

    const t = setInterval(() => {
      current += inc;
      if (current >= target) {
        el.textContent = String(target);
        clearInterval(t);
      } else {
        el.textContent = String(current);
      }
    }, 35);
  });
}

function itemCardHTML(item, type) {
  const imgSrc = item.img || "assets/images/placeholder.jpg";

  return `
    <article class="item-card" data-type="${type}">
      <img class="menu-img" src="${imgSrc}" alt="${item.name}" loading="lazy" />

      <div class="item-top">
        <span class="tag">${item.tag}</span>
        <span class="price">${formatMAD(item.price)}</span>
      </div>

      <h3>${item.name}</h3>
      <p>${item.desc}</p>

      <div class="item-actions">
        <button class="small-btn" type="button" data-add="${item.id}">Ajouter</button>
        <span class="muted">Prêt en ~15 min</span>
      </div>
    </article>
  `;
}

function renderMenu() {
  const foodGrid = $("#foodGrid");
  const packsGrid = $("#packsGrid");

  // Page menu only
  if (!foodGrid && !packsGrid) return;

  if (foodGrid) foodGrid.innerHTML = data.food.map(i => itemCardHTML(i, "food")).join("");
  if (packsGrid) packsGrid.innerHTML = data.packs.map(i => itemCardHTML(i, "packs")).join("");

  // Hide fallback texts if present
  const foodFallback = $("#foodFallback");
  const packsFallback = $("#packsFallback");
  if (foodFallback) foodFallback.style.display = "none";
  if (packsFallback) packsFallback.style.display = "none";

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;

    const id = btn.getAttribute("data-add");
    const all = [...data.food, ...data.packs];
    const found = all.find(x => x.id === id);
    if (found) alert(`Ajouté : ${found.name}`);
  });
}

function setupFilters() {
  const chips = $all(".chip");
  const searchInput = $("#searchInput");
  if (!chips.length && !searchInput) return;

  function apply() {
    const activeChip = $(".chip.active");
    const filter = activeChip ? activeChip.dataset.filter : "all";
    const query = (searchInput?.value || "").trim().toLowerCase();

    const cards = $all(".item-card");
    cards.forEach(card => {
      const type = card.dataset.type; // food / packs
      const text = card.textContent.toLowerCase();

      const matchesType = (filter === "all") || (type === filter);
      const matchesQuery = !query || text.includes(query);

      card.style.display = (matchesType && matchesQuery) ? "" : "none";
    });
  }

  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      apply();
    });
  });

  if (searchInput) searchInput.addEventListener("input", apply);
}

function setupContactForm() {
  const form = $("#contactForm");
  const note = $("#formNote");
  if (!form || !note) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = (fd.get("name") || "").toString().trim();

    note.textContent = `Merci${name ? ", " + name : ""} ! Votre message a bien été reçu (démo).`;
    form.reset();
  });
}

// init (safe on all pages)
document.addEventListener("DOMContentLoaded", () => {
  setYear();
  setupMobileNav();
  renderFeatured();
  animateCounts();
  renderMenu();
  setupFilters();
  setupContactForm();
});
