// backend/controllers/commentController.js
const Comment = require('../models/Comment');
const Complaint = require('../models/Complaint');

// @desc    Get all comments for a complaint
// @route   GET /api/comments/:complaintId
const getCommentsForComplaint = async (req, res) => {
  try {
    const comments = await Comment.find({ complaint: req.params.complaintId })
      .populate('user', 'name role') // Get user's name and role
      .sort({ createdAt: 'asc' }); // Show oldest comments first
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// @desc    Add a comment to a complaint
// @route   POST /api/comments/:complaintId
const addCommentToComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.complaintId);

    if (!complaint) {
      return res.status(404).json({ error: 'Complaint not found' });
    }

    const comment = new Comment({
      text: req.body.text,
      user: req.user._id,
      complaint: req.params.complaintId,
    });

    const createdComment = await comment.save();
    // Populate the user details before sending back
    const populatedComment = await Comment.findById(createdComment._id).populate('user', 'name role');

    res.status(201).json(populatedComment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getCommentsForComplaint, addCommentToComplaint };