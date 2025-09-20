// backend/models/Complaint.js
const mongoose = require("mongoose");

const locationSchema = new mongoose.Schema(
  {
    lat: { type: Number },
    long: { type: Number },
  },
  { _id: false }
);

const complaintSchema = new mongoose.Schema(
  {
    // This is the updated line to link to the User model
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    
    // The rest of your original fields remain the same
    category: { type: String, required: true },
    description: { type: String, required: true },
    image_url: { type: String },
    image_description: { type: String },
    location: { type: locationSchema },
    status: { type: String, default: "Pending" },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } }
);

module.exports = mongoose.model("Complaint", complaintSchema);