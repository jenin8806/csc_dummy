const express = require('express');
const router = express.Router();
const Applicant = require('../models/Applicant');

// @route   POST /api/recruitment/apply
// @desc    Submit application for CSC ITNU membership
router.post('/apply', async (req, res) => {
  try {
    const { name, rollNo, email, track, experience } = req.body;

    if (!name || !rollNo || !email || !track) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all mandatory fields: name, rollNo, email, track.'
      });
    }

    // Check if duplicate roll number or email
    const existing = await Applicant.findOne({
      $or: [{ email: email.toLowerCase() }, { rollNo: rollNo.toUpperCase() }]
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'An application with this Roll Number or Email already exists in our telemetry database.'
      });
    }

    const newApplicant = new Applicant({
      name,
      rollNo,
      email,
      track,
      experience,
      ipAddress: req.ip || req.headers['x-forwarded-for'] || '127.0.0.1'
    });

    await newApplicant.save();

    return res.status(201).json({
      success: true,
      message: 'Protocol Complete: Application logged into encrypted server logs.',
      applicantId: newApplicant._id
    });
  } catch (error) {
    console.error('Recruitment Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server encryption error. Please re-try in a moment.'
    });
  }
});

// @route   GET /api/recruitment/stats
// @desc    Get aggregate recruitment statistics
router.get('/stats', async (req, res) => {
  try {
    const totalApplicants = await Applicant.countDocuments();
    const trackStats = await Applicant.aggregate([
      { $group: { _id: '$track', count: { $sum: 1 } } }
    ]);
    return res.json({ success: true, totalApplicants, trackStats });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
