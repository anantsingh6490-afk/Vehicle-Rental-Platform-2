const STORAGE_KEY = "roamfleet_flat_v2";

const DEFAULT_DATA = {
  user: {
    name: "Guest Renter",
    email: "",
    license: "",
    role: "Customer",
    signedIn: false
  },
  darkMode: false,
  selectedCategory: "all",
  rentalDays: 3,
  wishlistIds: [1, 2],
  compareIds: [1, 3],
  vehicles: [
    {
      id: 1,
      name: "Toyota Corolla Hybrid",
      category: "Car",
      price: 54,
      deposit: 150,
      transmission: "Automatic",
      fuel: "Hybrid",
      seats: 5,
      mileage: "300 km/day",
      hub: "Downtown Hub",
      status: "Available",
      rating: 4.9,
      reviewsCount: 42,
      features: ["Apple CarPlay", "Adaptive Cruise", "Rear Camera", "Dual-Zone Climate"],
      latestReview: "Spotless cabin and averaged 24 km/l across our coastal run.",
      image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: 2,
      name: "Royal Enfield Himalayan 450",
      category: "Bike",
      price: 38,
      deposit: 100,
      transmission: "Manual",
      fuel: "Petrol",
      seats: 2,
      mileage: "250 km/day",
      hub: "North Campus Station",
      status: "Available",
      rating: 4.8,
      reviewsCount: 31,
      features: ["Tripper Navigation", "Switchable ABS", "2 ECE Helmets", "Phone Mount"],
      latestReview: "Torquey engine, crisp brakes, and came with two clean ECE helmets.",
      image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: 3,
      name: "Vespa Primavera 150",
      category: "Scooter",
      price: 24,
      deposit: 60,
      transmission: "Automatic",
      fuel: "Petrol",
      seats: 2,
      mileage: "Unlimited",
      hub: "Downtown Hub",
      status: "Available",
      rating: 4.7,
      reviewsCount: 58,
      features: ["Under-seat Storage", "USB Charger", "LED Headlamp", "Free Helmet"],
      latestReview: "Effortless parking downtown and super nimble in morning traffic.",
      image: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: 4,
      name: "Hyundai Tucson AWD",
      category: "Van",
      price: 82,
      deposit: 200,
      transmission: "Automatic",
      fuel: "Petrol",
      seats: 5,
      mileage: "350 km/day",
      hub: "Airport Terminal 2",
      status: "Available",
      rating: 4.9,
      reviewsCount: 27,
      features: ["Panoramic Sunroof", "AWD Terrain Mode", "540L Boot Space", "Wireless Charging"],
      latestReview: "Terminal pickup took four minutes; huge trunk space for four suitcases.",
      image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: 5,
      name: "Ather 450X Electric",
      category: "Scooter",
      price: 22,
      deposit: 50,
      transmission: "Automatic",
      fuel: "Electric",
      seats: 2,
      mileage: "Unlimited",
      hub: "North Campus Station",
      status: "Booked",
      rating: 4.8,
      reviewsCount: 39,
      features: ["7-inch Touchscreen", "Warp Mode", "Fast Grid Access", "Reverse Assist"],
      latestReview: "Zippy Warp mode and fast-charger access included at campus stations.",
      image: "https://images.unsplash.com/photo-1619771914272-e3c1ba17ba4d?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: 6,
      name: "Mercedes Sprinter Cargo Van",
      category: "Van",
      price: 115,
      deposit: 250,
      transmission: "Automatic",
      fuel: "Diesel",
      seats: 3,
      mileage: "400 km/day",
      hub: "Airport Terminal 2",
      status: "Available",
      rating: 4.6,
      reviewsCount: 19,
      features: ["High Roof Cargo Bay", "360 Parking Sensors", "Tie-Down Rails", "Dolly Included"],
      latestReview: "High roof made apartment moving a single-trip job.",
      image: "https://images.unsplash.com/photo-1566008885218-90abf9200ddb?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: 7,
      name: "BMW 330i M Sport",
      category: "Car",
      price: 110,
      deposit: 300,
      transmission: "Automatic",
      fuel: "Petrol",
      seats: 5,
      mileage: "300 km/day",
      hub: "Airport Terminal 2",
      status: "Available",
      rating: 4.9,
      reviewsCount: 24,
      features: ["Harman Kardon Audio", "Sport Seats", "Ambient Lighting", "Keyless Entry"],
      latestReview: "Smooth highway cruiser with sharp handling and spotless leather interior.",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: 8,
      name: "Yamaha MT-03 Streetfighter",
      category: "Bike",
      price: 44,
      deposit: 120,
      transmission: "Manual",
      fuel: "Petrol",
      seats: 2,
      mileage: "250 km/day",
      hub: "Downtown Hub",
      status: "Available",
      rating: 4.8,
      reviewsCount: 18,
      features: ["Twin-Cylinder 321cc", "Dual-Channel ABS", "USD Forks", "Digital Cluster"],
      latestReview: "Lightweight, agile, and super fun for evening city rides.",
      image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=80"
    }
  ],
  bookings: [
    {
      id: "BK-8402",
      vehicleId: 5,
      vehicleName: "Ather 450X Electric",
      hub: "North Campus Station",
      pickupDate: "2026-12-04",
      returnDate: "2026-12-07",
      days: 3,
      totalPaid: 76,
      paymentMethod: "UPI / Instant Wallet",
      renterName: "Anant Singh",
      stage: 2,
      reviewed: false
    },
    {
      id: "BK-8319",
      vehicleId: 1,
      vehicleName: "Toyota Corolla Hybrid",
      hub: "Downtown Hub",
      pickupDate: "2026-11-22",
      returnDate: "2026-11-24",
      days: 2,
      totalPaid: 118,
      paymentMethod: "Visa •••• 4821",
      renterName: "Anant Singh",
      stage: 3,
      reviewed: true
    }
  ],
  requests: [
    {
      id: "REQ-104",
      customer: "Maya Lin",
      vehicle: "Toyota Corolla Hybrid",
      note: "Requesting child booster seat & 1-hour early pickup at Downtown Hub",
      status: "Pending"
    },
    {
      id: "REQ-105",
      customer: "Devon Brooks",
      vehicle: "Royal Enfield Himalayan 450",
      note: "Add touring saddlebags for 4-day mountain trip",
      status: "Pending"
    }
  ],
  maintenance: [
    { vehicle: "Toyota Corolla Hybrid", note: "15,000 km hybrid battery & tire alignment check", date: "2026-12-12" },
    { vehicle: "Vespa Primavera 150", note: "Front brake pad replacement & CVT inspection", date: "2026-12-15" }
  ],
  notifications: [
    { text: "Active rental BK-8402 (Ather 450X) is due back Dec 7 at 18:00.", unread: true },
    { text: "Promo codes ROAM10 (10% off) & FIRST20 (20% off) are active!", unread: true },
    { text: "Maintenance reminder: Corolla Hybrid service scheduled Dec 12.", unread: true }
  ]
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return structuredClone(DEFAULT_DATA);
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

const STAGES = ["Confirmed", "Vehicle Prepped", "Active Trip", "Returned"];

document.addEventListener("DOMContentLoaded", () => {
  const today = new Date();
  const threeDays = new Date(today);
  threeDays.setDate(today.getDate() + 3);

  document.getElementById("pickup-date").value = today.toISOString().split("T")[0];
  document.getElementById("return-date").value = threeDays.toISOString().split("T")[0];
  document.getElementById("maint-date").value = threeDays.toISOString().split("T")[0];

  if (state.darkMode) {
    document.body.classList.add("dark");
    document.getElementById("theme-btn").textContent = "☀️";
  }

  if (state.user.signedIn) {
    document.getElementById("auth-btn").textContent = `${state.user.name} (${state.user.role})`;
  }

  renderAll();
});

function renderAll() {
  saveState();
  renderFleet();
  renderCompare();
  renderTrips();
  renderAdmin();
  renderNotifications();
  document.getElementById("compare-badge").textContent = state.compareIds.length;
  document.getElementById("trips-badge").textContent = state.bookings.length;
  document.getElementById("wish-count").textContent = state.wishlistIds.length;
}

function toggleTheme() {
  state.darkMode = !state.darkMode;
  document.body.classList.toggle("dark", state.darkMode);
  document.getElementById("theme-btn").textContent = state.darkMode ? "☀️" : "🌙";
  saveState();
}

function switchView(viewName) {
  document.querySelectorAll(".view-section").forEach((sec) => sec.classList.remove("active"));
  document.getElementById(`view-${viewName}`).classList.add("active");

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
}

function handleSearch(e) {
  e.preventDefault();
  const start = new Date(document.getElementById("pickup-date").value);
  const end = new Date(document.getElementById("return-date").value);
  const diff = Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)));
  state.rentalDays = diff;
  document.getElementById("date-summary").textContent = `Showing live rates for a ${diff}-day rental`;
  renderAll();
  showToast(`Availability updated for ${diff} day(s)`);
}

