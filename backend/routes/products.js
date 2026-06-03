const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { db } = require('../database');
const { authMiddleware, adminOnly } = require('../middleware/auth');

const storage = multer.diskStorage({
  destination: path.join(__dirname, '../uploads/products'),
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage, limits: { fileSize: 3 * 1024 * 1024 } });

// GET all products
router.get('/', authMiddleware, (req, res) => {
  try {
    let query = "SELECT * FROM products";
    const params = [];
    if (req.query.category && req.query.category !== 'all') {
      if (req.query.category === 'seasonal') {
        query += " WHERE is_seasonal = 1 AND is_available = 1";
      } else {
        query += " WHERE category = ? AND is_available = 1";
        params.push(req.query.category);
      }
    }
    query += " ORDER BY category, name";
    const products = db.prepare(query).all(...params);
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single product
router.get('/:id', authMiddleware, (req, res) => {
  try {
    const product = db.prepare("SELECT * FROM products WHERE id = ?").get(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create product (admin)
router.post('/', authMiddleware, adminOnly, upload.single('image'), (req, res) => {
  try {
    const { name, category, price_per_kg, min_qty_kg, max_qty_kg, description, is_seasonal, is_available, image_url } = req.body;
    let imageUrl = image_url || null;
    if (req.file) imageUrl = `/uploads/products/${req.file.filename}`;

    const result = db.prepare(`
      INSERT INTO products (name, category, price_per_kg, min_qty_kg, max_qty_kg, description, is_seasonal, is_available, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(name, category, parseFloat(price_per_kg), parseInt(min_qty_kg) || 5, parseInt(max_qty_kg) || 100,
      description || '', parseInt(is_seasonal) || 0, parseInt(is_available) !== 0 ? 1 : 0, imageUrl);

    res.json({ id: result.lastInsertRowid, message: 'Product created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update product (admin)
router.put('/:id', authMiddleware, adminOnly, upload.single('image'), (req, res) => {
  try {
    const { name, category, price_per_kg, min_qty_kg, max_qty_kg, description, is_seasonal, is_available, image_url } = req.body;
    const existing = db.prepare("SELECT * FROM products WHERE id = ?").get(req.params.id);
    if (!existing) return res.status(404).json({ error: 'Product not found' });

    let imageUrl = image_url || existing.image_url;
    if (req.file) imageUrl = `/uploads/products/${req.file.filename}`;

    db.prepare(`
      UPDATE products SET name=?, category=?, price_per_kg=?, min_qty_kg=?, max_qty_kg=?, description=?,
      is_seasonal=?, is_available=?, image_url=? WHERE id=?
    `).run(name, category, parseFloat(price_per_kg), parseInt(min_qty_kg) || 5, parseInt(max_qty_kg) || 100,
      description || '', parseInt(is_seasonal) || 0, parseInt(is_available) !== 0 ? 1 : 0, imageUrl, req.params.id);

    res.json({ message: 'Product updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE product (admin)
router.delete('/:id', authMiddleware, adminOnly, (req, res) => {
  try {
    db.prepare("DELETE FROM products WHERE id = ?").run(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH toggle availability (admin)
router.patch('/:id/toggle', authMiddleware, adminOnly, (req, res) => {
  try {
    const product = db.prepare("SELECT * FROM products WHERE id = ?").get(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    const newVal = product.is_available ? 0 : 1;
    db.prepare("UPDATE products SET is_available = ? WHERE id = ?").run(newVal, req.params.id);
    res.json({ is_available: newVal });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
