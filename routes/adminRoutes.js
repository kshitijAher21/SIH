// backend/routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const { getAllComplaints, updateComplaintStatus } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/complaints').get(protect, admin, getAllComplaints);
router.route('/complaints/:id').put(protect, admin, updateComplaintStatus);

module.exports = router;