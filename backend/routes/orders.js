// ============================================
// ORDERS ROUTES — all require JWT auth
// ============================================
const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authMiddleware = require('../middleware/auth');
const { createOrder, getUserOrders } = require('../controllers/ordersController');

// POST /api/orders — place a new order
router.post('/', authMiddleware, [
  body('name').trim().notEmpty().withMessage('Name is required.'),
  body('phone').trim().notEmpty().withMessage('Phone is required.'),
  body('address').trim().notEmpty().withMessage('Address is required.'),
  body('items').isArray({ min: 1 }).withMessage('Items must be a non-empty array.'),
], createOrder);

// GET /api/orders — get user's orders
router.get('/', authMiddleware, getUserOrders);

module.exports = router;
