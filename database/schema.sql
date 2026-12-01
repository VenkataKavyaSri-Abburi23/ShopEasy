-- ShopEasy database (MySQL). Table/column names match what the Java DAOs query.
-- If your existing shopeasy_db already works, you do NOT need to run this.
CREATE DATABASE IF NOT EXISTS shopeasy_db;
USE shopeasy_db;

CREATE TABLE IF NOT EXISTS users (
  id       BIGINT AUTO_INCREMENT PRIMARY KEY,
  name     VARCHAR(100) NOT NULL,
  email    VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role     VARCHAR(20)  NOT NULL DEFAULT 'USER'   -- 'ADMIN' or 'USER'
);

CREATE TABLE IF NOT EXISTS products (
  id           BIGINT AUTO_INCREMENT PRIMARY KEY,
  product_name VARCHAR(150) NOT NULL,
  category     VARCHAR(100),
  price        DOUBLE NOT NULL,
  quantity     INT NOT NULL DEFAULT 0
);

-- Registration only creates USER accounts, so seed one ADMIN to log in with.
INSERT INTO users (name, email, password, role)
SELECT 'Admin', 'admin@shop.com', '123456', 'ADMIN'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'admin@shop.com');
