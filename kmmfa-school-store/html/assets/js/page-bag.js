// page-bag.js - the bag: quantity changes, removing a line, the order summary
// and the cash-on-delivery checkout that turns the bag into an order.

(function () {
  KMMFA.initLayout();

  const host = document.getElementById('bag-content');
  const lines = Shop.cartLines();

  if (lines.length === 0) {
    renderEmptyBag();
    return;
  }

  renderBag(lines);
  bindQuantitySelects();
  bindRemoveButtons();
  bindCheckoutForm();

  // ---------- markup ----------

  function renderEmptyBag() {
    host.innerHTML = ''
      + '<div style="padding-top: 56px;">'
      + '  <h1 class="page-title">Your bag</h1>'
      + '  <p class="page-sub">Free delivery on orders over E£750, and free returns within 14 days.</p>'
      + '</div>'
      + '<div class="empty-state">'
      + '  <h2>Your bag is empty.</h2>'
      + '  <p>Add something from the school list and it will show up here.</p>'
      + '  <p style="margin-top: 20px;"><a class="btn" href="store.html">Shop supplies</a></p>'
      + '</div>';
  }

  function renderBag(bagLines) {
    const totals = Shop.cartTotals();
    const user = Shop.currentUser();

    host.innerHTML = ''
      + '<div style="padding-top: 56px;">'
      + '  <h1 class="page-title">Your bag</h1>'
      + '  <p class="page-sub">Free delivery on orders over E£750, and free returns within 14 days.</p>'
      + '</div>'
      + '<div class="bag-layout">'
      + '  <div>' + bagLines.map(bagRow).join('') + '</div>'
      + '  <aside class="summary">'
      + '    <h2>Order summary</h2>'
      + '    <p class="summary-line"><span>Items</span><span>' + totals.items + '</span></p>'
      + '    <p class="summary-line"><span>Delivery</span><span>'
      + (totals.delivery === 0 ? 'Free' : KMMFA.money(totals.delivery)) + '</span></p>'
      + '    <p class="summary-total"><span>Total</span><span>' + KMMFA.money(totals.total) + '</span></p>'
      + '    <form id="checkoutForm">'
      + '      <div class="field">'
      + '        <label for="customer_name">Full name</label>'
      + '        <input type="text" id="customer_name" value="' + (user ? KMMFA.escapeHtml(user.username) : '') + '">'
      + '      </div>'
      + '      <div class="field">'
      + '        <label for="phone">Phone</label>'
      + '        <input type="tel" id="phone" placeholder="01xxxxxxxxx">'
      + '      </div>'
      + '      <div class="field">'
      + '        <label for="address">Delivery address</label>'
      + '        <input type="text" id="address" placeholder="Street, building, city">'
      + '      </div>'
      + '      <button class="btn" type="submit">Place order</button>'
      + '    </form>'
      + '    <p class="summary-note">Cash on delivery. We call to confirm the address before dispatch.'
      + (user ? '' : ' You need to <a href="login.html">sign in</a> to place the order.')
      + '    </p>'
      + '  </aside>'
      + '</div>';
  }

  function bagRow(line) {
    const product = line.product;
    let options = '';
    const max = Math.min(10, Math.max(1, product.stock));
    for (let quantity = 1; quantity <= max; quantity += 1) {
      options += '<option value="' + quantity + '"'
        + (quantity === line.quantity ? ' selected' : '') + '>' + quantity + '</option>';
    }

    return ''
      + '<div class="bag-row">'
      + '  <div class="bag-thumb"><img src="' + KMMFA.escapeHtml(product.image) + '" alt="'
      + KMMFA.escapeHtml(product.name) + '"></div>'
      + '  <div>'
      + '    <p class="bag-name"><a href="product.html?id=' + product.id + '">'
      + KMMFA.escapeHtml(product.name) + '</a></p>'
      + '    <p class="bag-meta">' + KMMFA.money(line.unit) + ' each</p>'
      + '    <div class="bag-controls">'
      + '      <label for="qty-' + product.id + '">Qty</label>'
      + '      <select class="qty-select" id="qty-' + product.id + '" data-quantity-for="' + product.id + '">'
      + options + '</select>'
      + '      <button class="link-button" type="button" data-remove="' + product.id + '">Remove</button>'
      + '    </div>'
      + '  </div>'
      + '  <p class="bag-price">' + KMMFA.money(line.subtotal) + '</p>'
      + '</div>';
  }

  // ---------- behaviour ----------

  function bindQuantitySelects() {
    document.querySelectorAll('[data-quantity-for]').forEach(function (select) {
      select.addEventListener('change', function () {
        Shop.updateCartQuantity(select.getAttribute('data-quantity-for'), select.value);
        window.location.reload();
      });
    });
  }

  function bindRemoveButtons() {
    document.querySelectorAll('[data-remove]').forEach(function (button) {
      button.addEventListener('click', function () {
        Shop.removeFromCart(button.getAttribute('data-remove'));
        Shop.flash('Removed from your bag.', 'info');
        window.location.reload();
      });
    });
  }

  function bindCheckoutForm() {
    document.getElementById('checkoutForm').addEventListener('submit', function (event) {
      event.preventDefault();

      const name = document.getElementById('customer_name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const address = document.getElementById('address').value.trim();

      if (!Shop.currentUser()) {
        Shop.flash('Please sign in first to place your order.', 'warning');
        window.location.href = 'login.html';
        return;
      }

      if (name === '' || phone.length < 8 || address === '') {
        alert('Please fill in your name, a phone number we can reach you on, and the delivery address.');
        return;
      }

      const order = Shop.placeOrder({ customerName: name, phone: phone, address: address });
      if (!order) return;

      Shop.flash('Order #' + order.id + ' placed. Pay cash when it arrives.', 'success');
      window.location.href = 'orders.html';
    });
  }
})();
