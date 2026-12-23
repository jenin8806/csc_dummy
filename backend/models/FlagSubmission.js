const mongoose = require('mongoose');

const flagSubmissionSchema = new mongoose.Schema(
  {
    challengeId: {
      type: String,
      default: 'CHALL_01_HEX_ROT13'
    },
    flagSubmitted: {
      type: String,
      required: true,
      trim: true
    },
    isCorrect: {
      type: Boolean,
      required: true
    },
    pointsAwarded: {
      type: Number,
      default: 0
    },
    userHandle: {
      type: String,
      default: 'anonymous_cadet'
    },
    ipAddress: {
      type: String,
      default: '127.0.0.1'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('FlagSubmission', flagSubmissionSchema);
