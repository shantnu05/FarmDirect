const express = require('express');
const router = express.Router();
const { db } = require('../database');
const { authMiddleware, adminOnly } = require('../middleware/auth');

// GET all orders
router.get('/', authMiddleware, (req, res) => {
  try {
    let orders;
    if (req.user.role === 'admin') {
      let query = `SELECT o.*, u.name as customer_name, u.business_name, u.phone
        FROM orders o LEFT JOIN users u ON o.customer_id = u.id`;
      if (req.query.status && req.query.status !== 'all') {
        query += ` WHERE o.status = '${req.query.status}'`;
      }
      query += ' ORDER BY o.created_at DESC';
      orders = db.prepare(query).all();
    } else {
      orders = db.prepare(`SELECT o.* FROM orders o WHERE o.customer_id = ? ORDER BY o.created_at DESC`)
        .all(req.user.id);
    }

    // Attach items to each order
    const getItems = db.prepare(`
      SELECT oi.*, p.name as product_name, p.category
      FROM order_items oi LEFT JOIN products p ON oi.product_id = p.id
      WHERE oi.order_id = ?
    `);
    orders = orders.map(o => ({ ...o, items: getItems.all(o.id) }));
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single order
router.get('/:id', authMiddleware, (req, res) => {
  try {
    const order = db.prepare(`SELECT o.*, u.name as customer_name, u.business_name, u.phone, u.address
      FROM orders o LEFT JOIN users u ON o.customer_id = u.id WHERE o.id = ?`).get(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    if (req.user.role !== 'admin' && order.customer_id !== req.user.id)
      return res.status(403).json({ error: 'Forbidden' });

    order.items = db.prepare(`SELECT oi.*, p.name as product_name, p.category
      FROM order_items oi LEFT JOIN products p ON oi.product_id = p.id WHERE oi.order_id = ?`).all(order.id);
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create order (customer)
router.post('/', authMiddleware, (req, res) => {
  try {
    const { items, delivery_address, notes } = req.body;
    if (!items || !items.length) return res.status(400).json({ error: 'No items in order' });

    const settings = db.prepare("SELECT * FROM settings").all();
    const settingsMap = Object.fromEntries(settings.map(s => [s.key, s.value]));
    const deliveryCharge = parseFloat(settingsMap.delivery_charge || 50);

    let totalAmount = 0;
    const processedItems = [];

    for (const item of items) {
      const product = db.prepare("SELECT * FROM products WHERE id = ? AND is_available = 1").get(item.product_id);
      if (!product) return res.status(400).json({ error: `Product ${item.product_id} not found or unavailable` });
      const qty = parseInt(item.quantity_kg);
      const subtotal = product.price_per_kg * qty;
      totalAmount += subtotal;
      processedItems.push({ product_id: item.product_id, quantity_kg: qty, price_per_kg: product.price_per_kg, subtotal });
    }

    const freeAbove = parseFloat(settingsMap.free_delivery_above || 2000);
    const finalDelivery = totalAmount >= freeAbove ? 0 : deliveryCharge;
    totalAmount += finalDelivery;

    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(req.user.id);
    const addr = delivery_address || user.address || '';

    const orderResult = db.prepare(`INSERT INTO orders (customer_id, total_amount, delivery_address, notes) VALUES (?, ?, ?, ?)`)
      .run(req.user.id, totalAmount, addr, notes || '');

    const insertItem = db.prepare(`INSERT INTO order_items (order_id, product_id, quantity_kg, price_per_kg, subtotal) VALUES (?, ?, ?, ?, ?)`);
    for (const item of processedItems) {
      insertItem.run(orderResult.lastInsertRowid, item.product_id, item.quantity_kg, item.price_per_kg, item.subtotal);
    }

    res.json({ id: orderResult.lastInsertRowid, total_amount: totalAmount, message: 'Order placed successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH update order status (admin)
router.patch('/:id/status', authMiddleware, adminOnly, (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'dispatched', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) return res.status(400).json({ error: 'Invalid status' });
    db.prepare("UPDATE orders SET status = ?, updated_at = datetime('now') WHERE id = ?").run(status, req.params.id);
    res.json({ message: 'Status updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
