const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

// DB CONNECTION
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "mayankk",
  database: "restaurant_db"
});

db.connect(err => {
  if (err) {
    console.log("DB Connection Failed ❌", err);
  } else {
    console.log("MySQL Connected... ✅");
  }
});

// ================= MENU API =================
app.get("/menu", (req, res) => {
  db.query("SELECT * FROM menu", (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).send("DB Error");
    }
    res.json(result);
  });
});

// ================= EVENTS API =================
app.get("/events", (req, res) => {
  db.query("SELECT * FROM events", (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).send("DB Error");
    }
    res.json(result);
  });
});

// SERVER START
app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});

app.post("/book-event", (req, res) => {
  const { name, event_name, event_date, guests, time } = req.body;

  const sql = `
    INSERT INTO event_bookings (name, event_name, event_date, guests, time)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [name, event_name, event_date, guests, time], (err) => {
    if (err) return res.status(500).send(err);
    res.send({ message: "Event booked successfully!" });
  });
});

app.post("/book-table", (req, res) => {
  const { name, guests, booking_date, time } = req.body;

  const sql = `
    INSERT INTO table_bookings (name, guests, booking_date, time)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, guests, booking_date, time], (err) => {
    if (err) return res.status(500).send(err);
    res.send({ message: "Table booked successfully!" });
  });
});

app.get("/admin/event-bookings", (req, res) => {
  const sql = "SELECT * FROM event_bookings ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

app.get("/admin/table-bookings", (req, res) => {
  const sql = "SELECT * FROM table_bookings ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

app.post("/admin/login", (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM admin_users WHERE username = ? AND password = ?";

  db.query(sql, [username, password], (err, results) => {
    if (err) return res.status(500).send(err);

    if (results.length > 0) {
      res.json({ success: true });
    } else {
      res.json({ success: false });
    }
  });
});

const path = require("path");

app.use(express.static(path.join(__dirname, "../frontend")));