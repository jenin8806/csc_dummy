const mongoose = require('mongoose');

const eventRSVPSchema = new mongoose.Schema(
  {
    eventName: {
      type: String,
      required: true
    },
    participantName: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    rollNo: {
      type: String,
      required: true
    },
    teamName: {
      type: String,
      default: ''
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('EventRSVP', eventRSVPSchema);
