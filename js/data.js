/* Cross-Page Storage Helper (localStorage on http/GitHub Pages + URL #nwf= state on file://) */
const _NWF_MEM = (function () {
  try {
    const h = window.location.hash || "";
    const idx = h.indexOf("nwf=");
    if (idx !== -1) {
      const raw = h.slice(idx + 4).split("&")[0];
      return JSON.parse(decodeURIComponent(raw)) || {};
    }
  } catch {}
  return {};
})();

function nwfGet(key, fallback = null) {
  if (Object.prototype.hasOwnProperty.call(_NWF_MEM, key)) {
    return _NWF_MEM[key];
  }
  try {
    const raw = localStorage.getItem(key);
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      _NWF_MEM[key] = parsed;
      return parsed;
    }
  } catch {}
  return fallback;
}

function nwfSet(key, value) {
  _NWF_MEM[key] = value;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function nwfBuildUrl(href) {
  if (window.location.protocol !== "file:") return href;
  try {
    const clean = href.split("#")[0];
    const encoded = encodeURIComponent(JSON.stringify(_NWF_MEM));
    return clean + "#nwf=" + encoded;
  } catch {
    return href;
  }
}

/* Na We Farm — Expanded Catalog (19 Items), 8 Salone Farmers, Delivery Areas & Role Helpers */

const ROLE_KEY = "nawefarm_role_v1";
const CUSTOM_PRODUCTS_KEY = "nawefarm_custom_products_v1";
const ORDERS_KEY = "nawefarm_orders_v1";

const PRODUCTS = [
  // Vegetables (8)
  { id: 1, name: "Cassava Leaf", category: "Vegetables", district: "Waterloo", farmer: "Aminata Kamara", price: 25, unit: "bunch", image: "images/products/cassava-leaf.jpg", featured: true },
  { id: 2, name: "Garden Eggs", category: "Vegetables", district: "Waterloo", farmer: "Aminata Kamara", price: 35, unit: "bowl", image: "images/products/garden-eggs.jpg", featured: false },
  { id: 3, name: "Sweet Potato Leaf", category: "Vegetables", district: "Bo", farmer: "Abu Bakarr Jalloh", price: 20, unit: "bunch", image: "images/products/sweet-potato-leaf.jpg", featured: false },
  { id: 5, name: "Okra", category: "Vegetables", district: "Bo", farmer: "Abu Bakarr Jalloh", price: 30, unit: "bowl", image: "images/products/okra.jpg", featured: true },
  { id: 6, name: "Tomatoes", category: "Vegetables", district: "Waterloo", farmer: "Sorie Bangura", price: 35, unit: "bowl", image: "images/products/tomatoes.jpg", featured: true },
  { id: 7, name: "Onions", category: "Vegetables", district: "Makeni", farmer: "Hawa Turay", price: 40, unit: "bag", image: "images/products/onions.jpg", featured: false },
  { id: 11, name: "Pepper", category: "Vegetables", district: "Bo", farmer: "Abu Bakarr Jalloh", price: 20, unit: "cup", image: "images/products/pepper.jpg", featured: false },
  { id: 12, name: "Cabbage", category: "Vegetables", district: "Waterloo", farmer: "Sorie Bangura", price: 30, unit: "head", image: "images/products/cabbage.jpg", featured: false },

  // Fruits (4)
  { id: 9, name: "Plantain", category: "Fruits", district: "Kenema", farmer: "Ibrahim Koroma", price: 55, unit: "bunch", image: "images/products/plantain.jpg", featured: true },
  { id: 13, name: "Sweet Mango", category: "Fruits", district: "Bo", farmer: "Fatmata Conteh", price: 30, unit: "basket", image: "images/products/mango.jpg", featured: false },
  { id: 14, name: "Bo Pineapple", category: "Fruits", district: "Bo", farmer: "Fatmata Conteh", price: 40, unit: "each", image: "images/products/pineapple.jpg", featured: false },
  { id: 15, name: "Ripe Pawpaw", category: "Fruits", district: "Bo", farmer: "Fatmata Conteh", price: 35, unit: "each", image: "images/products/pawpaw.jpg", featured: false },

  // Rice & Grains (4)
  { id: 8, name: "Rice (Local)", category: "Rice & Grains", district: "Makeni", farmer: "Mohamed Sesay", price: 140, unit: "5kg bag", image: "images/products/local-rice.jpg", featured: true },
  { id: 10, name: "Groundnut", category: "Rice & Grains", district: "Makeni", farmer: "Mohamed Sesay", price: 45, unit: "kg", image: "images/products/groundnut.jpg", featured: false },
  { id: 16, name: "Benniseed (Sesame)", category: "Rice & Grains", district: "Makeni", farmer: "Mohamed Sesay", price: 50, unit: "kg", image: "images/products/benniseed.jpg", featured: false },
  { id: 17, name: "Gari (Cassava Flakes)", category: "Rice & Grains", district: "Makeni", farmer: "Hawa Turay", price: 35, unit: "2kg bag", image: "images/products/gari.jpg", featured: false },

  // Fish (3)
  { id: 4, name: "Fresh Fish", category: "Fish", district: "Kenema", farmer: "Ibrahim Koroma", price: 95, unit: "kg", image: "images/products/fresh-fish.jpg", featured: true },
  { id: 18, name: "Smoked Bonga Fish", category: "Fish", district: "Kenema", farmer: "Mariama Kallon", price: 75, unit: "bundle", image: "images/products/smoked-bonga.jpg", featured: false },
  { id: 19, name: "Fresh Tilapia", category: "Fish", district: "Kenema", farmer: "Mariama Kallon", price: 85, unit: "kg", image: "images/products/tilapia.jpg", featured: false }
];

function getCustomProducts() {
  return nwfGet(CUSTOM_PRODUCTS_KEY, []);
}

function getAllProducts() {
  return [...PRODUCTS, ...getCustomProducts()];
}

function getActiveRole() {
  return nwfGet(ROLE_KEY, "shopper");
}

function setActiveRole(role) {
  nwfSet(ROLE_KEY, role);
}

const FARMERS = [
  {
    id: "aminata",
    name: "Aminata Kamara",
    district: "Waterloo",
    specialty: "Vegetables",
    crops: "Cassava Leaf, Garden Eggs",
    image: "images/farmers/aminata.jpg",
    bio: "Cultivating rich organic cassava leaf and garden eggs in Waterloo for over 15 years."
  },
  {
    id: "sorie",
    name: "Sorie Bangura",
    district: "Waterloo",
    specialty: "Vegetables",
    crops: "Tomatoes, Cabbage",
    image: "images/farmers/sorie.jpg",
    bio: "Growing vine-ripened tomatoes and crisp green cabbage on irrigated Waterloo plots for Freetown kitchens."
  },
  {
    id: "mohamed",
    name: "Mohamed Sesay",
    district: "Makeni",
    specialty: "Rice & Grains",
    crops: "Rice (Local), Groundnut, Benniseed",
    image: "images/farmers/mohamed.jpg",
    bio: "Growing parboiled local Sierra Leonean rice, groundnuts, and benniseed on family farmlands in Makeni."
  },
  {
    id: "hawa",
    name: "Hawa Turay",
    district: "Makeni",
    specialty: "Vegetables & Grains",
    crops: "Onions, Gari (Cassava Flakes)",
    image: "images/farmers/hawa.jpg",
    bio: "Producing cured red onions and golden roasted gari with women's cooperatives across Makeni."
  },
  {
    id: "fatmata",
    name: "Fatmata Conteh",
    district: "Bo",
    specialty: "Fruits",
    crops: "Mango, Bo Pineapple, Ripe Pawpaw",
    image: "images/farmers/fatmata.jpg",
    bio: "Managing thriving tropical orchards in Bo, supplying sweet mangoes, pineapples, and ripe pawpaw."
  },
  {
    id: "abu",
    name: "Abu Bakarr Jalloh",
    district: "Bo",
    specialty: "Vegetables",
    crops: "Sweet Potato Leaf, Okra, Pepper",
    image: "images/farmers/abu.jpg",
    bio: "Harvesting tender sweet potato leaf, fresh okra, and fiery Scotch bonnet pepper daily in Bo."
  },
  {
    id: "ibrahim",
    name: "Ibrahim Koroma",
    district: "Kenema",
    specialty: "Fish / Plantain",
    crops: "Fresh Fish, Plantain",
    image: "images/farmers/ibrahim.jpg",
    bio: "Combining sustainable freshwater fish ponds with lush plantain groves in Kenema for direct Freetown supply."
  },
  {
    id: "mariama",
    name: "Mariama Kallon",
    district: "Kenema",
    specialty: "Fish",
    crops: "Smoked Bonga Fish, Fresh Tilapia",
    image: "images/farmers/mariama.jpg",
    bio: "Supplying traditionally smoked bonga fish and fresh river tilapia packed cleanly for Freetown buyers."
  }
];

const DELIVERY_AREAS = {
  "Lumley": 25,
  "Aberdeen": 30,
  "Congo Town": 25,
  "Kissy": 35,
  "Waterloo": 20
};
