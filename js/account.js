/* Demo Account — 3-Role Switcher (Shopper, Business/Cookery, Farmer) via localStorage */

function reorderItems(orderIndex) {
  try {
    const orders = nwfGet(ORDERS_KEY, []);
    const order = orders[orderIndex];
    if (!order || !order.items) return;
    saveCart(order.items);
    showToast(`Reloaded ${order.id} into your basket!`);
    window.location.href = nwfBuildUrl("checkout.html");
  } catch {
    showToast("Could not reload order.");
  }
}

function deleteCustomProduct(id) {
  const updated = getCustomProducts().filter((p) => p.id !== id);
  nwfSet(CUSTOM_PRODUCTS_KEY, updated);
  if (typeof window.renderFarmerListings === "function") window.renderFarmerListings();
  showToast("Listing removed from Shop.");
}

function compressImageToDataURL(file, maxWidth = 600) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".role-tab");
  const panels = document.querySelectorAll(".role-panel");
  const shopperArea = document.getElementById("shopper-default-area");
  const ordersList = document.getElementById("order-history-list");
  const cookeryBundleBtn = document.getElementById("add-cookery-bundle");
  const farmerForm = document.getElementById("farmer-listing-form");
  const farmerListingsEl = document.getElementById("farmer-listings-list");
  const photoInput = document.getElementById("fp-photo");
  const photoPreview = document.getElementById("fp-photo-preview");

  let uploadedPhotoDataURL = "";

  function activateRole(role) {
    setActiveRole(role);
    tabs.forEach((t) => t.classList.toggle("active", t.dataset.role === role));
    panels.forEach((p) => p.classList.toggle("active", p.id === `panel-${role}`));
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activateRole(tab.dataset.role);
      showToast(`Switched to ${tab.textContent.trim()} mode`);
    });
  });

  activateRole(getActiveRole());

  // 1. Shopper: Saved Area & Order History
  if (shopperArea) {
    shopperArea.value = nwfGet(AREA_KEY, "Lumley");
    shopperArea.addEventListener("change", (e) => {
      nwfSet(AREA_KEY, e.target.value);
      showToast(`Default Freetown area set to ${e.target.value}`);
    });
  }

  if (ordersList) {
    const orders = nwfGet(ORDERS_KEY, []);
    if (orders.length === 0) {
      ordersList.innerHTML = `<p style="color: var(--muted);">No orders placed yet. Place an order on Checkout to see it saved here.</p>`;
    } else {
      ordersList.innerHTML = orders.map((o, idx) => `
        <div class="order-row">
          <div>
            <strong>${o.id}</strong> • ${o.area}<br>
            <span style="font-size: 0.85rem; color: var(--muted);">${o.date} • ${o.payment} • <strong>NLe ${o.total}</strong></span>
          </div>
          <button class="btn btn-secondary" type="button" onclick="reorderItems(${idx})">Reorder</button>
        </div>
      `).join("");
    }
  }

  // 2. Business / Cookery: 1-Click Wholesale Bundle
  if (cookeryBundleBtn) {
    cookeryBundleBtn.addEventListener("click", () => {
      setActiveRole("business");
      activateRole("business");
      const bundle = [
        { id: 1, qty: 5 },
        { id: 4, qty: 5 },
        { id: 8, qty: 2 }
      ];
      saveCart(bundle);
      showToast("Cookery Bulk Bundle added (10% bulk discount active)!");
      window.location.href = nwfBuildUrl("checkout.html");
    });
  }

  // 3. Farmer: Photo Upload Preview + List New Produce into localStorage
  if (photoInput && photoPreview) {
    photoInput.addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) {
        uploadedPhotoDataURL = "";
        photoPreview.style.display = "none";
        return;
      }
      try {
        uploadedPhotoDataURL = await compressImageToDataURL(file, 600);
        photoPreview.src = uploadedPhotoDataURL;
        photoPreview.style.display = "block";
      } catch {
        showToast("Could not read that image. Try a JPG or PNG file.");
        uploadedPhotoDataURL = "";
      }
    });
  }

  const categoryDefaultImg = {
    "Vegetables": "images/products/cassava-leaf.jpg",
    "Fruits": "images/products/mango.jpg",
    "Rice & Grains": "images/products/local-rice.jpg",
    "Fish": "images/products/fresh-fish.jpg"
  };

  function renderFarmerListings() {
    if (!farmerListingsEl) return;
    const custom = getCustomProducts();
    if (custom.length === 0) {
      farmerListingsEl.innerHTML = `<p style="color: var(--muted);">No custom listings yet. Use the form to post produce live to Shop.</p>`;
      return;
    }
    farmerListingsEl.innerHTML = custom.map((p) => `
      <div class="order-row">
        <div style="display:flex; align-items:center; gap:12px;">
          <img src="${p.image}" alt="${p.name}" style="width:48px; height:48px; border-radius:8px; object-fit:cover;">
          <div>
            <strong>${p.name}</strong> (${p.district})<br>
            <span style="font-size: 0.85rem; color: var(--muted);">${p.category} • NLe ${p.price} / ${p.unit}</span>
          </div>
        </div>
        <button class="remove-btn" type="button" onclick="deleteCustomProduct(${p.id})">Remove</button>
      </div>
    `).join("");
  }

  window.renderFarmerListings = renderFarmerListings;
  renderFarmerListings();

  if (farmerForm) {
    farmerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("fp-name").value.trim();
      const category = document.getElementById("fp-category").value;
      const district = document.getElementById("fp-district").value;
      const price = parseInt(document.getElementById("fp-price").value, 10);
      const unit = document.getElementById("fp-unit").value.trim() || "bundle";

      if (!name || isNaN(price) || price <= 0) {
        showToast("Please enter a valid produce name and price.");
        return;
      }

      const custom = getCustomProducts();
      custom.push({
        id: Date.now(),
        name,
        category,
        district,
        farmer: "Salone Partner Farmer",
        price,
        unit,
        image: uploadedPhotoDataURL || categoryDefaultImg[category] || "images/products/cassava-leaf.jpg",
        featured: false,
        custom: true
      });
      nwfSet(CUSTOM_PRODUCTS_KEY, custom);
      farmerForm.reset();
      uploadedPhotoDataURL = "";
      if (photoPreview) photoPreview.style.display = "none";
      renderFarmerListings();
      showToast(`${name} is now live on Shop Produce!`);
    });
  }
});
