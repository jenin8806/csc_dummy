const express = require('express');
const router = express.Router();
const EventRSVP = require('../models/EventRSVP');

// @route   POST /api/events/rsvp
// @desc    RSVP / Register team for an upcoming event
router.post('/rsvp', async (req, res) => {
  try {
    const { eventName, participantName, email, rollNo, teamName } = req.body;

    if (!eventName || !participantName || !email || !rollNo) {
      return res.status(400).json({
        success: false,
        message: 'Missing mandatory registration information.'
      });
    }

    const rsvp = new EventRSVP({
      eventName,
      participantName,
      email,
      rollNo,
      teamName: teamName || ''
    });

    await rsvp.save();

    return res.status(201).json({
      success: true,
      message: `Successfully reserved seat for: ${eventName}`
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to record event reservation.'
    });
  }
});

// @route   GET /api/events
// @desc    List upcoming cybersecurity events
router.get('/', (req, res) => {
  const events = [
    {
      id: 'capture-the-flag-upcoming',
      title: 'Capture The Flag (CTF)',
      category: 'COMPETITION',
      status: 'UPCOMING',
      date: null,
      location: 'Online',
      description: 'Solve challenges in web security, cryptography, reverse engineering, and digital forensics.'
    }
  ];

  return res.json({ success: true, events });
});

module.exports = router;
