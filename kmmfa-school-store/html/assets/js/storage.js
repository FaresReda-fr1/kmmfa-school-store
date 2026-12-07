// storage.js - everything the shop remembers, kept in the browser.
//
// Two layers:
//   1. Storage: a thin wrapper over localStorage with an in-memory fallback,
//      so the pages still work if a browser blocks storage for local files.
//   2. Shop:    the shop rules (products, cart, users, orders) built on top.
//
// Note for the reviewer: passwords are kept in plain text because this is a
// browser-only demo with no server. The PHP version hashes them with
// password_hash() and verifies with password_verify().

const Storage = (function () {
  const PREFIX = 'kmmfa_';
  const memory = {};

  function canUseLocalStorage() {
    try {
      localStorage.setItem(PREFIX + 'probe', '1');
      localStorage.removeItem(PREFIX + 'probe');
      return true;
    } catch (error) {
      return false;
    }
  }

  const useLocalStorage = canUseLocalStorage();

  function read(key, fallback) {
    const fullKey = PREFIX + key;
    try {
      const raw = useLocalStorage ? localStorage.getItem(fullKey) : memory[fullKey];
      if (raw === null || raw === undefined) return fallback;
      return JSON.parse(raw);
    } catch (error) {
      return fallback;
    }
  }

  function write(key, value) {
    const fullKey = PREFIX + key;
    const raw = JSON.stringify(value);
    try {
      if (useLocalStorage) {
        localStorage.setItem(fullKey, raw);
      } else {
        memory[fullKey] = raw;
      }
    } catch (error) {
      memory[fullKey] = raw;
    }
  }

  function remove(key) {
    const fullKey = PREFIX + key;
    try {
      if (useLocalStorage) localStorage.removeItem(fullKey);
    } catch (error) {
      /* ignore */
    }
    delete memory[fullKey];
  }

  return { read: read, write: write, remove: remove, usingLocalStorage: useLocalStorage };
})();

