# KMMFA School Store - static version

A browser-only version of the KMMFA school store. Plain HTML, CSS and JavaScript:
no PHP, no database, no build step. Open `index.html` in a browser and the whole
shop works.

## How to open it

Double-click `index.html`, or drag it into a browser window. Every page is a
normal `.html` file and the links between them are relative, so the folder can
sit anywhere.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Home page: hero tiles, "The latest", categories, deals |
| `store.html` | All products, with category filter, search, deals and sorting |
| `product.html` | One product, with quantity and add to bag |
| `bag.html` | The bag, order summary and the cash-on-delivery checkout |
| `login.html` | Sign in |
| `register.html` | Create an account |
| `orders.html` | The signed-in customer's orders and their status |
| `admin.html` | Admin: stats, add and delete products, change order status |

## Files

```
index.html  store.html  product.html  bag.html
login.html  register.html  orders.html  admin.html
assets/css/style.css        one stylesheet for the whole site
assets/images/              product and hero photos
assets/js/data.js           categories, the 12 products, the empty user list
assets/js/storage.js        localStorage wrapper + the shop rules (Shop)
assets/js/ui.js             money, escaping, header, footer, product card
assets/js/page-*.js         one small script per page
```

The three shared files load on every page in this order: `data.js`, `storage.js`,
`ui.js`, then the page's own `page-*.js`.

## How the data works

Everything lives in the browser's `localStorage` under the `kmmfa_` prefix:
products, cart, accounts, session and orders. `storage.js` wraps it so the pages
still work in a browser that blocks storage for local files (an in-memory copy is
used instead, but then data does not survive a page change).

Because there is no server, accounts and passwords are stored in plain text in
the browser and orders are shared by everyone using that browser. The PHP version
in the other folder uses `password_hash()`, sessions and MySQL instead.

## Accounts

No accounts are shipped, so nothing starts with a known password. The first
account you create on `register.html` becomes the admin (it is the only one that
can open `admin.html`); every account after that is a customer.

## Shop rules

- Prices are in Egyptian pounds (E£), set in `data.js`.
- Delivery is E£60, free on orders of E£750 or more (`Shop.cartTotals`).
- Payment is cash on delivery; placing an order writes it to `localStorage` with
  the status `pending`.
- An admin can move an order to `confirmed`, `shipped` or `cancelled`.
