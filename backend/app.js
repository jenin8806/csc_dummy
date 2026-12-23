const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

// Share a connection between requests on a warm function instance.
let connecting;
async function ensureDatabase(req, res, next) {
  if (mongoose.connection.readyState === 1) return next();
  const uri = process.env.MONGODB_URI;
  if (uri) {
    try {
      connecting ??= mongoose.connect(uri, { serverSelectionTimeoutMS: 5000, maxPoolSize: 5 })
        .finally(() => { connecting = undefined; });
      await connecting;
      return next();
    } catch {
      console.error('MongoDB connection unavailable');
    }
  }
  if (req.originalUrl.split('?')[0] === '/api/ctf/verify-flag') return next();
  res.status(503).json({ success: false, message: 'Registration is temporarily unavailable.' });
}

app.use('/api/recruitment', ensureDatabase);
app.post('/api/events/rsvp', ensureDatabase);
app.post('/api/ctf/verify-flag', ensureDatabase);

// Routes
app.use('/api/recruitment', require('./routes/recruitment'));
app.use('/api/ctf', require('./routes/ctf'));
app.use('/api/events', require('./routes/events'));

// Health & System Telemetry Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    system: 'CSC-ITNU Backend Server',
    version: '4.2.0-STABLE',
    timestamp: new Date().toISOString(),
    uptime: `${process.uptime().toFixed(2)}s`,
    database: mongoose.connection.readyState === 1 ? 'CONNECTED' : 'STANDALONE_MODE'
  });
});

app.use('/api', (req, res) => res.status(404).json({ success: false, message: 'Unknown endpoint' }));

module.exports = app;
