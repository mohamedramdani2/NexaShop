# NexaShop — Full-Stack E-Commerce Website

Bold & creative online store built with HTML/CSS/Vanilla JS + Node.js + Express + PostgreSQL.

---

## 📁 Project Structure

```
ecommerce/
├── frontend/
│   ├── index.html              Homepage with product grid
│   ├── css/style.css           Full design system (Clash Display + Satoshi, dark/light)
│   ├── js/
│   │   ├── config.js           API helper, auth state, theme toggle
│   │   ├── cart.js             In-memory cart state
│   │   ├── ui.js               Shared UI helpers (skeletons, toasts, nav)
│   │   └── auth.js             Login & Register form logic
│   └── pages/
│       ├── product.html        Single product detail
│       ├── cart.html           Shopping cart
│       ├── checkout.html       Order form → creates order in DB
│       ├── login.html          Login page
│       ├── register.html       Register page
│       └── orders.html         Order history
├── backend/
│   ├── server.js               Express entry point
│   ├── package.json
│   ├── .env                    Configure DB & JWT here
│   ├── models/db.js            PostgreSQL connection pool
│   ├── middleware/
│   │   ├── auth.js             JWT verification middleware
│   │   └── errorHandler.js     Global error handler
│   ├── controllers/
│   │   ├── authController.js   Register & Login (bcrypt + JWT)
│   │   ├── productsController.js  List & get products
│   │   └── ordersController.js    Create & fetch orders (with DB transaction)
│   └── routes/
│       ├── auth.js             POST /api/auth/register, /api/auth/login
│       ├── products.js         GET /api/products, /api/products/:id
│       └── orders.js           POST /api/orders, GET /api/orders
└── database/
    └── schema.sql              Full schema + 16 seed products
```

---

## 🚀 Quick Start

### 1. Install Node.js (v18+)
Download from https://nodejs.org

### 2. Install PostgreSQL
Download from https://www.postgresql.org/download/

### 3. Create the database
```bash
psql -U postgres
CREATE DATABASE nexashop;
\q
```

### 4. Run the SQL schema + seed data
```bash
psql -U postgres -d nexashop -f ecommerce/database/schema.sql
```

### 5. Configure environment variables
Edit `backend/.env`:
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nexashop
DB_USER=postgres
DB_PASSWORD=YOUR_POSTGRES_PASSWORD
JWT_SECRET=nexashop_super_secret_key_change_in_production
PORT=4000
```

### 6. Install & start the backend
```bash
cd backend
npm install
npm start
# API runs at http://localhost:4000
# Health check: http://localhost:4000/api/health
```

### 7. Open the frontend
Use VSCode Live Server or:
```bash
npx live-server frontend
# Opens at http://localhost:8080
```

---

## 🔌 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET  | /api/health | No | Health check |
| GET  | /api/products | No | List all products (filter: ?category=phones&search=...) |
| GET  | /api/products/:id | No | Get single product |
| POST | /api/auth/register | No | Create account → returns JWT |
| POST | /api/auth/login | No | Login → returns JWT |
| POST | /api/orders | JWT | Place order (cart → DB transaction) |
| GET  | /api/orders | JWT | Get all orders for logged-in user |

---

## 🎨 Design System

- **Fonts**: Clash Display (headings) + Satoshi (body) via Fontshare CDN
- **Primary accent**: Electric Cyan (`#00d4ff`)
- **CTA color**: Fire Orange (`#ff6b35`)
- **Dark/Light mode**: toggle in navbar, respects `prefers-color-scheme`
- **Responsive**: mobile-first, works from 375px to 2560px

---

## 🛡 Security Features

- Passwords hashed with **bcrypt** (10 rounds)
- **JWT** authentication (7-day expiry)
- **Input validation** on frontend (JS) and backend (express-validator)
- **SQL injection protection** via parameterized queries (pg)
- **Price tampering prevention** — total is recalculated from DB prices on order creation
- **Stock check** on every order with database transaction + rollback

---

## 📦 Seed Data

16 products across 3 categories:
- 👕 **Clothes** (6): Hoodie, Cargo Pants, Tee, Bomber Jacket, Jogger Set, Denim Jacket
- 📱 **Phones** (5): Nova X Pro Max, Spark Ultra 15, Budget Hero 5G, Fold Elite Z, Pixel Vision 8
- 💻 **PCs** (5): UltraBook Pro 16, Gaming Beast RGB, Creator Studio AiO, Budget Laptop, Mini PC
