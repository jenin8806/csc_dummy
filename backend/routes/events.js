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
      id: 'nirma-ctf-2026',
      title: 'NirmaCTF 2026: 24-Hour International WarGame',
      category: 'CTF COMPETITION',
      status: 'REGISTRATION LIVE',
      date: { month: 'OCT', day: '24', year: '2026' },
      location: 'Online & Lab 304, ITNU',
      time: '24 Hours Non-Stop',
      description: 'The flagship collegiate Jeopardy-style CTF hosted by CSC ITNU. Over $2,500 in bounties, 1,000+ teams competing in Web, Crypto, Reverse, and Forensics tracks.'
    },
    {
      id: 'zero-day-bootcamp',
      title: 'Hands-On Zero-Day Hunting with Burp Suite Pro',
      category: 'BOOTCAMP',
      status: 'UPCOMING',
      date: { month: 'NOV', day: '08', year: '2026' },
      location: 'Auditorium B, Nirma University',
      time: '10:00 AM - 04:00 PM',
      description: 'Live interactive masterclass on modern API bug hunting, business logic flaws, OAuth vulnerabilities, and submitting your first valid HackerOne bounty.'
    },
    {
      id: 'red-fortress-ad',
      title: 'Operation Red Fortress: Active Directory Attack Simulation',
      category: 'RED TEAM DRILL',
      status: 'UPCOMING',
      date: { month: 'NOV', day: '28', year: '2026' },
      location: 'Cybersecurity Cyber Range Lab',
      time: '02:00 PM - 06:00 PM',
      description: 'Step into a multi-forest AD enterprise environment. Practice Kerberoasting, AS-REP roasting, DCSync attacks, and privilege escalation in a controlled sandbox.'
    }
  ];

  return res.json({ success: true, events });
});

module.exports = router;
