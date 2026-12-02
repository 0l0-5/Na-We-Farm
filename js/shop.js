/* Shop Produce — Live Search + Category & District Filter (including Farmer Listings) */

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("shop-grid");
  const searchInput = document.getElementById("shop-search");
  const districtSelect = document.getElementById("district-filter");
  const categoryBtns = document.querySelectorAll(".pill-btn");

  if (!grid) return;

  let activeCategory = "All";

  const params = new URLSearchParams(window.location.search);
  const urlDistrict = params.get("district");
  if (urlDistrict && districtSelect) {
    districtSelect.value = urlDistrict;
  }

  function renderProducts() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const district = districtSelect ? districtSelect.value : "All";

    const filtered = getAllProducts().filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const matchDist = district === "All" || p.district === district;
      const matchSearch =
        p.name.toLowerCase().includes(query) ||
        p.district.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query);
      return matchCat && matchDist && matchSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;">
        <h3>No produce matched your search</h3>
        <p>Try clearing your filters or searching for Cassava Leaf, Okra, Rice, or Fish.</p>
      </div>`;
      return;
    }

    grid.innerHTML = filtered.map(createProductCardHTML).join("");
  }

  categoryBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      categoryBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      renderProducts();
    });
  });

  if (searchInput) searchInput.addEventListener("input", renderProducts);
  if (districtSelect) districtSelect.addEventListener("change", renderProducts);

  renderProducts();
});
