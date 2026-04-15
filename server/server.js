const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
let dbConnected = false;
const statusFallback = [];
const reservationsFallback = [];

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const DATABASE_URL = process.env.DATABASE_URL || "mongodb://localhost:27017/spice_darbar";

mongoose.connect(DATABASE_URL, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    dbConnected = true;
    console.log("MongoDB connected");
  })
  .catch(() => {
    dbConnected = false;
    console.warn("MongoDB not available. Running with in-memory data.");
  });

/* =======================
   Schemas & Models
======================= */

// StatusCheck Schema
const statusCheckSchema = new mongoose.Schema({
  id: { type: String, default: uuidv4 },
  status: String,
  timestamp: { type: String, default: () => new Date().toISOString() },
}, { versionKey: false });

const StatusCheck = mongoose.model("StatusCheck", statusCheckSchema);

// Reservation Schema
const reservationSchema = new mongoose.Schema({
  id: { type: String, default: uuidv4 },
  firstName: String,
  lastName: String,
  email: String,
  phone: String,
  address: { type: String, default: "" },
  city: { type: String, default: "" },
  pinCode: { type: String, default: "" },
  date: String,
  timing: String,
  guests: String,
  occasion: String,
  seating: String,
  specialRequests: { type: String, default: "" },
  createdAt: { type: String, default: () => new Date().toISOString() },
}, { versionKey: false });

const Reservation = mongoose.model("Reservation", reservationSchema);

function isDbConnected() {
  return dbConnected && mongoose.connection.readyState === 1;
}

/* =======================
   Routes (/api prefix)
======================= */

// Root
app.get("/api/", (req, res) => {
  res.json({ message: "Hello World" });
});

/* ===== Status Routes ===== */

// Create Status
app.post("/api/status", async (req, res) => {
  try {
    if (!isDbConnected()) {
      const statusObj = {
        id: uuidv4(),
        status: req.body.status,
        timestamp: new Date().toISOString(),
      };

      statusFallback.push(statusObj);
      return res.json(statusObj);
    }

    const statusObj = new StatusCheck({
      status: req.body.status,
    });

    await statusObj.save();
    res.json(statusObj);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get Status
app.get("/api/status", async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.json(statusFallback);
    }

    const statusChecks = await StatusCheck.find({}, { _id: 0 });
    res.json(statusChecks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ===== Reservation Routes ===== */

// Create Reservation
app.post("/api/reservations", async (req, res) => {
  try {
    if (!isDbConnected()) {
      const reservationObj = {
        id: uuidv4(),
        ...req.body,
        createdAt: new Date().toISOString(),
      };

      reservationsFallback.push(reservationObj);
      return res.json(reservationObj);
    }

    const reservationObj = new Reservation(req.body);
    await reservationObj.save();
    res.json(reservationObj);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get Reservations
app.get("/api/reservations", async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.json(reservationsFallback);
    }

    const reservations = await Reservation.find({}, { _id: 0 });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* =======================
   Server Start
======================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});