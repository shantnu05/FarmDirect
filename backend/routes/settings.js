const express = require('express');
const router = express.Router();
const { db } = require('../database');
const { authMiddleware, adminOnly } = require('../middleware/auth');

router.get('/', authMiddleware, (req, res) => {
  try {
    const settings = db.prepare("SELECT * FROM settings").all();
    const map = Object.fromEntries(settings.map(s => [s.key, s.value]));
    res.json(map);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', authMiddleware, adminOnly, (req, res) => {
  try {
    const upsert = db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)");
    for (const [key, value] of Object.entries(req.body)) {
      upsert.run(key, String(value));
    }
    res.json({ message: 'Settings saved' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Announcements
router.get('/announcements/active', authMiddleware, (req, res) => {
  try {
    const ann = db.prepare("SELECT * FROM announcements WHERE is_active = 1 ORDER BY created_at DESC LIMIT 1").get();
    res.json(ann || null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/announcements', authMiddleware, adminOnly, (req, res) => {
  try {
    const anns = db.prepare("SELECT * FROM announcements ORDER BY created_at DESC").all();
    res.json(anns);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/announcements', authMiddleware, adminOnly, (req, res) => {
  try {
    const { message } = req.body;
    db.prepare("UPDATE announcements SET is_active = 0").run();
    const result = db.prepare("INSERT INTO announcements (message) VALUES (?)").run(message);
    res.json({ id: result.lastInsertRowid });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/announcements/:id', authMiddleware, adminOnly, (req, res) => {
  try {
    db.prepare("DELETE FROM announcements WHERE id = ?").run(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
