# KMMFA School Store

A school-supplies storefront built with plain PHP 8 and MySQL, the same structure and
coding style as the TechNova project (procedural PHP, `mysqli` with prepared
statements, session cart, `header.php` / `footer.php` includes, one `style.css`).

The design follows the big consumer-storefront language: a translucent sticky nav,
one product idea per screen, very large tight headlines, full-bleed product
photography, quiet sections with a lot of white space, and a small multi-column
footer. Product photography is generated for this project and lives in
`assets/images/`.

## What is in it

| Page | What it does |
| --- | --- |
| `index.php` | Home: hero tiles, "The latest", categories, deals |
| `store.php` | All products, category filter, search (`?q=`), deals, price sort |
| `product.php` | Product page with price, stock, quantity, add to bag |
| `cart.php` | Bag, quantity update, remove, order summary, cash-on-delivery checkout |
| `login.php` / `register.php` / `logout.php` | Customer accounts (hashed passwords) |
| `orders.php` | The signed-in customer's orders |
| `admin.php` | Admin: add and delete products, update order status |
| `database.sql` | Schema and seed data (7 categories, 12 products) |

## Run it locally (XAMPP)

1. Copy this folder into `htdocs`, for example `C:\xampp\htdocs\school-store`.
2. Start **Apache** and **MySQL** in the XAMPP control panel.
3. Open `http://localhost/phpmyadmin`, choose **Import**, and import `database.sql`.
4. Open `http://localhost/school-store/`.

Database settings are in `config/db.php`. The four values (host, user, password,
database name) are left blank on purpose, so fill them in before the first run.
On XAMPP they are usually `localhost`, `root`, an empty password and `school_store`.
If they are still blank the site shows a short "Database not configured yet" page.

## Accounts

Nothing ships with a default password. The first account you create on a fresh
database becomes the admin; every account after that is a customer. Create it on
`register.php` right after importing `database.sql`, then sign in and open
`admin.php`.

## Notes

- Prices are in Egyptian pounds (E£). Change `money()` in `config/db.php` to use
  another currency.
- Delivery is E£60 and free over E£750; that rule lives in `cart.php`.
- All output is escaped with `e()`, and every query that takes user input uses a
  prepared statement.
