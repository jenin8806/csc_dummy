const express = require('express');
const router = express.Router();
const FlagSubmission = require('../models/FlagSubmission');

const VALID_FLAGS = [
  'CSC{u0w3xs_cyb37_17nu}',
  'CSC{c0ll3g3_h4ck3rs_un1t3_2026}',
  'CSC{h0j3kf_plo37_17ah}',
  'CSC{cyber_security_itnu_2026}'
];

// @route   POST /api/ctf/verify-flag
// @desc    Validate CTF submission and log exploit telemetry
router.post('/verify-flag', async (req, res) => {
  try {
    const { flag, handle } = req.body;

    if (!flag) {
      return res.status(400).json({
        success: false,
        message: 'Flag payload is required.'
      });
    }

    const trimmedFlag = flag.trim();
    const isCorrect = VALID_FLAGS.includes(trimmedFlag);
    const points = isCorrect ? 150 : 0;

    // Log to DB if MongoDB connected
    try {
      if (FlagSubmission.db.readyState === 1) await FlagSubmission.create({
        challengeId: 'CHALL_01_HEX_ROT13',
        flagSubmitted: trimmedFlag,
        isCorrect,
        pointsAwarded: points,
        userHandle: handle || 'anonymous_cadet',
        ipAddress: req.ip || '127.0.0.1'
      });
    } catch (dbErr) {
      console.warn('DB Log warning:', dbErr.message);
    }

    if (isCorrect) {
      return res.json({
        success: true,
        correct: true,
        pointsAwarded: 150,
        message: 'EXPLOIT CONFIRMED! Token cryptographic hash matched. 150 Points awarded.'
      });
    } else {
      return res.status(400).json({
        success: false,
        correct: false,
        message: 'INVALID FLAG: Decryption payload mismatch. Verify Hex-ROT13 transposition.'
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'CTF Verification Server Error'
    });
  }
});

// @route   GET /api/ctf/leaderboard
// @desc    Get live CTF squad leaderboards
router.get('/leaderboard', (req, res) => {
  const leaderboard = [
    { rank: 1, team: '0xDeadBeef', institute: 'ITNU', points: 4850, flags: 28 },
    { rank: 2, team: 'NullByte_Squad', institute: 'IIT Bombay', points: 4200, flags: 24 },
    { rank: 3, team: 'BinaryBandits', institute: 'BITS Pilani', points: 3950, flags: 21 },
    { rank: 4, team: 'CyberNinjas', institute: 'ITNU', points: 3400, flags: 19 },
    { rank: 5, team: 'RootAccess', institute: 'DAIICT', points: 3100, flags: 16 }
  ];

  return res.json({ success: true, leaderboard });
});

module.exports = router;
