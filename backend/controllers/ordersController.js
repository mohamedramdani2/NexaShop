// ============================================
// ORDERS CONTROLLER
// ============================================
const pool = require('../models/db');
const { validationResult } = require('express-validator');

// POST /api/orders — create new order (requires auth)
const createOrder = async (req, res, next) => {
  const client = await pool.connect();
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { items, name, phone, address } = req.body;
    const userId = req.user.id;

    // Validate items array
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order must contain at least one item.' });
    }

    // Fetch current prices from DB to prevent price tampering
    const productIds = items.map(i => i.product_id);
    const productResult = await client.query(
      'SELECT id, price, name, stock FROM products WHERE id = ANY($1)',
      [productIds]
    );

    const productMap = {};
    productResult.rows.forEach(p => { productMap[p.id] = p; });

    // Verify all products exist and have enough stock
    for (const item of items) {
      const product = productMap[item.product_id];
      if (!product) {
        return res.status(400).json({ error: `Product ID ${item.product_id} not found.` });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ error: `Insufficient stock for "${product.name}".` });
      }
    }

    // Calculate total from real DB prices
    let total = 0;
    items.forEach(item => {
      total += productMap[item.product_id].price * item.quantity;
    });

    // BEGIN TRANSACTION
    await client.query('BEGIN');

    // Create order
    const orderResult = await client.query(
      'INSERT INTO orders (user_id, total, name, phone, address) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [userId, total.toFixed(2), name, phone, address]
    );

    const order = orderResult.rows[0];

    // Insert order items & decrement stock
    for (const item of items) {
      await client.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1, $2, $3, $4)',
        [order.id, item.product_id, item.quantity, productMap[item.product_id].price]
      );
      await client.query(
        'UPDATE products SET stock = stock - $1 WHERE id = $2',
        [item.quantity, item.product_id]
      );
    }

    await client.query('COMMIT');

    res.status(201).json({
      message: 'Order placed successfully!',
      order: { ...order, items }
    });
  } catch (err) {
    await client.query('ROLLBACK');
    next(err);
  } finally {
    client.release();
  }
};

// GET /api/orders — get all orders for logged-in user
const getUserOrders = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const ordersResult = await pool.query(
      'SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );

    // Fetch items for each order
    const orders = await Promise.all(
      ordersResult.rows.map(async (order) => {
        const itemsResult = await pool.query(
          `SELECT oi.*, p.name, p.image, p.category
           FROM order_items oi
           JOIN products p ON p.id = oi.product_id
           WHERE oi.order_id = $1`,
          [order.id]
        );
        return { ...order, items: itemsResult.rows };
      })
    );

    res.json({ orders });
  } catch (err) {
    next(err);
  }
};

module.exports = { createOrder, getUserOrders };
