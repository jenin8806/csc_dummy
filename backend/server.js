const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/csc_itnu';

// Middlewares
app.use(cors());
app.use(express.json());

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

// Connect to MongoDB
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('[+] Connected to MongoDB instance: csc_itnu');
  })
  .catch((err) => {
    console.warn('[-] MongoDB connection note: Operating in in-memory simulation mode (MongoDB not running locally). API remains fully responsive.', err.message);
  });

// Start Server
app.listen(PORT, () => {
  console.log(`[+] Cyber Security Club ITNU Server armed and listening on http://localhost:${PORT}`);
});
