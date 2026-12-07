// page-orders.js - the signed-in customer's orders, newest first.

(function () {
  KMMFA.initLayout();

  const host = document.getElementById('orders-list');
  const user = Shop.currentUser();

  if (!user) {
    host.innerHTML = ''
      + '<div class="empty-state">'
      + '  <h2>Sign in to see your orders.</h2>'
      + '  <p>Your order history lives in this browser, so it follows your account.</p>'
      + '  <p style="margin-top: 20px;"><a class="btn" href="login.html">Sign in</a></p>'
      + '</div>';
    return;
  }

  const orders = Shop.ordersForCurrentUser().slice().sort(function (a, b) {
    return b.id - a.id;
  });

  if (orders.length === 0) {
    host.innerHTML = ''
      + '<div class="empty-state">'
      + '  <h2>No orders yet.</h2>'
      + '  <p>When you place an order it will appear here with its status.</p>'
      + '  <p style="margin-top: 20px;"><a class="btn" href="store.html">Shop supplies</a></p>'
      + '</div>';
    return;
  }

  host.innerHTML = '<div class="orders">' + orders.map(orderCard).join('') + '</div>';

  function orderCard(order) {
    const placed = new Date(order.createdAt).toLocaleString('en-GB');
    return ''
      + '<article class="order-card">'
      + '  <div class="order-head">'
      + '    <div>'
      + '      <h2>Order #' + order.id + '</h2>'
      + '      <p class="order-date">' + KMMFA.escapeHtml(placed) + '</p>'
      + '    </div>'
      + '    <span class="order-status order-status--' + KMMFA.escapeHtml(order.status) + '">'
      + KMMFA.escapeHtml(order.status) + '</span>'
      + '  </div>'
      + '  <ul class="order-items">'
      + order.items.map(function (item) {
        return '<li><span>' + KMMFA.escapeHtml(item.name) + ' &times; ' + item.quantity + '</span>'
          + '<span>' + KMMFA.money(item.unit * item.quantity) + '</span></li>';
      }).join('')
      + '  </ul>'
      + '  <div class="order-foot">'
      + '    <span>Deliver to ' + KMMFA.escapeHtml(order.address) + ' &middot; '
      + KMMFA.escapeHtml(order.phone) + '</span>'
      + '    <strong>' + KMMFA.money(order.total) + '</strong>'
      + '  </div>'
      + '</article>';
  }
})();
