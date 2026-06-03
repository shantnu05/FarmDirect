const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const path = require('path');

const db = new Database(path.join(__dirname, 'farmdirect.db'));

function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT DEFAULT 'customer',
      phone TEXT,
      business_name TEXT,
      address TEXT,
      city TEXT,
      is_active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT,
      price_per_kg REAL NOT NULL,
      min_qty_kg INTEGER DEFAULT 5,
      max_qty_kg INTEGER DEFAULT 100,
      unit TEXT DEFAULT 'kg',
      image_url TEXT,
      is_available INTEGER DEFAULT 1,
      is_seasonal INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_id INTEGER NOT NULL,
      status TEXT DEFAULT 'pending',
      total_amount REAL DEFAULT 0,
      delivery_address TEXT,
      notes TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (customer_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL,
      product_id INTEGER NOT NULL,
      quantity_kg INTEGER NOT NULL,
      price_per_kg REAL NOT NULL,
      subtotal REAL NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id),
      FOREIGN KEY (product_id) REFERENCES products(id)
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT
    );

    CREATE TABLE IF NOT EXISTS announcements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      message TEXT NOT NULL,
      is_active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);

  // Seed admin
  const adminExists = db.prepare("SELECT id FROM users WHERE email = 'admin@farmdirect.com'").get();
  if (!adminExists) {
    const hash = bcrypt.hashSync('admin123', 10);
    db.prepare("INSERT INTO users (name, email, password, role, business_name) VALUES (?, ?, ?, 'admin', 'FarmDirect HQ')")
      .run('Admin', 'admin@farmdirect.com', hash);
  }

  // Seed demo customer
  const demoExists = db.prepare("SELECT id FROM users WHERE email = 'demo@store.com'").get();
  if (!demoExists) {
    const hash = bcrypt.hashSync('1234', 10);
    db.prepare("INSERT INTO users (name, email, password, role, phone, business_name, address, city) VALUES (?, ?, ?, 'customer', ?, ?, ?, ?)")
      .run('Ramesh Kumar', 'demo@store.com', hash, '9876541234', 'Ramesh Kirana Store', '12, MG Road', 'Bangalore');
  }

  // Seed products
  const productCount = db.prepare("SELECT COUNT(*) as count FROM products").get();
  if (productCount.count === 0) {
    const insertProduct = db.prepare(`
      INSERT INTO products (name, category, price_per_kg, image_url, is_seasonal, description)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const products = [
      ['Tomato', 'vegetables', 40, 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300', 0, 'Fresh farm tomatoes, perfect for restaurants'],
      ['Potato', 'vegetables', 25, 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300', 0, 'High quality potatoes from local farms'],
      ['Onion', 'vegetables', 30, 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=300', 0, 'Fresh onions sourced directly from farmers'],
      ['Bottle Gourd (Lauki)', 'vegetables', 28, 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300', 0, 'Fresh bottle gourd'],
      ['Bhindi (Okra)', 'vegetables', 60, 'https://images.unsplash.com/photo-1629907961025-ee7e3d6ce5d3?w=300', 0, 'Tender okra from local farms'],
      ['Carrot', 'vegetables', 45, 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300', 0, 'Crunchy fresh carrots'],
      ['Cauliflower', 'vegetables', 35, 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=300', 0, 'Farm fresh cauliflower'],
      ['Capsicum', 'vegetables', 80, 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=300', 0, 'Colorful fresh capsicum'],
      ['Brinjal (Baingan)', 'vegetables', 38, 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=300', 0, 'Purple brinjal from farms'],
      ['Green Peas', 'vegetables', 70, null, 1, 'Seasonal fresh green peas'],
      ['Banana', 'fruits', 50, 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300', 0, 'Ripe bananas from Karnataka'],
      ['Apple', 'fruits', 120, 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300', 0, 'Fresh Himachal apples'],
      ['Mango', 'fruits', 90, 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=300', 1, 'Seasonal Alphonso mangoes'],
      ['Watermelon', 'fruits', 20, null, 1, 'Seasonal sweet watermelon'],
      ['Papaya', 'fruits', 40, null, 0, 'Fresh ripe papaya'],
      ['Guava', 'fruits', 55, null, 0, 'Fresh guavas from local farms'],
      ['Cashew (Kaju)', 'dry_fruits', 800, 'https://images.unsplash.com/photo-1604515585599-d9cf13f0aa4e?w=300', 0, 'Premium quality cashews'],
      ['Almond (Badam)', 'dry_fruits', 700, 'https://images.unsplash.com/photo-1519996529931-28324d5a630e?w=300', 0, 'Premium California almonds'],
      ['Walnut (Akhrot)', 'dry_fruits', 650, null, 0, 'Fresh walnuts'],
      ['Raisins (Kishmish)', 'dry_fruits', 300, null, 0, 'Sweet golden raisins'],
      ['Dates (Khajoor)', 'dry_fruits', 250, null, 0, 'Soft Medjool dates'],
      ['Peanuts', 'dry_fruits', 120, null, 0, 'Roasted groundnuts'],
      ['Button Mushroom', 'mushrooms', 200, 'https://images.unsplash.com/photo-1504545102780-26774c1bb073?w=300', 0, 'Fresh button mushrooms'],
      ['Oyster Mushroom', 'mushrooms', 250, null, 0, 'Delicate oyster mushrooms'],
      ['Spinach (Palak)', 'leafy', 30, 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300', 0, 'Fresh green spinach'],
      ['Coriander (Dhaniya)', 'leafy', 80, null, 0, 'Aromatic fresh coriander'],
      ['Fenugreek (Methi)', 'leafy', 40, null, 0, 'Fresh methi leaves'],
      ['Mint (Pudina)', 'leafy', 100, null, 0, 'Fresh aromatic mint'],
    ];

    for (const p of products) {
      insertProduct.run(...p);
    }
  }

  // Seed settings
  const settingsData = [
    ['business_name', 'FarmDirect'],
    ['tagline', 'From the Farm. To Your Door.'],
    ['phone', '+91 98765 43210'],
    ['email', 'hello@farmdirect.in'],
    ['address', 'Bengaluru, Karnataka'],
    ['delivery_charge', '50'],
    ['free_delivery_above', '2000'],
    ['min_order_value', '500'],
  ];
  const upsertSetting = db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)");
  for (const [k, v] of settingsData) upsertSetting.run(k, v);

  console.log('✅ Database initialized');
}

module.exports = { db, initDatabase };