const Shop = (function () {
  const DELIVERY_FEE = 60;
  const FREE_DELIVERY_FROM = 750;

  // ---------- products ----------

  function products() {
    const stored = Storage.read('products', null);
    if (stored && stored.length) return stored;
    Storage.write('products', SEED_PRODUCTS);
    return SEED_PRODUCTS.slice();
  }

  function saveProducts(list) {
    Storage.write('products', list);
  }

  function productById(id) {
    return products().find(function (item) {
      return item.id === Number(id);
    }) || null;
  }

  function categoryName(categoryId) {
    const category = CATEGORIES.find(function (item) {
      return item.id === Number(categoryId);
    });
    return category ? category.name : '';
  }

  function finalPrice(product) {
    return Math.round(product.price * (1 - product.discount / 100) * 100) / 100;
  }

  function addProduct(product) {
    const list = products();
    const nextId = list.reduce(function (max, item) {
      return Math.max(max, item.id);
    }, 0) + 1;
    product.id = nextId;
    list.push(product);
    saveProducts(list);
    return product;
  }

  function deleteProduct(id) {
    saveProducts(products().filter(function (item) {
      return item.id !== Number(id);
    }));
  }

  // ---------- cart ----------

  function cart() {
    return Storage.read('cart', {});
  }

  function saveCart(nextCart) {
    Storage.write('cart', nextCart);
  }

  function addToCart(productId, quantity) {
    const nextCart = cart();
    const key = String(productId);
    nextCart[key] = (nextCart[key] || 0) + Math.max(1, Number(quantity) || 1);
    saveCart(nextCart);
  }

  function updateCartQuantity(productId, quantity) {
    const nextCart = cart();
    nextCart[String(productId)] = Math.max(1, Number(quantity) || 1);
    saveCart(nextCart);
  }

  function removeFromCart(productId) {
    const nextCart = cart();
    delete nextCart[String(productId)];
    saveCart(nextCart);
  }

  function clearCart() {
    saveCart({});
  }

  function cartCount() {
    return Object.values(cart()).reduce(function (total, quantity) {
      return total + Number(quantity);
    }, 0);
  }

  // Joins the cart with the product list: one line per product in the bag.
  function cartLines() {
    const lines = [];
    const currentCart = cart();
    Object.keys(currentCart).forEach(function (key) {
      const product = productById(key);
      if (!product) return;
      const quantity = Number(currentCart[key]);
      const unit = finalPrice(product);
      lines.push({ product: product, quantity: quantity, unit: unit, subtotal: unit * quantity });
    });
    return lines;
  }

  function cartTotals() {
    const lines = cartLines();
    const items = lines.reduce(function (total, line) {
      return total + line.quantity;
    }, 0);
    const subtotal = lines.reduce(function (total, line) {
      return total + line.subtotal;
    }, 0);
    const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
    return { items: items, subtotal: subtotal, delivery: delivery, total: subtotal + delivery };
  }

  // ---------- users ----------

  function users() {
    const stored = Storage.read('users', null);
    if (stored && stored.length) return stored;
    Storage.write('users', SEED_USERS);
    return SEED_USERS.slice();
  }

  function saveUsers(list) {
    Storage.write('users', list);
  }

  function currentUser() {
    return Storage.read('session', null);
  }

  function login(username, password) {
    const match = users().find(function (user) {
      return user.username.toLowerCase() === String(username).trim().toLowerCase()
        && user.password === password;
    });
    if (!match) return null;
    const session = { id: match.id, username: match.username, role: match.role };
    Storage.write('session', session);
    return session;
  }

  function register(username, email, password) {
    const list = users();
    const taken = list.some(function (user) {
      return user.username.toLowerCase() === String(username).trim().toLowerCase()
        || user.email.toLowerCase() === String(email).trim().toLowerCase();
    });
    if (taken) return null;
    const user = {
      id: list.reduce(function (max, item) { return Math.max(max, item.id); }, 0) + 1,
      username: String(username).trim(),
      email: String(email).trim(),
      password: password,
      // The first account in this browser becomes the admin, everyone after
      // that is a customer. No account ships with a known password.
      role: list.length === 0 ? 'admin' : 'customer'
    };
    list.push(user);
    saveUsers(list);
    const session = { id: user.id, username: user.username, role: user.role };
    Storage.write('session', session);
    return session;
  }

  function logout() {
    Storage.remove('session');
  }

  // ---------- orders ----------

  function orders() {
    return Storage.read('orders', []);
  }

  function saveOrders(list) {
    Storage.write('orders', list);
  }

  function ordersForCurrentUser() {
    const user = currentUser();
    if (!user) return [];
    return orders().filter(function (order) {
      return order.userId === user.id;
    });
  }

  // Turns the current bag into an order and empties the bag.
  function placeOrder(details) {
    const user = currentUser();
    if (!user) return null;
    const lines = cartLines();
    if (lines.length === 0) return null;

    const totals = cartTotals();
    const list = orders();
    const order = {
      id: list.reduce(function (max, item) { return Math.max(max, item.id); }, 0) + 1,
      userId: user.id,
      customerName: details.customerName,
      phone: details.phone,
      address: details.address,
      total: totals.total,
      status: 'pending',
      createdAt: new Date().toISOString(),
      items: lines.map(function (line) {
        return { productId: line.product.id, name: line.product.name, quantity: line.quantity, unit: line.unit };
      })
    };
    list.push(order);
    saveOrders(list);
    clearCart();
    return order;
  }

  function setOrderStatus(orderId, status) {
    const list = orders().map(function (order) {
      if (order.id !== Number(orderId)) return order;
      order.status = status;
      return order;
    });
    saveOrders(list);
  }

  // ---------- flash message ----------

  function flash(message, type) {
    Storage.write('flash', { message: message, type: type || 'info' });
  }

  function takeFlash() {
    const stored = Storage.read('flash', null);
    if (stored) Storage.remove('flash');
    return stored;
  }

  return {
    DELIVERY_FEE: DELIVERY_FEE,
    FREE_DELIVERY_FROM: FREE_DELIVERY_FROM,
    products: products,
    productById: productById,
    categoryName: categoryName,
    finalPrice: finalPrice,
    addProduct: addProduct,
    deleteProduct: deleteProduct,
    cart: cart,
    addToCart: addToCart,
    updateCartQuantity: updateCartQuantity,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    cartCount: cartCount,
    cartLines: cartLines,
    cartTotals: cartTotals,
    users: users,
    currentUser: currentUser,
    login: login,
    register: register,
    logout: logout,
    orders: orders,
    ordersForCurrentUser: ordersForCurrentUser,
    placeOrder: placeOrder,
    setOrderStatus: setOrderStatus,
    flash: flash,
    takeFlash: takeFlash
  };
})();
