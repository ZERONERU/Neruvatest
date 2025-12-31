import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

import qrisCreate from './api/qris-create.js';
import qrisCancel from './api/qris-cancel.js';
import qrisDetail from './api/qris-detail.js';
import fulfill from './api/fulfill.js';
import doDetail from './api/do-detail.js';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// API routes
app.post('/api/qris-create', (req, res) => qrisCreate(req, res));
app.post('/api/qris-cancel', (req, res) => qrisCancel(req, res));
app.get('/api/qris-detail', (req, res) => qrisDetail(req, res));
app.post('/api/fulfill', (req, res) => fulfill(req, res));
app.get('/api/do-detail', (req, res) => doDetail(req, res));

// Serve static files (site)
app.use(express.static(path.join(__dirname)));

// Return JSON 404 for unknown API routes
app.use((req, res, next) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API route not found', path: req.path });
  }
  next();
});

// SPA fallback
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
