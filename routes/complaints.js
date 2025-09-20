// backend/routes/complaints.js
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const path = require("path");
const multer = require("multer");
const Complaint = require("../models/Complaint");
const { protect } = require('../middleware/authMiddleware');

const uploadsDir = path.join(__dirname, "..", "..", "uploads");
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, unique + ext);
  },
});
const upload = multer({ storage });

// Route for creating a new complaint
router.post("/", protect, upload.single("image"), async (req, res) => {
  try {
    const { category, description, image_description, lat, long } = req.body;
    if (!category || !description || !req.file || !image_description || !lat || !long) {
      return res.status(400).json({ error: "All fields are required" });
    }
    const image_url = `/uploads/${req.file.filename}`;
    const location = { lat: parseFloat(lat), long: parseFloat(long) };
    const complaint = new Complaint({
      user: req.user.id,
      category,
      description,
      image_url,
      image_description,
      location,
      status: "Pending",
    });
    const saved = await complaint.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error("create error:", err);
    res.status(500).json({ error: err.message });
  }
});

// --- ROUTE ORDER FIX ---
// The specific '/myissues' route is now BEFORE the generic '/:id' route.

// Route for getting a user's own issues (Specific)
router.get("/myissues", protect, async (req, res) => {
  try {
    const complaints = await Complaint.find({ user: req.user.id }).sort({ created_at: -1 });
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Route for getting all issues (for the homepage preview)
router.get("/", async (req, res) => {
  try {
    const items = await Complaint.find({}).sort({ created_at: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Route for getting a single complaint by ID (Generic)
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: "Invalid id" });
    const doc = await Complaint.findById(id);
    if (!doc) return res.status(404).json({ error: "Not found" });
    res.json(doc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;