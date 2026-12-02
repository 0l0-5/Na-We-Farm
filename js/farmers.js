/* Our Farmers — Live Search + District Filter JS */

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("farmers-grid");
  const searchInput = document.getElementById("farmer-search");
  const filterBtns = document.querySelectorAll(".filter-pill");
  if (!grid) return;

  let activeDistrict = "All";

  function renderFarmers() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();

    const list = FARMERS.filter((f) => {
      const matchDist = activeDistrict === "All" || f.district === activeDistrict;
      const matchSearch =
        f.name.toLowerCase().includes(query) ||
        f.district.toLowerCase().includes(query) ||
        f.specialty.toLowerCase().includes(query) ||
        (f.crops && f.crops.toLowerCase().includes(query));
      return matchDist && matchSearch;
    });

    if (list.length === 0) {
      grid.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 40px; background: var(--surface); border-radius: var(--radius); box-shadow: var(--shadow); color: var(--muted);">
        <h3>No farmers matched "${query}"</h3>
        <p>Try searching by district (Waterloo, Makeni, Bo, Kenema) or crop (Rice, Fish, Mango, Cassava).</p>
      </div>`;
      return;
    }

    grid.innerHTML = list.map((f) => `
      <article class="farmer-card">
        <div class="farmer-top">
          <img class="farmer-avatar" src="${f.image}" alt="${f.name} from ${f.district}" loading="lazy">
          <div>
            <div class="farmer-badges">
              <span class="badge-district">${f.district}</span>
              <span class="badge-specialty">${f.specialty}</span>
            </div>
            <h2>${f.name}</h2>
          </div>
        </div>
        <div class="farmer-crops">Grows: ${f.crops}</div>
        <p>${f.bio}</p>
        <a class="btn btn-primary" href="shop.html?district=${encodeURIComponent(f.district)}">View ${f.district} Produce →</a>
      </article>
    `).join("");
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeDistrict = btn.dataset.district;
      renderFarmers();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", renderFarmers);
  }

  renderFarmers();
});
