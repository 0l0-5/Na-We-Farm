/* Basket & Checkout — localStorage Cart, Bulk Business Discount, Delivery Calculator & +232 Validation */

function changeQty(productId, delta) {
  const cart = getCart();
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  const updated = item.qty <= 0 ? cart.filter((i) => i.id !== productId) : cart;
  saveCart(updated);
  if (typeof window.renderCheckout === "function") window.renderCheckout();
}

function removeFromCart(productId) {
  const updated = getCart().filter((i) => i.id !== productId);
  saveCart(updated);
  if (typeof window.renderCheckout === "function") window.renderCheckout();
}

function saveOrderToHistory(order) {
  const existing = nwfGet(ORDERS_KEY, []);
  existing.unshift(order);
  nwfSet(ORDERS_KEY, existing.slice(0, 10));
}

document.addEventListener("DOMContentLoaded", () => {
  const cartListEl = document.getElementById("cart-items-list");
  const areaSelect = document.getElementById("delivery-area");
  const formAreaSelect = document.getElementById("order-area");
  const subtotalEl = document.getElementById("subtotal-val");
  const discountRowEl = document.getElementById("discount-row");
  const discountValEl = document.getElementById("discount-val");
  const feeEl = document.getElementById("delivery-fee-val");
  const totalEl = document.getElementById("grand-total-val");
  const orderForm = document.getElementById("checkout-form");
  const successBox = document.getElementById("order-success");

  if (!cartListEl) return;

  const savedArea = nwfGet(AREA_KEY, "Lumley");
  if (areaSelect) areaSelect.value = savedArea;
  if (formAreaSelect) formAreaSelect.value = savedArea;

  function syncArea(val) {
    nwfSet(AREA_KEY, val);
    if (areaSelect) areaSelect.value = val;
    if (formAreaSelect) formAreaSelect.value = val;
    renderCheckout();
  }

  if (areaSelect) areaSelect.addEventListener("change", (e) => syncArea(e.target.value));
  if (formAreaSelect) formAreaSelect.addEventListener("change", (e) => syncArea(e.target.value));

  function computeTotals(cart, area) {
    const allProds = getAllProducts();
    const isBusiness = getActiveRole() === "business";
    let subtotal = 0;
    let bulkDiscount = 0;

    cart.forEach((item) => {
      const p = allProds.find((prod) => prod.id === item.id);
      if (!p) return;
      const line = p.price * item.qty;
      subtotal += line;
      if (isBusiness && item.qty >= 5) {
        bulkDiscount += Math.round(line * 0.10);
      }
    });

    const fee = cart.length > 0 ? (DELIVERY_AREAS[area] || 25) : 0;
    const grandTotal = Math.max(0, subtotal - bulkDiscount + fee);
    return { subtotal, bulkDiscount, fee, grandTotal, isBusiness };
  }

  function renderCheckout() {
    const cart = getCart();
    const allProds = getAllProducts();

    if (cart.length === 0) {
      cartListEl.innerHTML = `<p style="color: var(--muted); padding: 16px 0;">Your basket is empty. <a href="shop.html" style="color: var(--deep-green); font-weight: 700;">Browse fresh produce →</a></p>`;
    } else {
      cartListEl.innerHTML = cart.map((item) => {
        const p = allProds.find((prod) => prod.id === item.id);
        if (!p) return "";
        const lineTotal = p.price * item.qty;
        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.name}">
            <div class="cart-item-info">
              <h3>${p.name}</h3>
              <div class="cart-item-price">NLe ${p.price} × ${item.qty} = NLe ${lineTotal}</div>
            </div>
            <div class="qty-controls">
              <button class="qty-btn" type="button" onclick="changeQty(${p.id}, -1)" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button class="qty-btn" type="button" onclick="changeQty(${p.id}, 1)" aria-label="Increase quantity">+</button>
            </div>
            <button class="remove-btn" type="button" onclick="removeFromCart(${p.id})">Remove</button>
          </div>
        `;
      }).join("");
    }

    const area = (areaSelect ? areaSelect.value : "Lumley") || "Lumley";
    const { subtotal, bulkDiscount, fee, grandTotal } = computeTotals(cart, area);

    if (subtotalEl) subtotalEl.textContent = `NLe ${subtotal}`;
    if (discountRowEl && discountValEl) {
      discountRowEl.style.display = bulkDiscount > 0 ? "flex" : "none";
      discountValEl.textContent = `-NLe ${bulkDiscount}`;
    }
    if (feeEl) feeEl.textContent = `NLe ${fee}`;
    if (totalEl) totalEl.textContent = `NLe ${grandTotal}`;
  }

  window.renderCheckout = renderCheckout;
  renderCheckout();

  function setFieldError(inputId, errId, hasError) {
    const inp = document.getElementById(inputId);
    const err = document.getElementById(errId);
    if (inp) inp.classList.toggle("error", hasError);
    if (err) err.classList.toggle("visible", hasError);
  }

  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cart = getCart();
      if (cart.length === 0) {
        showToast("Please add at least one item to your basket first.");
        return;
      }

      const nameVal = document.getElementById("order-name").value.trim();
      const phoneVal = document.getElementById("order-phone").value.trim();
      const addressVal = document.getElementById("order-address").value.trim();
      const areaVal = formAreaSelect.value;
      const paymentEl = document.querySelector('input[name="payment"]:checked');
      const paymentVal = paymentEl ? paymentEl.value : "Cash on Delivery";

      const nameErr = nameVal.length < 2;
      const phoneClean = phoneVal.replace(/\s+/g, "");
      const phoneErr = !/^\+232\d{8}$/.test(phoneClean);
      const addrErr = addressVal.length < 5;

      setFieldError("order-name", "err-name", nameErr);
      setFieldError("order-phone", "err-phone", phoneErr);
      setFieldError("order-address", "err-address", addrErr);

      if (nameErr || phoneErr || addrErr) return;

      const { grandTotal } = computeTotals(cart, areaVal);
      saveOrderToHistory({
        id: "NWF-" + Math.floor(1000 + Math.random() * 9000),
        date: new Date().toLocaleDateString(),
        area: areaVal,
        payment: paymentVal,
        total: grandTotal,
        items: cart
      });

      saveCart([]);
      renderCheckout();
      orderForm.style.display = "none";
      if (successBox) {
        successBox.innerHTML = `
          <h3>Thank you, ${nameVal}!</h3>
          <p>Your Na We Farm order (<strong>NLe ${grandTotal}</strong> via <strong>${paymentVal}</strong>) is confirmed for delivery to <strong>${addressVal}, ${areaVal}</strong>.</p>
          <p style="margin-top: 8px;">We will contact you on <strong>${phoneVal}</strong> once your fresh produce leaves the farm.</p>
          <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap; margin-top:16px;">
            <a href="https://wa.me/23299253604?text=${encodeURIComponent(`New Na We Farm Order!\nName: ${nameVal}\nPhone: ${phoneVal}\nArea: ${areaVal}\nAddress: ${addressVal}\nPayment: ${paymentVal}\nTotal: NLe ${grandTotal}`)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Send Order on WhatsApp</a>
            <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
            <a href="account.html" class="btn btn-secondary">View Order History</a>
          </div>
        `;
        successBox.classList.add("visible");
      }
    });
  }
});
