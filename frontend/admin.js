if (localStorage.getItem("admin") !== "true") {
  alert("Access Denied ❌ Please login first");
  window.location.href = "admin-login.html";
}

const API = "http://localhost:5000";

/* ================= EVENT BOOKINGS ================= */
fetch(`${API}/admin/event-bookings`)
  .then(res => res.json())
  .then(data => {
    const table = document.getElementById("eventTable");

    if (!table) return;

    table.innerHTML = ""; // prevent duplication

    data.forEach(b => {
      table.innerHTML += `
        <tr>
          <td>${b.id}</td>
          <td>${b.name}</td>
          <td>${b.event_name}</td>
          <td>${b.event_date}</td>
          <td>${b.guests}</td>
          <td>${b.time}</td>
        </tr>
      `;
    });
  })
  .catch(err => {
    console.log("Event fetch error:", err);
  });

/* ================= TABLE BOOKINGS ================= */
fetch(`${API}/admin/table-bookings`)
  .then(res => res.json())
  .then(data => {
    const table = document.getElementById("tableTable");

    if (!table) return;

    table.innerHTML = ""; // prevent duplication

    data.forEach(b => {
      table.innerHTML += `
        <tr>
          <td>${b.id}</td>
          <td>${b.name}</td>
          <td>${b.guests}</td>
          <td>${b.booking_date}</td>
          <td>${b.time}</td>
        </tr>
      `;
    });
  })
  .catch(err => {
    console.log("Table fetch error:", err);
  });

/* ================= LOGOUT ================= */
function logout() {
  localStorage.removeItem("admin");
  window.location.href = "admin-login.html";
}