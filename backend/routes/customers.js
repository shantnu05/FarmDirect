const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { db } = require('../database');
const { authMiddleware, adminOnly } = require('../middleware/auth');

// GET all customers (admin)
router.get('/', authMiddleware, adminOnly, (req, res) => {
  try {
    const customers = db.prepare(`
      SELECT u.id, u.name, u.email, u.phone, u.business_name, u.address, u.city, u.is_active, u.created_at,
        COUNT(o.id) as order_count
      FROM users u LEFT JOIN orders o ON u.id = o.customer_id
      WHERE u.role = 'customer'
      GROUP BY u.id ORDER BY u.created_at DESC
    `).all();
    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create customer (admin)
router.post('/', authMiddleware, adminOnly, (req, res) => {
  try {
    const { name, email, phone, business_name, address, city } = req.body;
    if (!name || !email || !phone) return res.status(400).json({ error: 'Name, email and phone required' });

    const defaultPassword = phone.slice(-4);
    const hash = bcrypt.hashSync(defaultPassword, 10);

    const result = db.prepare(`INSERT INTO users (name, email, password, role, phone, business_name, address, city) VALUES (?, ?, ?, 'customer', ?, ?, ?, ?)`)
      .run(name, email, hash, phone, business_name || '', address || '', city || '');

    res.json({ id: result.lastInsertRowid, message: 'Customer created', default_password: defaultPassword });
  } catch (err) {
    if (err.message.includes('UNIQUE')) return res.status(400).json({ error: 'Email already exists' });
    res.status(500).json({ error: err.message });
  }
});

// PUT update customer (admin)
router.put('/:id', authMiddleware, adminOnly, (req, res) => {
  try {
    const { name, email, phone, business_name, address, city } = req.body;
    db.prepare(`UPDATE users SET name=?, email=?, phone=?, business_name=?, address=?, city=? WHERE id=?`)
      .run(name, email, phone, business_name, address, city, req.params.id);
    res.json({ message: 'Customer updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH toggle active (admin)
router.patch('/:id/toggle', authMiddleware, adminOnly, (req, res) => {
  try {
    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    const newVal = user.is_active ? 0 : 1;
    db.prepare("UPDATE users SET is_active = ? WHERE id = ?").run(newVal, req.params.id);
    res.json({ is_active: newVal });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET customer orders
router.get('/:id/orders', authMiddleware, adminOnly, (req, res) => {
  try {
    const orders = db.prepare("SELECT * FROM orders WHERE customer_id = ? ORDER BY created_at DESC").all(req.params.id);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
