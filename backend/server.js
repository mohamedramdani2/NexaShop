// ============================================
// NEXASHOP — Express Server Entry Point
// ============================================
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 4000;

// ============================================
// MIDDLEWARE
// ============================================
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:5500', 'http://127.0.0.1:5500'],
  credentials: true,
}));
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true }));

// ============================================
// ROUTES
// ============================================
app.use('/api/auth',     require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders',   require('./routes/orders'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'NexaShop API is running 🚀', timestamp: new Date() });
});

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.path} not found.` });
});

// Global error handler
app.use(errorHandler);

// ============================================
// START SERVER
// ============================================
app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════════╗
  ║      NexaShop API Server Running       ║
  ╠════════════════════════════════════════╣
  ║  🚀  http://localhost:${PORT}             ║
  ║  📦  Products: /api/products           ║
  ║  🔐  Auth:     /api/auth               ║
  ║  📋  Orders:   /api/orders             ║
  ╚════════════════════════════════════════╝
  `);
});

module.exports = app;
