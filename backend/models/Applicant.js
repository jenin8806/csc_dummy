const mongoose = require('mongoose');

const applicantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Applicant name is required'],
      trim: true
    },
    rollNo: {
      type: String,
      required: [true, 'Student Roll Number is required'],
      trim: true,
      uppercase: true
    },
    email: {
      type: String,
      required: [true, 'University email is required'],
      trim: true,
      lowercase: true,
      match: [/\S+@\S+\.\S+/, 'Please provide a valid email']
    },
    track: {
      type: String,
      required: [true, 'Primary track must be specified'],
      enum: ['web', 'crypto', 'binary', 'dfir', 'events']
    },
    experience: {
      type: String,
      default: ''
    },
    status: {
      type: String,
      enum: ['PENDING_REVIEW', 'ACCEPTED', 'INTERVIEW_SCHEDULED', 'REJECTED'],
      default: 'PENDING_REVIEW'
    },
    ipAddress: {
      type: String,
      default: '127.0.0.1'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Applicant', applicantSchema);
