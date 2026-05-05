// ============================================
// PRODUCTS CONTROLLER
// ============================================
const pool = require('../models/db');

// GET /api/products — list all (with optional category filter)
const getProducts = async (req, res, next) => {
  try {
    const { category, search, limit = 50, offset = 0 } = req.query;

    let query = 'SELECT * FROM products WHERE 1=1';
    const params = [];
    let idx = 1;

    if (category && ['clothes', 'phones', 'pcs'].includes(category)) {
      query += ` AND category = $${idx++}`;
      params.push(category);
    }

    if (search) {
      query += ` AND (name ILIKE $${idx} OR description ILIKE $${idx})`;
      params.push(`%${search}%`);
      idx++;
    }

    query += ` ORDER BY created_at DESC LIMIT $${idx++} OFFSET $${idx++}`;
    params.push(parseInt(limit), parseInt(offset));

    const result = await pool.query(query, params);
    res.json({ products: result.rows, total: result.rows.length });
  } catch (err) {
    next(err);
  }
};

// GET /api/products/:id — single product
const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found.' });
    }

    res.json({ product: result.rows[0] });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProducts, getProductById };
