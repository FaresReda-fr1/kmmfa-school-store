CREATE DATABASE IF NOT EXISTS school_store CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE school_store;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('customer', 'admin') NOT NULL DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT NOT NULL,
  name VARCHAR(150) NOT NULL,
  tagline VARCHAR(120) NOT NULL DEFAULT '',
  description TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  discount TINYINT NOT NULL DEFAULT 0,
  stock INT NOT NULL DEFAULT 0,
  image VARCHAR(255) NOT NULL,
  is_top_sale TINYINT(1) NOT NULL DEFAULT 0,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  customer_name VARCHAR(100) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  address VARCHAR(255) NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  status ENUM('pending', 'confirmed', 'shipped', 'cancelled') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  unit_price DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT IGNORE INTO categories (id, name) VALUES
  (1, 'Notebooks'),
  (2, 'Pens & Pencils'),
  (3, 'Bags'),
  (4, 'Clothes'),
  (5, 'Art & Craft'),
  (6, 'Lunch & Drink'),
  (7, 'Tech & Calculators');

INSERT INTO products (id, category_id, name, tagline, description, price, discount, stock, image, is_top_sale) VALUES
  (1, 1, 'Aero Notebook A5', 'Thin. Light. Every page.', 'A5 hardcover notebook with 160 pages of 90gsm paper that does not bleed through. Lies flat when open, so it is comfortable to write in for a whole lesson.', 249.00, 0, 40, 'assets/images/p-notebook.jpg', 1),
  (2, 2, 'Gel Pen Set (6)', 'Six colours. One smooth line.', 'Six gel pens in navy, sage, sand, blush, graphite and cream. 0.5mm tip, quick-dry ink, and a clip that survives a school bag.', 189.00, 15, 60, 'assets/images/p-pens.jpg', 1),
  (3, 2, 'Graphite Pencil Set (12)', 'Sharp. Dark. Steady.', 'Twelve graphite pencils from 2H to 8B in a metal case. Cedar wood sharpens cleanly, so the tip holds through a full page.', 129.00, 0, 80, 'assets/images/p-pencils.jpg', 0),
  (4, 2, 'Canvas Pencil Case', 'Everything in its place.', 'Sage canvas pencil case with a metal zip and a flat base so it stands up on the desk. Holds around 30 pens and a sharpener.', 199.00, 10, 35, 'assets/images/p-pencilcase.jpg', 0),
  (5, 3, 'Everyday Backpack 22L', 'Carries everything. Weighs next to nothing.', '22-litre school backpack in water-resistant navy canvas. Padded laptop sleeve, two side pockets and a reinforced base for the books that weigh the most.', 1299.00, 15, 18, 'assets/images/p-backpack.jpg', 1),
  (6, 4, 'School Polo Shirt', 'Soft cotton. All year.', 'White cotton polo with a navy collar and a two-button placket. Pre-shrunk, so it keeps its shape wash after wash.', 449.00, 0, 50, 'assets/images/p-polo.jpg', 0),
  (7, 4, 'School Crewneck Sweater', 'Warm without the weight.', 'Navy crewneck sweater in a cotton blend that does not itch. Ribbed cuffs and hem, cut to sit over a polo shirt.', 599.00, 10, 30, 'assets/images/p-sweater.jpg', 0),
  (8, 5, 'Colour Tin 24', 'Every colour you need.', 'Twenty-four coloured pencils in a metal tin, arranged in order so you can find the shade you want without hunting. Soft core, strong pigment.', 349.00, 20, 22, 'assets/images/p-artset.jpg', 1),
  (9, 7, 'Scientific Calculator', 'Every function. One screen.', 'Scientific calculator with a two-line display, 240 functions and a slide-on cover. Runs on solar and battery, so it never dies mid-exam.', 549.00, 0, 26, 'assets/images/p-calculator.jpg', 0),
  (10, 6, 'Insulated Bottle 600 ml', 'Cold water, all day.', 'Double-wall stainless steel bottle that keeps water cold for 24 hours. Matte finish, leak-proof cap, fits a side pocket.', 279.00, 0, 45, 'assets/images/p-bottle.jpg', 0),
  (11, 6, 'Insulated Lunch Box', 'Lunch, still warm at noon.', 'Sand-beige insulated lunch box with a soft handle and a removable divider. Wipe-clean lining, fits a sandwich box and a flask.', 329.00, 10, 20, 'assets/images/p-lunchbox.jpg', 0),
  (12, 5, 'Geometry Set', 'Draw it exactly.', 'Metal compass, protractor, two set squares and a 30cm ruler in one case. The compass holds its radius, so circles close properly.', 149.00, 0, 55, 'assets/images/p-geometry.jpg', 0)
ON DUPLICATE KEY UPDATE id = id;
