const products = [
  { id: "marlow-sofa", name: "Marlow Bouclé Sofa", category: "Living room", price: 2499, stock: 3, description: "Soft curves · natural ivory", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=82" },
  { id: "sunday-chair", name: "Sunday Lounge Chair", category: "Living room", price: 899, stock: 7, description: "Solid oak · cloud linen", image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=82" },
  { id: "harper-bed", name: "Harper Upholstered Bed", category: "Bedroom", price: 1899, stock: 2, description: "Queen size · oat fabric", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=82" },
  { id: "arc-lamp", name: "Arc Floor Lamp", category: "Lighting", price: 329, stock: 9, description: "Brushed brass · warm glow", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=82" },
  { id: "linen-curtains", name: "Sunday Linen Curtains", category: "Textiles", price: 189, stock: 0, description: "Pair · natural flax", image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=800&q=82" },
  { id: "cloud-table", name: "Cloudside Side Table", category: "Living room", price: 429, stock: 5, description: "Hand-finished · pale ash", image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=800&q=82" },
  { id: "arch-mirror", name: "The Sunday Arch Mirror", category: "Decor", price: 549, stock: 1, description: "Rounded oak frame · 70 × 100 cm", image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=82" },
  { id: "woven-throw", name: "Woven Cotton Throw", category: "Textiles", price: 129, stock: 12, description: "Recycled cotton · warm sand", image: "images/woven-throw.svg" },
  { id: "nook-bedside", name: "Nook Bedside Table", category: "Bedroom", price: 379, stock: 4, description: "Solid oak · one soft-close drawer", image: "images/bedside-table.svg" },
  { id: "stoneware-vase", name: "Sculpted Stoneware Vase", category: "Decor", price: 89, stock: 0, description: "Hand-thrown · each one unique", image: "images/flower-vase.svg" },
  { id: "pendant-light", name: "Oat Pendant Light", category: "Lighting", price: 249, stock: 6, description: "Woven shade · soft ambient light", image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=82" },
  { id: "flora-rug", name: "Flora Wool Blend Rug", category: "Textiles", price: 699, stock: 0, description: "Hand-tufted · 160 × 230 cm", image: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=800&q=82" },
  { id: "wildflower-vase", name: "Wildflower Stem Vase", category: "Decor", price: 98, stock: 7, description: "Hand-finished ceramic · soft clay", image: "images/flower-vase.svg" },
  { id: "sunday-bath-towels", name: "Sunday Bath Towel Set", category: "Bathroom", price: 88, stock: 14, description: "Organic cotton · two bath, two hand towels", image: "images/bath-linens.svg" },
  { id: "waffle-hand-towels", name: "Waffle Hand Towel Pair", category: "Bathroom", price: 38, stock: 8, description: "Textured cotton · natural oat", image: "images/bath-linens.svg" },
  { id: "stone-bath-mat", name: "Stonewashed Bath Mat", category: "Bathroom", price: 64, stock: 6, description: "Thick cotton · warm limestone", image: "images/bath-linens.svg" },
  { id: "cedar-bath-shelf", name: "Cedar Bath Shelf", category: "Bathroom", price: 145, stock: 3, description: "Water-resistant oak · wall mounted", image: "images/bath-accessories.svg" },
  { id: "ceramic-soap-set", name: "Ceramic Soap & Lotion Set", category: "Bathroom", price: 54, stock: 10, description: "Two refillable stoneware bottles", image: "images/soap-set.svg" }
];

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const state = { category: "All", search: "", stockOnly: false, sort: "featured", favorites: new Set(), bag: new Map() };
const productGrid = document.querySelector("#product-grid");
const emptyState = document.querySelector("#empty-state");
const searchInput = document.querySelector("#search-input");
const bagDrawer = document.querySelector("#bag-drawer");
const drawerBackdrop = document.querySelector("#drawer-backdrop");
const toast = document.querySelector("#toast");
const themeToggle = document.querySelector("#theme-toggle");
let toastTimer;

function stockLabel(stock) {
  if (stock === 0) return { text: "Out of stock", className: "is-sold" };
  if (stock <= 2) return { text: "Low stock", className: "is-low" };
  return { text: "In stock", className: "" };
}

function productCard(product, index) {
  const badge = stockLabel(product.stock);
  const favorite = state.favorites.has(product.id);
  return `
    <article class="product-card" style="animation-delay:${Math.min(index * 35, 245)}ms">
      <div class="product-image-wrap">
        <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="stock-badge ${badge.className}">${badge.text}</span>
        <button class="favorite-button ${favorite ? "is-favorite" : ""}" type="button" data-favorite="${product.id}"
          aria-label="${favorite ? "Remove" : "Add"} ${product.name} ${favorite ? "from" : "to"} favourites" aria-pressed="${favorite}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 4.4-8.8 10-8.8 10s-8.8-5.6-8.8-10A4.5 4.5 0 0 1 12 6.4a4.5 4.5 0 0 1 8.8 2.4Z"/></svg>
        </button>
      </div>
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <div class="product-name-row"><h3 class="product-name">${product.name}</h3><span class="product-price">${currency.format(product.price)}</span></div>
        <p class="product-subline">${product.description}</p>
        <div class="product-actions">
          <button class="add-button" type="button" data-add="${product.id}" ${product.stock === 0 ? "disabled" : ""}>${product.stock === 0 ? "Currently unavailable" : "Add to bag +"}</button>
          <span class="stock-quantity">${product.stock > 0 ? `${product.stock} ready to ship` : "Join the restock list"}</span>
        </div>
      </div>
    </article>`;
}

function getVisibleProducts() {
  const query = state.search.trim().toLowerCase();
  const visible = products.filter((product) => {
    const matchesCategory = state.category === "All" || product.category === state.category;
    const matchesSearch = !query || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query);
    const matchesStock = !state.stockOnly || product.stock > 0;
    return matchesCategory && matchesSearch && matchesStock;
  });
  if (state.sort === "price-low") visible.sort((a, b) => a.price - b.price);
  if (state.sort === "price-high") visible.sort((a, b) => b.price - a.price);
  if (state.sort === "name") visible.sort((a, b) => a.name.localeCompare(b.name));
  return visible;
}

function renderProducts() {
  const visible = getVisibleProducts();
  productGrid.innerHTML = visible.map(productCard).join("");
  emptyState.hidden = visible.length > 0;
  productGrid.hidden = visible.length === 0;
  document.querySelector("#results-count").textContent = `Showing ${visible.length} ${visible.length === 1 ? "piece" : "pieces"}`;
  document.querySelector("#all-count").textContent = products.length;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function updateBag() {
  const count = [...state.bag.values()].reduce((total, item) => total + item.quantity, 0);
  document.querySelector("#bag-count").textContent = count;
  document.querySelector("#drawer-count").textContent = `(${count})`;
  const items = [...state.bag.values()];
  document.querySelector("#bag-empty").hidden = items.length > 0;
  document.querySelector("#bag-summary").hidden = items.length === 0;
  document.querySelector("#bag-items").innerHTML = items.map(({ product, quantity }) => `
    <div class="bag-item">
      <img src="${product.image}" alt="">
      <div class="bag-item-copy"><strong>${product.name}</strong><span>${quantity} × ${currency.format(product.price)}</span><span>In stock · ready to ship</span></div>
      <button class="remove-item" type="button" data-remove="${product.id}" aria-label="Remove ${product.name} from bag">Remove</button>
    </div>`).join("");
  const subtotal = items.reduce((total, item) => total + item.product.price * item.quantity, 0);
  document.querySelector("#bag-subtotal").textContent = currency.format(subtotal);
}

function setDrawerOpen(open) {
  if (!open) document.querySelector("#open-bag").focus();
  bagDrawer.classList.toggle("is-open", open);
  bagDrawer.setAttribute("aria-hidden", String(!open));
  drawerBackdrop.hidden = !open;
  document.body.classList.toggle("drawer-open", open);
  if (open) {
    requestAnimationFrame(() => drawerBackdrop.classList.add("is-open"));
    document.querySelector("#close-bag").focus();
  } else {
    drawerBackdrop.classList.remove("is-open");
  }
}

function setActiveCategory(category) {
  state.category = category;
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    const active = chip.dataset.category === category;
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-pressed", String(active));
  });
  renderProducts();
}

document.querySelector("#filter-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (button) setActiveCategory(button.dataset.category);
});

document.querySelectorAll(".category-tile").forEach((tile) => {
  tile.addEventListener("click", () => {
    setActiveCategory(tile.dataset.category);
    document.querySelector("#collection").scrollIntoView({ behavior: "smooth" });
  });
});

searchInput.addEventListener("input", () => {
  state.search = searchInput.value;
  renderProducts();
});
document.querySelector("#stock-only").addEventListener("change", (event) => {
  state.stockOnly = event.target.checked;
  renderProducts();
});
document.querySelector("#sort-select").addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderProducts();
});

productGrid.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    const id = favoriteButton.dataset.favorite;
    if (state.favorites.has(id)) state.favorites.delete(id);
    else state.favorites.add(id);
    renderProducts();
    return;
  }

  const addButton = event.target.closest("[data-add]");
  if (!addButton) return;
  const product = products.find((item) => item.id === addButton.dataset.add);
  if (!product || product.stock === 0) return;
  const existing = state.bag.get(product.id);
  if (existing && existing.quantity >= product.stock) {
    showToast(`Only ${product.stock} ${product.name} available right now.`);
    return;
  }
  state.bag.set(product.id, { product, quantity: (existing?.quantity || 0) + 1 });
  updateBag();
  showToast(`${product.name} added to your bag.`);
});

document.querySelector("#bag-items").addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove]");
  if (!removeButton) return;
  state.bag.delete(removeButton.dataset.remove);
  updateBag();
});
document.querySelector("#open-bag").addEventListener("click", () => setDrawerOpen(true));
document.querySelector("#close-bag").addEventListener("click", () => setDrawerOpen(false));
drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));
document.querySelector("#continue-shopping").addEventListener("click", () => setDrawerOpen(false));
document.querySelector("#checkout-button").addEventListener("click", () => showToast("Checkout isn’t connected yet — your bag is saved while you browse."));

document.querySelector("#clear-filters").addEventListener("click", () => {
  state.search = "";
  state.stockOnly = false;
  searchInput.value = "";
  document.querySelector("#stock-only").checked = false;
  setActiveCategory("All");
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && bagDrawer.classList.contains("is-open")) setDrawerOpen(false);
});

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeToggle.title = `Switch to ${isDark ? "light" : "dark"} mode`;
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#1d201b" : "#f7f5f0";
}

setTheme(localStorage.getItem("s-decour-theme") === "dark" ? "dark" : "light");
themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("s-decour-theme", nextTheme);
  setTheme(nextTheme);
});

renderProducts();
updateBag();
