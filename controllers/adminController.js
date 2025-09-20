// backend/controllers/adminController.js
const Complaint = require('../models/Complaint');

const getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({}).populate('user', 'name email').sort({ created_at: -1 });
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateComplaintStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const complaint = await Complaint.findById(req.params.id);
    if (complaint) {
      complaint.status = status || complaint.status;
      const updatedComplaint = await complaint.save();
      res.json(updatedComplaint);
    } else {
      res.status(404).json({ error: 'Complaint not found' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAllComplaints, updateComplaintStatus };