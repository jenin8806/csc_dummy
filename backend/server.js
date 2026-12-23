const path = require('node:path');
const fs = require('node:fs');
const express = require('express');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '.env') });
dotenv.config();
const serveSite = process.argv.includes('--serve-site') || process.env.NODE_ENV === 'production';
if (!serveSite) process.env.MONGODB_URI ||= 'mongodb://127.0.0.1:27017/csc_itnu';

const app = require('./app');
if (serveSite) {
  const dist = path.resolve(__dirname, '../frontend/dist');
  if (!fs.existsSync(path.join(dist, 'index.html'))) {
    throw new Error('Missing frontend build. Run npm run build before npm start.');
  }

  // API routes and their JSON 404 handler are already registered in app.js.
  // Vite fingerprints bundled assets. Public gallery URLs can change in place.
  app.use('/assets', express.static(path.join(dist, 'assets'), { maxAge: '1y', immutable: true }));
  app.use(express.static(dist, {
    redirect: false,
    setHeaders(res, file) {
      if (/\.(webp|jpe?g|png)$/i.test(file)) {
        res.setHeader('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800');
      }
    }
  }));
  app.get('*', (req, res) => {
    if (path.extname(req.path) || !req.accepts('html')) return res.sendStatus(404);
    res.sendFile(path.join(dist, 'index.html'));
  });
}

const port = process.env.PORT || 5000;
app.listen(port, '0.0.0.0', () => console.log('CSC server listening on port ' + port));
