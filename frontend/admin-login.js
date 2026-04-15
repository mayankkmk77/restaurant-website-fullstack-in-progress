const API = "http://localhost:5000";

function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  console.log("Login clicked");

  fetch(`${API}/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  })
  .then(res => res.json())
  .then(data => {
    console.log("Response:", data);

    if (data.success) {
      localStorage.setItem("admin", "true");
      window.location.href = "admin.html";
    } else {
      document.getElementById("msg").innerText = "❌ Invalid credentials";
    }
  })
  .catch(err => {
    console.log("Error:", err);
  });
}