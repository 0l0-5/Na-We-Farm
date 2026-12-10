/* Na We Farm — Global UI, Cart Badge, Dark Mode & Mobile Menu */

const CART_KEY = "nawefarm_cart_v1";
const AREA_KEY = "nawefarm_area_v1";
const THEME_KEY = "nawefarm_dark_v1";

function getCart() {
  return nwfGet(CART_KEY, []);
}

function saveCart(cart) {
  nwfSet(CART_KEY, cart);
  updateCartBadges();
}

function addToCart(productId) {
  const product = getAllProducts().find((p) => p.id === productId);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, qty: 1 });
  }
  saveCart(cart);
  showToast(`${product.name} added to basket!`);
}

function updateCartBadges() {
  const count = getCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".cart-badge").forEach((el) => {
    el.textContent = count;
  });
}

function showToast(msg) {
  let toast = document.getElementById("global-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "global-toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function createProductCardHTML(p) {
  const badge = p.custom ? "Farmer Listing" : "Fresh Today";
  return `
    <article class="product-card">
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name} from ${p.district}" loading="lazy">
        <span class="fresh-badge">${badge}</span>
      </div>
      <h3 class="product-title">${p.name}</h3>
      <p class="product-meta">${p.district} • ${p.category} (per ${p.unit})</p>
      <div class="product-bottom">
        <span class="product-price">NLe ${p.price}</span>
        <button class="add-circle-btn" type="button" aria-label="Add ${p.name} to basket" onclick="addToCart(${p.id})">+</button>
      </div>
    </article>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  // Carry state across local file:// page navigations via #nwf= hash
  if (window.location.protocol === "file:") {
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("http") || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      if (href.includes(".html")) {
        e.preventDefault();
        window.location.href = nwfBuildUrl(href);
      }
    });
  }

  updateCartBadges();

  // Bonus: Dark Mode Toggle (syncs localStorage + window.name via nwfGet/nwfSet)
  if (nwfGet(THEME_KEY, false)) {
    document.body.classList.add("dark-mode");
  }
  const themeBtn = document.getElementById("dark-mode-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const enabled = document.body.classList.toggle("dark-mode");
      nwfSet(THEME_KEY, enabled);
    });
  }

  // Mobile Hamburger Menu
  const menuBtn = document.getElementById("hamburger-btn");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      mobileNav.classList.toggle("open");
    });
  }

  // Quick Search Icon in Header
  const searchBtn = document.getElementById("header-search-btn");
  if (searchBtn) {
    searchBtn.addEventListener("click", () => {
      window.location.href = nwfBuildUrl("shop.html");
    });
  }

  // Newsletter form
  const nlForm = document.getElementById("newsletter-form");
  if (nlForm) {
    nlForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = nlForm.querySelector("input");
      if (input && input.value.trim()) {
        showToast("Subscribed to weekly Salone harvest alerts!");
        input.value = "";
      }
    });
  }
});
