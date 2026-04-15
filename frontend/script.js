const API = "http://localhost:5000";

let allItems = [];
let cart = [];

/* ================= MENU LOAD ================= */
if (document.getElementById("menu")) {
  fetch(`${API}/menu`)
    .then(res => res.json())
    .then(data => {
      console.log("MENU DATA:", data);
      allItems = data;
      displayMenu(data);
    })
    .catch(err => console.log("Menu Error:", err));
}

/* ================= FOOD IMAGE SYSTEM ================= */
function getFoodImage(name, category) {
  const key = (name || "").toLowerCase();

  const imageMap = {
    burger: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
    pizza: "https://images.unsplash.com/photo-1548365328-9f547f5e1b2b",
    pasta: "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642",
    sandwich: "https://images.unsplash.com/photo-1550507992-eb63ffee0847",
    noodles: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
    default: "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
  };

  for (let k in imageMap) {
    if (key.includes(k)) return imageMap[k];
  }

  return imageMap.default;
}

/* ================= DISPLAY MENU ================= */
function displayMenu(data) {
  const menuDiv = document.getElementById("menu");
  if (!menuDiv) return;

  menuDiv.innerHTML = "";

  if (!data || data.length === 0) {
    menuDiv.innerHTML = "<h2>No items available 😢</h2>";
    return;
  }

  data.forEach(item => {
    const imgSrc = item.image || getFoodImage(item.name, item.category);

    menuDiv.innerHTML += `
      <div class="card">
        <div class="rating">⭐ ${item.rating || 4}</div>

        <img src="${imgSrc}" onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836'">

        <div class="card-content">
          <small>${item.category}</small>
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <p class="price">₹${item.price}</p>

          <button onclick="addToCart('${item.name}', ${item.price})">
            🛒 Add to Cart
          </button>
        </div>
      </div>
    `;
  });
}

/* ================= FILTER ================= */
function filterMenu(category) {
  if (category === "All") displayMenu(allItems);
  else displayMenu(allItems.filter(item => item.category === category));
}

/* ================= SEARCH ================= */
const searchInput = document.getElementById("searchInput");

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    const filtered = allItems.filter(item =>
      item.name.toLowerCase().includes(value)
    );

    displayMenu(filtered);
  });
}

/* ================= CART ================= */
function addToCart(name, price) {
  cart.push({ name, price });
  updateCart();
}

function updateCart() {
  const count = document.getElementById("cartCount");
  const total = document.getElementById("cartTotal");

  if (!count || !total) return;

  count.innerText = cart.length;

  let sum = 0;
  cart.forEach(item => sum += item.price);

  total.innerText = sum;
}

/* ================= EVENTS LOAD ================= */
if (document.getElementById("events")) {
  fetch(`${API}/events`)
    .then(res => res.json())
    .then(data => {
      console.log("EVENT DATA:", data);
      displayEvents(data);
    })
    .catch(err => {
      console.log("Events error:", err);
      document.getElementById("events").innerHTML =
        "<h3>No events available 🎉</h3>";
    });
}

/* ================= DISPLAY EVENTS ================= */
function displayEvents(data) {
  const eventsDiv = document.getElementById("events");
  eventsDiv.innerHTML = "";

  data.forEach(event => {
    eventsDiv.innerHTML += `
      <div class="card">
        <img src="${event.image || 'https://via.placeholder.com/300'}">

        <div class="card-content">
          <h3>${event.title}</h3>
          <p>${event.description}</p>
          <small>📅 ${event.event_date}</small>

          <button onclick="bookEvent('${event.title}', '${event.event_date}')">
            🎟️ Book Event
          </button>
        </div>
      </div>
    `;
  });
}

/* ================= EVENT BOOKING (SAVE TO MYSQL) ================= */
function bookEvent(title, date) {
  const name = prompt("Enter your name:");
  const guests = prompt("Number of guests:");
  const time = prompt("Preferred time:");

  if (!name || !guests || !time) {
    alert("❌ Booking cancelled");
    return;
  }

  fetch(`${API}/book-event`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      event_name: title,
      event_date: date,
      guests,
      time
    })
  })
  .then(res => res.json())
  .then(() => {
    showBookingPopup(name, title, date, guests, time);
  })
  .catch(err => console.log(err));
}

/* ================= EVENT POPUP ================= */
function showBookingPopup(name, event, date, guests, time) {
  const popup = document.createElement("div");

  popup.style = `
    position:fixed;top:0;left:0;width:100%;height:100%;
    background:rgba(0,0,0,0.6);display:flex;
    justify-content:center;align-items:center;z-index:9999;
  `;

  popup.innerHTML = `
    <div style="background:#fff;padding:25px;border-radius:15px;text-align:center;width:300px;">
      <h2>🎉 Booking Confirmed</h2>
      <p><b>${event}</b></p>
      <p>${name}</p>
      <p>📅 ${date}</p>
      <p>👥 ${guests} Guests</p>
      <p>⏰ ${time}</p>

      <button onclick="this.parentElement.parentElement.remove()"
        style="margin-top:10px;padding:10px;width:100%;background:#e23744;color:white;border:none;border-radius:8px;">
        Close
      </button>
    </div>
  `;

  document.body.appendChild(popup);
}

/* ================= TABLE BOOKING (SAVE TO MYSQL) ================= */
function bookTable() {
  const name = prompt("Enter your name:");
  const guests = prompt("Number of guests:");
  const date = prompt("Enter date:");
  const time = prompt("Enter time:");

  if (!name || !guests || !date || !time) {
    alert("❌ Reservation cancelled");
    return;
  }

  fetch(`${API}/book-table`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      guests,
      booking_date: date,
      time
    })
  })
  .then(res => res.json())
  .then(() => {
    showTablePopup(name, date, guests, time);
  })
  .catch(err => console.log(err));
}

function reserveNow() {
  bookTable();
}

/* ================= TABLE POPUP ================= */
function showTablePopup(name, date, guests, time) {
  const popup = document.createElement("div");

  popup.style = `
    position:fixed;top:0;left:0;width:100%;height:100%;
    background:rgba(0,0,0,0.6);display:flex;
    justify-content:center;align-items:center;z-index:9999;
  `;

  popup.innerHTML = `
    <div style="background:white;padding:25px;border-radius:15px;text-align:center;width:320px;">
      <h2>🍽️ Table Booked</h2>

      <p><b>${name}</b></p>
      <p>📅 ${date}</p>
      <p>👥 ${guests} Guests</p>
      <p>⏰ ${time}</p>

      <p style="color:green;font-weight:bold;">Confirmed 🎉</p>

      <button onclick="this.parentElement.parentElement.remove()"
        style="margin-top:10px;padding:10px;width:100%;background:#e23744;color:white;border:none;border-radius:8px;">
        Close
      </button>
    </div>
  `;

  document.body.appendChild(popup);
}

