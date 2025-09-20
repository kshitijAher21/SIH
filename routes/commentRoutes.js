// backend/routes/commentRoutes.js
const express = require('express');
const router = express.Router();
const { getCommentsForComplaint, addCommentToComplaint } = require('../controllers/commentController');
const { protect } = require('../middleware/authMiddleware');

// Get all comments for a specific complaint
router.route('/:complaintId').get(getCommentsForComplaint);

// Add a new comment to a specific complaint (protected)
router.route('/:complaintId').post(protect, addCommentToComplaint);

module.exports = router;