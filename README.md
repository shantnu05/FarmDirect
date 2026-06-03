# 🌿 FarmDirect — Farm-to-Doorstep B2B Delivery Platform

A full-stack web app for managing direct farm produce deliveries to businesses (restaurants, kirana stores, hotels).

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v16+ (download at https://nodejs.org)

### Windows
Double-click `START-WINDOWS.bat`

### Mac / Linux
```bash
chmod +x start-mac-linux.sh
./start-mac-linux.sh
```

### Manual Start
```bash
# Terminal 1 — Backend
cd backend
npm install
npm start

# Terminal 2 — Frontend
cd frontend
npm install
npm start
```

---

## 🔐 Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@farmdirect.com | admin123 |
| Demo Customer | demo@store.com | 1234 |

---

## 📱 App URLs

- **Landing Page:** http://localhost:3000
- **Login:** http://localhost:3000/login
- **Admin Panel:** http://localhost:3000/admin/dashboard
- **Customer Portal:** http://localhost:3000/customer/dashboard
- **Backend API:** http://localhost:5000/api

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + React Router 6 |
| Backend | Node.js + Express 4 |
| Database | SQLite (auto-created, no setup) |
| Auth | JWT tokens (7 day expiry) |
| Styling | Pure CSS-in-JS (inline styles) |
| File Upload | Multer (3MB limit) |

---

## ✨ Features

### Landing Page
- Stunning animated hero with floating vegetables
- Supply chain flow visualization
- Product category showcase
- Stats bar, testimonials, CTA sections
- Responsive navbar

### Admin Panel
- **Dashboard** — stats, recent orders, announcements
- **Products** — full CRUD with image upload/URL, category filters
- **Orders** — status management, invoice printing, order details
- **Customers** — create/manage partner accounts, default passwords
- **Settings** — business info, delivery charges

### Customer Portal
- **Dashboard** — welcome, announcements, quick stats, recent orders
- **Order Now** — product grid with cart, qty controls, live totals
- **My Orders** — full history with visual status tracker
- **Profile** — account info, quick actions

---

## 🗄️ Database

SQLite database (`backend/farmdirect.db`) is **auto-created** on first run with:
- 28 seeded products across 5 categories
- Admin account
- Demo customer account
- Default settings

No manual database setup needed!

---

## 📦 API Endpoints

```
POST   /api/auth/login
GET    /api/products
POST   /api/products           (admin)
PUT    /api/products/:id        (admin)
DELETE /api/products/:id        (admin)
PATCH  /api/products/:id/toggle (admin)
GET    /api/orders
POST   /api/orders              (customer)
PATCH  /api/orders/:id/status   (admin)
GET    /api/customers           (admin)
POST   /api/customers           (admin)
PUT    /api/customers/:id       (admin)
PATCH  /api/customers/:id/toggle (admin)
GET    /api/settings
POST   /api/settings            (admin)
GET    /api/settings/announcements/active
POST   /api/settings/announcements (admin)
DELETE /api/settings/announcements/:id (admin)
```

---

## 🎨 Design System

```
Primary Green:   #2D6A4F
Light Green:     #52B788
Pale Green bg:   #F0FAF4
Warm White:      #FAFAF7
Golden Yellow:   #F4A228 (CTAs)
Dark Text:       #1A1A2E
Muted Text:      #6B7280

Fonts:
  Headings: Plus Jakarta Sans (700-800)
  Body:     Inter (400-500)
```

---

© 2025 FarmDirect. Built with ❤️
