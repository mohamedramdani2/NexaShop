-- ============================================
-- NEXASHOP E-COMMERCE DATABASE SCHEMA
-- PostgreSQL
-- ============================================

-- Drop existing tables if they exist (for re-runs)
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- ============================================
-- USERS TABLE
-- ============================================
CREATE TABLE users (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  email       VARCHAR(255) UNIQUE NOT NULL,
  password    VARCHAR(255) NOT NULL,   -- bcrypt hash
  created_at  TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- PRODUCTS TABLE
-- ============================================
CREATE TABLE products (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(255) NOT NULL,
  description TEXT,
  price       NUMERIC(10,2) NOT NULL,
  image       TEXT,
  category    VARCHAR(50) NOT NULL CHECK (category IN ('clothes','phones','pcs')),
  stock       INT DEFAULT 100,
  created_at  TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- ORDERS TABLE
-- ============================================
CREATE TABLE orders (
  id          SERIAL PRIMARY KEY,
  user_id     INT REFERENCES users(id) ON DELETE CASCADE,
  total       NUMERIC(10,2) NOT NULL,
  status      VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending','processing','shipped','delivered','cancelled')),
  name        VARCHAR(100),
  phone       VARCHAR(30),
  address     TEXT,
  created_at  TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- ORDER ITEMS TABLE
-- ============================================
CREATE TABLE order_items (
  id          SERIAL PRIMARY KEY,
  order_id    INT REFERENCES orders(id) ON DELETE CASCADE,
  product_id  INT REFERENCES products(id) ON DELETE SET NULL,
  quantity    INT NOT NULL CHECK (quantity > 0),
  price       NUMERIC(10,2) NOT NULL  -- price at time of purchase
);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);

-- ============================================
-- SEED DATA — SAMPLE PRODUCTS
-- ============================================

-- CLOTHES (6 products)
INSERT INTO products (name, description, price, image, category, stock) VALUES
(
  'Oversized Street Hoodie',
  'Premium heavyweight cotton hoodie with bold graphic print. Perfect for urban streetwear. Available in multiple colors.',
  49.99,
  'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80',
  'clothes', 80
),
(
  'Slim Fit Cargo Pants',
  'Modern slim-fit cargo pants in durable ripstop fabric. Multiple utility pockets. Versatile for any occasion.',
  69.99,
  'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
  'clothes', 60
),
(
  'Classic White Tee',
  'Ultra-soft 100% Pima cotton essential tee. Timeless cut that works with everything in your wardrobe.',
  24.99,
  'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
  'clothes', 150
),
(
  'Leather Bomber Jacket',
  'Genuine leather bomber jacket with ribbed collar and cuffs. A statement piece for every season.',
  199.99,
  'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
  'clothes', 30
),
(
  'Athletic Jogger Set',
  'Matching hoodie and jogger set in moisture-wicking fabric. Ideal for gym or casual wear.',
  89.99,
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
  'clothes', 70
),
(
  'Vintage Denim Jacket',
  'Distressed vintage-wash denim jacket with custom embroidery. A collector''s piece.',
  129.99,
  'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=80',
  'clothes', 45
);

-- PHONES (5 products)
INSERT INTO products (name, description, price, image, category, stock) VALUES
(
  'Nova X Pro Max',
  '6.7" AMOLED display, 200MP triple camera, 5000mAh battery, 5G connectivity. The ultimate flagship experience.',
  1199.99,
  'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80',
  'phones', 50
),
(
  'Spark Ultra 15',
  '6.1" Super Retina XDR display, A17 chip, Triple camera system. Compact powerhouse.',
  999.99,
  'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80',
  'phones', 65
),
(
  'Budget Hero 5G',
  '6.5" FHD+ display, quad-core processor, 48MP camera, 4500mAh battery. Best value mid-range.',
  299.99,
  'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&q=80',
  'phones', 120
),
(
  'Fold Elite Z',
  '7.6" foldable inner display + 6.2" cover display. The future of smartphones is here today.',
  1799.99,
  'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&q=80',
  'phones', 20
),
(
  'Pixel Vision 8',
  'Pure Android experience with Google AI features. Best-in-class night photography. 6.3" display.',
  699.99,
  'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80',
  'phones', 55
);

-- PCS (5 products)
INSERT INTO products (name, description, price, image, category, stock) VALUES
(
  'UltraBook Pro 16',
  'Intel Core i9-14th Gen, 32GB DDR5 RAM, 2TB NVMe SSD, RTX 4070. Professional powerhouse laptop.',
  2499.99,
  'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80',
  'pcs', 25
),
(
  'Gaming Beast RGB',
  'AMD Ryzen 9, RTX 4090, 64GB RAM, 4TB SSD. Dominate every game at 4K ultra settings.',
  3299.99,
  'https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=600&q=80',
  'pcs', 15
),
(
  'Creator Studio All-in-One',
  '32" 4K touch display, M3 Max chip, 96GB unified memory. Built for creators who demand the best.',
  4499.99,
  'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80',
  'pcs', 10
),
(
  'Budget Office Laptop',
  'Intel Core i5, 16GB RAM, 512GB SSD, 15.6" FHD display. Perfect for productivity on a budget.',
  649.99,
  'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&q=80',
  'pcs', 80
),
(
  'Mini PC Powerhouse',
  'Compact AMD Ryzen 7 mini PC, 32GB RAM, 1TB NVMe, Wi-Fi 6E. Full desktop power, tiny footprint.',
  899.99,
  'https://images.unsplash.com/photo-1593640408182-31c228cf69d4?w=600&q=80',
  'pcs', 40
);

