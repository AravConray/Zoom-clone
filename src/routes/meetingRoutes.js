const express = require('express');
const router = express.Router();

const { createMeeting, getMeetings, getMeetingById, updateMeeting, deleteMeeting } = require('../controllers/meetingController');
const { protect } = require('../middleware/authMiddleware');
const { validateMeeting } = require('../middleware/validationMiddleware');

// @route   POST /api/meetings
// @desc    Create a meeting
// @access  Private
router.post('/', protect, validateMeeting, createMeeting);

// @route   GET /api/meetings
// @desc    Get all meetings
// @access  Private
router.get('/', protect, getMeetings);

// @route   GET /api/meetings/:id
// @desc    Get a single meeting
// @access  Private
router.get('/:id', protect, getMeetingById);

// @route   PUT /api/meetings/:id
// @desc    Update a meeting
// @access  Private
router.put('/:id', protect, validateMeeting, updateMeeting);

// @route   DELETE /api/meetings/:id
// @desc    Delete a meeting
// @access  Private
router.delete('/:id', protect, deleteMeeting);

module.exports = router;