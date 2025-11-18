// server.js
import express from "express";
import mysql from "mysql2";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

// 📌 MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "foods_db" // <--- Change to your actual DB name
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database Connection Failed:", err);
  } else {
    console.log("✅ Connected to MySQL Database!");
  }
});

// 📍 GET all foods
app.get("/foods", (req, res) => {
  db.query("SELECT * FROM foods", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

// 📍 ADD a new food
app.post("/foods", (req, res) => {
  const { name, category, calories, price, photo } = req.body;
  db.query(
    "INSERT INTO foods (name, category, calories, price, photo) VALUES (?, ?, ?, ?, ?)",
    [name, category, calories, price, photo],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ id: result.insertId, name, category, calories, price, photo });
    }
  );
});

// 📍 DELETE a food
app.delete("/foods/:id", (req, res) => {
  db.query("DELETE FROM foods WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.sendStatus(200);
  });
});

// 📍 UPDATE a food
app.put("/foods/:id", (req, res) => {
  const { name, category, calories, price, photo } = req.body;
  db.query(
    "UPDATE foods SET name=?, category=?, calories=?, price=?, photo=? WHERE id=?",
    [name, category, calories, price, photo, req.params.id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.sendStatus(200);
    }
  );
});

// 🚀 Start server
app.listen(5000, () =>
  console.log("🔥 Foods API server running on http://localhost:5000")
);