function setCategory(cat) {
  state.selectedCategory = cat;
  document.querySelectorAll(".cat-pill").forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.cat === cat);
  });
  renderFleet();
}

function updatePriceLabel(val) {
  document.getElementById("price-val").textContent = val;
  renderFleet();
}

function resetFilters() {
  state.selectedCategory = "all";
  document.getElementById("pickup-city").value = "all";
  document.getElementById("search-keyword").value = "";
  document.getElementById("filter-transmission").value = "all";
  document.getElementById("filter-sort").value = "featured";
  document.getElementById("filter-status").value = "all";
  document.getElementById("filter-price").value = 200;
  document.getElementById("price-val").textContent = "200";
  document.querySelectorAll(".cat-pill").forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.cat === "all");
  });
  renderFleet();
  showToast("Filters reset");
}

function toggleWishlist(id, e) {
  if (e) e.stopPropagation();
  const idx = state.wishlistIds.indexOf(id);
  if (idx > -1) {
    state.wishlistIds.splice(idx, 1);
    showToast("Removed from saved rides");
  } else {
    state.wishlistIds.push(id);
    showToast("Saved to your wishlist ❤️");
  }
  renderAll();
}

function renderFleet() {
  const hub = document.getElementById("pickup-city").value;
  const keyword = document.getElementById("search-keyword").value.trim().toLowerCase();
  const trans = document.getElementById("filter-transmission").value;
  const sortBy = document.getElementById("filter-sort").value;
  const statusFilter = document.getElementById("filter-status").value;
  const maxPrice = Number(document.getElementById("filter-price").value);

  let filtered = state.vehicles.filter((v) => {
    if (state.selectedCategory === "Wishlist" && !state.wishlistIds.includes(v.id)) return false;
    if (state.selectedCategory !== "all" && state.selectedCategory !== "Wishlist" && v.category !== state.selectedCategory) return false;
    if (hub !== "all" && v.hub !== hub) return false;
    if (keyword && !v.name.toLowerCase().includes(keyword) && !v.fuel.toLowerCase().includes(keyword)) return false;
    if (trans !== "all" && v.transmission !== trans) return false;
    if (statusFilter === "available" && v.status !== "Available") return false;
    if (v.price > maxPrice) return false;
    return true;
  });

  if (sortBy === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") filtered.sort((a, b) => b.price - a.price);
  if (sortBy === "rating") filtered.sort((a, b) => b.rating - a.rating);

  document.getElementById("fleet-count").textContent = filtered.length;
  const grid = document.getElementById("fleet-grid");

  if (!filtered.length) {
    grid.innerHTML = `<div class="card-panel"><p>No vehicles match your current filters. Click <strong>Reset Filters</strong> to see the full fleet.</p></div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((v) => {
      const isCompared = state.compareIds.includes(v.id);
      const isSaved = state.wishlistIds.includes(v.id);
      const statusClass = v.status === "Available" ? "" : v.status === "Booked" ? "booked" : "maintenance";
      return `
        <article class="vehicle-card">
          <div class="vehicle-media" onclick="openDetailsModal(${v.id})">
            <img src="${v.image}" alt="${v.name}" />
            <span class="status-tag ${statusClass}">${v.status}</span>
            <button class="wish-btn" onclick="toggleWishlist(${v.id}, event)" title="Save Vehicle">${isSaved ? "❤️" : "🤍"}</button>
            <span class="cat-tag">${v.category}</span>
          </div>
          <div class="vehicle-body">
            <div class="vehicle-title-row">
              <h3 style="cursor:pointer;" onclick="openDetailsModal(${v.id})">${v.name}</h3>
              <span class="rating-pill">★ ${v.rating.toFixed(1)} (${v.reviewsCount})</span>
            </div>
            <p class="muted" style="font-size:0.83rem;">📍 ${v.hub}</p>
            <div class="spec-row">
              <span class="spec-chip">${v.transmission}</span>
              <span class="spec-chip">${v.fuel}</span>
              <span class="spec-chip">${v.seats} Seats</span>
              <span class="spec-chip">${v.mileage}</span>
            </div>
            <p class="review-snippet">“${v.latestReview}”</p>
            <div class="vehicle-footer">
              <div class="price-block">
                <strong>$${v.price}</strong><span class="muted">/day</span>
              </div>
              <div class="card-actions">
                <button class="btn btn-outline btn-sm" onclick="toggleCompare(${v.id})">
                  ${isCompared ? "✓ Compare" : "+ Compare"}
                </button>
                <button
                  class="btn btn-gradient btn-sm"
                  ${v.status !== "Available" ? "disabled style='opacity:0.5;cursor:not-allowed;'" : ""}
                  onclick="openBookingModal(${v.id})"
                >
                  ${v.status === "Available" ? "Book" : v.status}
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function openDetailsModal(vehicleId) {
  const v = state.vehicles.find((item) => item.id === vehicleId);
  if (!v) return;

  document.getElementById("details-modal-content").innerHTML = `
    <img src="${v.image}" alt="${v.name}" style="width:100%;height:230px;object-fit:cover;border-radius:12px;margin-bottom:14px;" />
    <span class="eyebrow">${v.category} &bull; ${v.hub}</span>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
      <h2>${v.name}</h2>
      <span class="rating-pill" style="font-size:1rem;">★ ${v.rating.toFixed(1)} (${v.reviewsCount} reviews)</span>
    </div>
    <div class="spec-row" style="margin-top:12px;">
      <span class="spec-chip">⚙️ ${v.transmission}</span>
      <span class="spec-chip">⛽ ${v.fuel}</span>
      <span class="spec-chip">💺 ${v.seats} Seats</span>
      <span class="spec-chip">🛣️ ${v.mileage}</span>
      <span class="spec-chip">🛡️ $${v.deposit} Refundable Deposit</span>
    </div>
    <h4 style="margin-top:12px;">Included Equipment &amp; Features</h4>
    <div class="spec-row">
      ${(v.features || ["24/7 Roadside Cover", "Digital Key"]).map((f) => `<span class="spec-chip">✓ ${f}</span>`).join("")}
    </div>
    <div class="summary-box">
      <strong>Latest Verified Renter Review:</strong>
      <p class="muted" style="margin-top:4px;">“${v.latestReview}”</p>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;">
      <div><strong style="font-size:1.4rem;color:var(--primary);">$${v.price}</strong><span class="muted">/day</span></div>
      <button class="btn btn-gradient" ${v.status !== "Available" ? "disabled" : ""} onclick="closeModal('details-modal'); openBookingModal(${v.id})">
        ${v.status === "Available" ? "Proceed to Instant Booking" : `Currently ${v.status}`}
      </button>
    </div>
  `;
  document.getElementById("details-modal").classList.remove("hidden");
}

function toggleCompare(id) {
  const idx = state.compareIds.indexOf(id);
  if (idx > -1) {
    state.compareIds.splice(idx, 1);
  } else {
    if (state.compareIds.length >= 3) {
      showToast("You can compare up to 3 vehicles at once.");
      return;
    }
    state.compareIds.push(id);
    showToast("Added to comparison table");
  }
  renderAll();
}

function clearCompare() {
  state.compareIds = [];
  renderAll();
}

function renderCompare() {
  const container = document.getElementById("compare-container");
  const selected = state.vehicles.filter((v) => state.compareIds.includes(v.id));

  if (!selected.length) {
    container.innerHTML = `<p class="muted">No vehicles selected yet. Click <strong>+ Compare</strong> on up to 3 vehicles in the fleet catalog.</p>`;
    return;
  }

  container.innerHTML = `
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>Specification</th>
            ${selected.map((v) => `<th>${v.name}</th>`).join("")}
          </tr>
        </thead>
        <tbody>
          <tr><td>Category</td>${selected.map((v) => `<td>${v.category}</td>`).join("")}</tr>
          <tr><td>Daily Rate</td>${selected.map((v) => `<td><strong>$${v.price}/day</strong></td>`).join("")}</tr>
          <tr><td>${state.rentalDays}-Day Estimate</td>${selected.map((v) => `<td>$${v.price * state.rentalDays}</td>`).join("")}</tr>
          <tr><td>Refundable Deposit</td>${selected.map((v) => `<td>$${v.deposit}</td>`).join("")}</tr>
          <tr><td>Transmission / Fuel</td>${selected.map((v) => `<td>${v.transmission} &bull; ${v.fuel}</td>`).join("")}</tr>
          <tr><td>Included Mileage</td>${selected.map((v) => `<td>${v.mileage}</td>`).join("")}</tr>
          <tr><td>Pickup Hub</td>${selected.map((v) => `<td>${v.hub}</td>`).join("")}</tr>
          <tr><td>Customer Rating</td>${selected.map((v) => `<td>★ ${v.rating} (${v.reviewsCount})</td>`).join("")}</tr>
          <tr>
            <td>Action</td>
            ${selected
              .map(
                (v) =>
                  `<td><button class="btn btn-gradient btn-sm" ${v.status !== "Available" ? "disabled" : ""} onclick="openBookingModal(${v.id})">Book ${v.category}</button></td>`
              )
              .join("")}
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

function openBookingModal(vehicleId) {
  const v = state.vehicles.find((item) => item.id === vehicleId);
  if (!v) return;

  const pickup = document.getElementById("pickup-date").value;
  const ret = document.getElementById("return-date").value;

  document.getElementById("booking-modal-content").innerHTML = `
    <span class="eyebrow">Instant Digital Reservation</span>
    <h3>Book ${v.name}</h3>
    <p class="muted">${v.hub} &bull; ${pickup} to ${ret} (${state.rentalDays} days)</p>

    <form id="checkout-form" onsubmit="confirmBooking(event, ${v.id})">
      <div class="two-col">
        <label class="form-label">Renter Full Name
          <input type="text" id="bk-name" value="${state.user.signedIn ? state.user.name : ""}" placeholder="Anant Singh" required />
        </label>
        <label class="form-label">Driver License Number
          <input type="text" id="bk-license" value="${state.user.license || ""}" placeholder="DL-2026-99412" required />
        </label>
      </div>

      <label class="form-label">Protection &amp; Gear Add-ons
        <select id="bk-addon" onchange="recalcCheckout(${v.price})">
          <option value="0">Standard Basic Cover ($0/day)</option>
          <option value="12">Zero-Deductible Damage Waiver (+$12/day)</option>
          <option value="6">Dual Helmets / Child Seat &amp; GPS Mount (+$6/day)</option>
        </select>
      </label>

      <div class="two-col">
        <label class="form-label">Payment Method
          <select id="bk-payment">
            <option value="Credit / Debit Card">Credit / Debit Card</option>
            <option value="UPI / Instant Bank Transfer">UPI / Instant Bank Transfer</option>
            <option value="Apple Pay / Google Pay">Apple Pay / Google Pay</option>
          </select>
        </label>
        <label class="form-label">Promo Code (ROAM10 / FIRST20)
          <input type="text" id="bk-promo" placeholder="ROAM10" oninput="recalcCheckout(${v.price})" />
        </label>
      </div>

      <div id="checkout-summary" class="summary-box"></div>
      <button type="submit" class="btn btn-gradient full-width">Confirm &amp; Pay Securely</button>
    </form>
  `;

  recalcCheckout(v.price);
  document.getElementById("booking-modal").classList.remove("hidden");
}

function getPromoDiscount(subtotal, code) {
  if (code === "ROAM10") return Math.round(subtotal * 0.1);
  if (code === "FIRST20") return Math.round(subtotal * 0.2);
  return 0;
}

function recalcCheckout(dailyPrice) {
  const addonRate = Number(document.getElementById("bk-addon").value || 0);
  const promo = (document.getElementById("bk-promo").value || "").trim().toUpperCase();
  const base = dailyPrice * state.rentalDays;
  const addons = addonRate * state.rentalDays;
  const serviceFee = 10;
  const discount = getPromoDiscount(base + addons, promo);
  const total = base + addons + serviceFee - discount;

  document.getElementById("checkout-summary").innerHTML = `
    <div class="summary-row"><span>Rental (${state.rentalDays} days &times; $${dailyPrice})</span><span>$${base}</span></div>
    <div class="summary-row"><span>Selected Add-ons</span><span>$${addons}</span></div>
    <div class="summary-row"><span>Platform &amp; Roadside Fee</span><span>$${serviceFee}</span></div>
    ${discount ? `<div class="summary-row" style="color:var(--success);font-weight:700;"><span>Promo ${promo} Applied</span><span>-$${discount}</span></div>` : ""}
    <hr class="divider" style="margin:8px 0;" />
    <div class="summary-row"><strong>Total Due Now</strong><strong style="color:var(--primary);font-size:1.1rem;">$${total}</strong></div>
  `;
}

function confirmBooking(e, vehicleId) {
  e.preventDefault();
  const v = state.vehicles.find((item) => item.id === vehicleId);
  const addonRate = Number(document.getElementById("bk-addon").value || 0);
  const promo = (document.getElementById("bk-promo").value || "").trim().toUpperCase();
  const subtotal = (v.price + addonRate) * state.rentalDays;
  const discount = getPromoDiscount(subtotal, promo);
  const totalPaid = subtotal + 10 - discount;
  const renterName = document.getElementById("bk-name").value.trim();

  v.status = "Booked";
  const bookingId = `BK-${Math.floor(1000 + Math.random() * 9000)}`;

  state.bookings.unshift({
    id: bookingId,
    vehicleId: v.id,
    vehicleName: v.name,
    hub: v.hub,
    pickupDate: document.getElementById("pickup-date").value,
    returnDate: document.getElementById("return-date").value,
    days: state.rentalDays,
    totalPaid,
    paymentMethod: document.getElementById("bk-payment").value,
    renterName,
    stage: 0,
    reviewed: false
  });

  state.notifications.unshift({
    text: `Booking ${bookingId} confirmed for ${v.name} ($${totalPaid}). Digital key ready at ${v.hub}.`,
    unread: true
  });

  closeModal("booking-modal");
  renderAll();
  switchView("trips");
  showToast(`Booking ${bookingId} confirmed!`);
}

function renderTrips() {
  const list = document.getElementById("trips-list");
  if (!state.bookings.length) {
    list.innerHTML = `<div class="card-panel"><p class="muted">No trips booked yet. Explore the fleet to reserve your first ride!</p></div>`;
    return;
  }

  list.innerHTML = state.bookings
    .map((b) => {
      const stepsHtml = STAGES.map((label, idx) => {
        const cls = idx < b.stage ? "done" : idx === b.stage ? "current" : "";
        return `<div class="step ${cls}">${idx + 1}. ${label}</div>`;
      }).join("");

      return `
        <article class="trip-card">
          <div class="trip-top">
            <div>
              <span class="eyebrow">${b.id} &bull; ${b.paymentMethod}</span>
              <h3>${b.vehicleName}</h3>
              <p class="muted">📍 ${b.hub} &bull; ${b.pickupDate} → ${b.returnDate} (${b.days} days)</p>
            </div>
            <div style="text-align:right;">
              <strong>Total Paid: $${b.totalPaid}</strong>
              <div style="margin-top:8px; display:flex; gap:8px; justify-content:flex-end; flex-wrap:wrap;">
                <button class="btn btn-outline btn-sm" onclick="openInvoiceModal('${b.id}')">🧾 Invoice</button>
                ${
                  b.stage < 3
                    ? `<button class="btn btn-outline btn-sm" onclick="advanceTripStage('${b.id}')">Next Status</button>
                       <button class="btn btn-outline btn-sm" onclick="requestExtension('${b.id}')">+1 Day</button>`
                    : !b.reviewed
                    ? `<button class="btn btn-gradient btn-sm" onclick="openReviewModal('${b.id}')">★ Write Review</button>`
                    : `<span class="spec-chip" style="color:var(--success);">✓ Reviewed</span>`
                }
              </div>
            </div>
          </div>
          <div class="tracker-steps">${stepsHtml}</div>
        </article>
      `;
    })
    .join("");
}

function openInvoiceModal(bookingId) {
  const b = state.bookings.find((item) => item.id === bookingId);
  if (!b) return;

  document.getElementById("invoice-modal-content").innerHTML = `
    <span class="eyebrow">Official Digital Receipt</span>
    <h3>Invoice ${b.id}</h3>
    <p class="muted">RoamFleet Mobility Systems &bull; Verified Contract</p>
    <div class="summary-box">
      <div class="summary-row"><span>Renter</span><strong>${b.renterName || state.user.name}</strong></div>
      <div class="summary-row"><span>Vehicle</span><strong>${b.vehicleName}</strong></div>
      <div class="summary-row"><span>Pickup Hub</span><span>${b.hub}</span></div>
      <div class="summary-row"><span>Rental Window</span><span>${b.pickupDate} → ${b.returnDate}</span></div>
      <div class="summary-row"><span>Duration</span><span>${b.days} day(s)</span></div>
      <div class="summary-row"><span>Payment Mode</span><span>${b.paymentMethod}</span></div>
      <hr class="divider" style="margin:8px 0;" />
      <div class="summary-row"><strong>Amount Settled</strong><strong style="color:var(--success);">$${b.totalPaid}.00</strong></div>
    </div>
    <button class="btn btn-gradient full-width" onclick="window.print()">Print / Save Receipt</button>
  `;
  document.getElementById("invoice-modal").classList.remove("hidden");
}

function advanceTripStage(bookingId) {
  const b = state.bookings.find((item) => item.id === bookingId);
  if (!b || b.stage >= 3) return;
  b.stage += 1;

  if (b.stage === 3) {
    const v = state.vehicles.find((veh) => veh.id === b.vehicleId);
    if (v) v.status = "Available";
    state.notifications.unshift({
      text: `Rental ${b.id} (${b.vehicleName}) marked Returned. Vehicle is back in active fleet.`,
      unread: true
    });
  }
  renderAll();
  showToast(`Trip status: ${STAGES[b.stage]}`);
}

function requestExtension(bookingId) {
  const b = state.bookings.find((item) => item.id === bookingId);
  if (!b) return;
  state.requests.unshift({
    id: `REQ-${Math.floor(200 + Math.random() * 700)}`,
    customer: b.renterName || state.user.name,
    vehicle: b.vehicleName,
    note: `24-hour rental extension requested for ${b.id}`,
    status: "Pending"
  });
  state.notifications.unshift({
    text: `Extension request submitted for ${b.id}. Provider notified.`,
    unread: true
  });
  renderAll();
  showToast("Extension request sent to fleet provider");
}

function openReviewModal(bookingId) {
  document.getElementById("review-booking-id").value = bookingId;
  document.getElementById("review-text").value = "";
  document.getElementById("review-modal").classList.remove("hidden");
}

function submitReview(e) {
  e.preventDefault();
  const bookingId = document.getElementById("review-booking-id").value;
  const rating = Number(document.getElementById("review-rating").value);
  const text = document.getElementById("review-text").value.trim();

  const b = state.bookings.find((item) => item.id === bookingId);
  if (b) {
    b.reviewed = true;
    const v = state.vehicles.find((veh) => veh.id === b.vehicleId);
    if (v) {
      v.rating = Number(((v.rating * v.reviewsCount + rating) / (v.reviewsCount + 1)).toFixed(1));
      v.reviewsCount += 1;
      v.latestReview = text;
    }
  }
  closeModal("review-modal");
  renderAll();
  showToast("Verified review published!");
}

function renderAdmin() {
  const totalRevenue = state.bookings.reduce((sum, b) => sum + b.totalPaid, 0);
  const availableCount = state.vehicles.filter((v) => v.status === "Available").length;
  const utilization = state.vehicles.length
    ? Math.round(((state.vehicles.length - availableCount) / state.vehicles.length) * 100)
    : 0;

  document.getElementById("admin-kpis").innerHTML = `
    <div class="kpi-card"><span>Total Fleet Size</span><strong>${state.vehicles.length} Rides</strong></div>
    <div class="kpi-card"><span>Ready for Pickup</span><strong>${availableCount} Available</strong></div>
    <div class="kpi-card"><span>Fleet Utilization</span><strong>${utilization}%</strong></div>
    <div class="kpi-card"><span>Total Revenue</span><strong>$${totalRevenue}</strong></div>
  `;

  document.getElementById("admin-fleet-body").innerHTML = state.vehicles
    .map(
      (v) => `
      <tr>
        <td><strong>${v.name}</strong><br><small class="muted">${v.hub}</small></td>
        <td>${v.category}</td>
        <td>$${v.price}/day</td>
        <td><strong>${v.status}</strong></td>
        <td style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn btn-outline btn-sm" onclick="cycleVehicleStatus(${v.id})">Status</button>
          <button class="btn btn-outline btn-sm" onclick="adjustPrice(${v.id})">+$5</button>
          <button class="btn btn-danger btn-sm" onclick="deleteVehicle(${v.id})">Remove</button>
        </td>
      </tr>
    `
    )
    .join("");

  document.getElementById("maint-vehicle").innerHTML = state.vehicles
    .map((v) => `<option value="${v.name}">${v.name}</option>`)
    .join("");

  document.getElementById("maint-list").innerHTML = state.maintenance
    .map((m) => `<li><span><strong>${m.vehicle}</strong> — ${m.note}</span><span class="muted">${m.date}</span></li>`)
    .join("");

  document.getElementById("provider-requests").innerHTML = state.requests
    .map(
      (r, i) => `
      <div class="request-item">
        <div>
          <strong>${r.customer}</strong> &bull; <span class="muted">${r.vehicle}</span>
          <p>${r.note}</p>
        </div>
        ${
          r.status === "Pending"
            ? `<button class="btn btn-gradient btn-sm" onclick="approveRequest(${i})">Approve</button>`
            : `<span class="spec-chip" style="color:var(--success);">Approved</span>`
        }
      </div>
    `
    )
    .join("");
}

function cycleVehicleStatus(id) {
  const v = state.vehicles.find((item) => item.id === id);
  if (!v) return;
  const order = ["Available", "Maintenance", "Booked"];
  v.status = order[(order.indexOf(v.status) + 1) % order.length];
  renderAll();
  showToast(`${v.name} set to ${v.status}`);
}

function adjustPrice(id) {
  const v = state.vehicles.find((item) => item.id === id);
  if (!v) return;
  v.price += 5;
  renderAll();
  showToast(`Updated ${v.name} rate to $${v.price}/day`);
}

function deleteVehicle(id) {
  state.vehicles = state.vehicles.filter((v) => v.id !== id);
  state.compareIds = state.compareIds.filter((cid) => cid !== id);
  state.wishlistIds = state.wishlistIds.filter((wid) => wid !== id);
  renderAll();
  showToast("Vehicle removed from fleet");
}

function approveRequest(index) {
  state.requests[index].status = "Approved";
  state.notifications.unshift({
    text: `Customer request ${state.requests[index].id} (${state.requests[index].vehicle}) approved.`,
    unread: true
  });
  renderAll();
  showToast("Request approved");
}

function addMaintenanceRecord(e) {
  e.preventDefault();
  const vehicle = document.getElementById("maint-vehicle").value;
  const note = document.getElementById("maint-note").value.trim();
  const date = document.getElementById("maint-date").value;

  state.maintenance.unshift({ vehicle, note, date });
  document.getElementById("maint-note").value = "";
  renderAll();
  showToast(`Maintenance logged for ${vehicle}`);
}

function openAddVehicleModal() {
  document.getElementById("vehicle-modal").classList.remove("hidden");
}

function handleAddVehicle(e) {
  e.preventDefault();
  const name = document.getElementById("new-v-name").value.trim();
  const category = document.getElementById("new-v-cat").value;
  const price = Number(document.getElementById("new-v-price").value);
  const transmission = document.getElementById("new-v-trans").value;
  const fuel = document.getElementById("new-v-fuel").value;
  const hub = document.getElementById("new-v-hub").value;

  const fallbackImages = {
    Car: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=80",
    Bike: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=80",
    Scooter: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=900&q=80",
    Van: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80"
  };

  state.vehicles.unshift({
    id: Date.now(),
    name,
    category,
    price,
    deposit: price * 3,
    transmission,
    fuel,
    seats: category === "Bike" || category === "Scooter" ? 2 : 5,
    mileage: "300 km/day",
    hub,
    status: "Available",
    rating: 5.0,
    reviewsCount: 1,
    features: ["GPS Tracking", "24/7 Roadside Assist", "Sanitized Cabin"],
    latestReview: "Newly added to the RoamFleet verified lineup.",
    image: fallbackImages[category]
  });

  closeModal("vehicle-modal");
  renderAll();
  showToast(`${name} added to live fleet`);
}

function resetDemoData() {
  localStorage.removeItem(STORAGE_KEY);
  state = structuredClone(DEFAULT_DATA);
  document.body.classList.remove("dark");
  document.getElementById("theme-btn").textContent = "🌙";
  document.getElementById("auth-btn").textContent = "Sign In / Register";
  renderAll();
  showToast("Demo data restored to defaults");
}

function openAuthModal() {
  document.getElementById("auth-modal").classList.remove("hidden");
}

function handleAuth(e) {
  e.preventDefault();
  state.user = {
    name: document.getElementById("user-name").value.trim(),
    email: document.getElementById("user-email").value.trim(),
    license: document.getElementById("user-license").value.trim(),
    role: document.getElementById("user-role").value,
    signedIn: true
  };
  document.getElementById("auth-btn").textContent = `${state.user.name} (${state.user.role})`;
  closeModal("auth-modal");
  renderAll();
  showToast(`Welcome aboard, ${state.user.name}!`);
}

function toggleNotifications() {
  document.getElementById("notif-drawer").classList.toggle("hidden");
}

function markAllNotifsRead() {
  state.notifications.forEach((n) => (n.unread = false));
  renderAll();
}

function renderNotifications() {
  const unreadCount = state.notifications.filter((n) => n.unread).length;
  document.getElementById("notif-dot").textContent = unreadCount;
  document.getElementById("notif-list").innerHTML = state.notifications
    .map((n) => `<li style="${n.unread ? "border-left:3px solid var(--primary);" : ""}">${n.text}</li>`)
    .join("");
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}
