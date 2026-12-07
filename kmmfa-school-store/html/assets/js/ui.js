// ui.js - shared markup helpers: money, escaping, the header, the footer and
// the product card. Every page calls KMMFA.initLayout() so the nav and footer
// stay identical across the site.

const KMMFA = (function () {
  function money(amount) {
    return 'E£' + Math.round(amount).toLocaleString('en-US');
  }

  // Any text that came from the user or from the store is escaped before it is
  // put into the page, the same job e() does in the PHP version.
  function escapeHtml(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function cartBadge() {
    const count = Shop.cartCount();
    if (count === 0) return '';
    return '<span class="bag-count">' + count + '</span>';
  }

  // Store first, then the main categories that fit the bar, then Deals.
  function navLinks() {
    let html = '';
    CATEGORIES.forEach(function (category) {
      if (NAV_CATEGORY_NAMES.indexOf(category.name) === -1) return;
      html += '<li><a href="store.html?category=' + category.id + '">'
        + escapeHtml(category.name) + '</a></li>';
    });
    return '<li><a href="store.html">Store</a></li>' + html
      + '<li><a href="store.html?sort=deals">Deals</a></li>';
  }

  function accountLinks() {
    const user = Shop.currentUser();
    if (!user) {
      return '<a class="nav-account" href="login.html">Sign in</a>';
    }
    let html = '<a class="nav-account" href="orders.html">' + escapeHtml(user.username) + '</a>';
    if (user.role === 'admin') {
      html += '<a class="nav-account nav-account--admin" href="admin.html">Admin</a>';
    }
    html += '<a class="nav-account" href="#" id="signOutLink">Sign out</a>';
    return html;
  }

  function headerHtml() {
    return ''
      + '<div class="promo-bar">'
      + 'Free delivery on orders over E£750, and free returns within 14 days. '
      + '<a href="store.html">Shop school supplies</a>'
      + '</div>'
      + '<nav class="global-nav">'
      + '  <div class="shell nav-inner">'
      + '    <a class="brand" href="index.html" aria-label="KMMFA home">'
      + '      <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path fill="currentColor" d="M12 2.4 21.2 21H2.8L12 2.4Zm0 4.9L6.2 18.7h11.6L12 7.3Z"/></svg>'
      + '      <span>KMMFA</span>'
      + '    </a>'
      + '    <ul class="nav-links">' + navLinks() + '</ul>'
      + '    <div class="nav-tools">'
      + '      <form class="nav-search" action="store.html" method="get">'
      + '        <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M10.5 3a7.5 7.5 0 1 0 4.55 13.46l4.24 4.24 1.41-1.41-4.24-4.24A7.5 7.5 0 0 0 10.5 3Zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Z"/></svg>'
      + '        <input type="search" name="q" placeholder="Search" aria-label="Search products">'
      + '      </form>'
      + '      <a class="bag-link" href="bag.html" aria-label="Shopping bag">'
      + '        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M7 7V6a5 5 0 0 1 10 0v1h2.2l.9 13.1A2 2 0 0 1 18.1 22H5.9a2 2 0 0 1-2-2.1L4.8 7H7Zm2 0h6V6a3 3 0 0 0-6 0v1Zm-1.9 2-.7 10.9h11.2L17 9H7.1Z"/></svg>'
      + cartBadge()
      + '      </a>'
      + accountLinks()
      + '    </div>'
      + '  </div>'
      + '</nav>';
  }

  function footerHtml() {
    return ''
      + '<footer class="site-footer">'
      + '  <div class="shell">'
      + '    <div class="footer-cols">'
      + '      <div>'
      + '        <p class="footer-head">Shop</p>'
      + '        <ul>'
      + '          <li><a href="store.html">All supplies</a></li>'
      + '          <li><a href="store.html?category=1">Notebooks</a></li>'
      + '          <li><a href="store.html?category=2">Pens &amp; Pencils</a></li>'
      + '          <li><a href="store.html?category=3">Bags</a></li>'
      + '          <li><a href="store.html?category=4">Clothes</a></li>'
      + '        </ul>'
      + '      </div>'
      + '      <div>'
      + '        <p class="footer-head">Account</p>'
      + '        <ul>'
      + '          <li><a href="login.html">Sign in</a></li>'
      + '          <li><a href="register.html">Create account</a></li>'
      + '          <li><a href="orders.html">My orders</a></li>'
      + '          <li><a href="bag.html">Shopping bag</a></li>'
      + '        </ul>'
      + '      </div>'
      + '      <div>'
      + '        <p class="footer-head">Help</p>'
      + '        <ul>'
      + '          <li><a href="store.html">Delivery</a></li>'
      + '          <li><a href="store.html">Returns</a></li>'
      + '          <li><a href="store.html">School lists</a></li>'
      + '          <li><a href="store.html">Contact</a></li>'
      + '        </ul>'
      + '      </div>'
      + '      <div>'
      + '        <p class="footer-head">About KMMFA</p>'
      + '        <ul>'
      + '          <li><a href="index.html">Our store</a></li>'
      + '          <li><a href="index.html">Materials</a></li>'
      + '          <li><a href="index.html">Sustainability</a></li>'
      + '        </ul>'
      + '      </div>'
      + '      <div>'
      + '        <p class="footer-head">Visit</p>'
      + '        <ul>'
      + '          <li>KMMFA School Store</li>'
      + '          <li>12 El Merghany St, Heliopolis</li>'
      + '          <li>Cairo, Egypt</li>'
      + '          <li>support@kmmfa.school</li>'
      + '          <li>+20 100 000 0000</li>'
      + '        </ul>'
      + '      </div>'
      + '    </div>'
      + '    <p class="footer-legal">'
      + '      Cash on delivery across Egypt. Prices include VAT. Free returns within 14 days of delivery.'
      + '      <span>Copyright &copy; ' + new Date().getFullYear() + ' KMMFA School Store. All rights reserved.</span>'
      + '    </p>'
      + '  </div>'
      + '</footer>';
  }

  // One product tile, used on the home page, the store page and product pages.
  function productCard(product) {
    const price = Shop.finalPrice(product);
    const soldOut = product.stock <= 0;
    let priceHtml = money(price);
    if (product.discount > 0) {
      priceHtml += ' <span class="price-was">' + money(product.price) + '</span>'
        + ' <span class="price-save">Save ' + product.discount + '%</span>';
    }
    return ''
      + '<article class="card">'
      + '  <a class="card-media" href="product.html?id=' + product.id + '">'
      + '    <img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.name) + '">'
      + '  </a>'
      + '  <p class="card-cat">' + escapeHtml(Shop.categoryName(product.categoryId)) + '</p>'
      + '  <h3><a href="product.html?id=' + product.id + '">' + escapeHtml(product.name) + '</a></h3>'
      + '  <p class="card-tagline">' + escapeHtml(product.tagline) + '</p>'
      + '  <p class="card-price">' + priceHtml + '</p>'
      + '  <div class="card-actions">'
      + '    <a class="btn btn--small" href="product.html?id=' + product.id + '">Buy</a>'
      + '    <button class="btn btn--ghost btn--small" type="button" data-add-to-bag="' + product.id + '"'
      + (soldOut ? ' disabled' : '') + '>' + (soldOut ? 'Sold out' : 'Add to bag') + '</button>'
      + '  </div>'
      + '</article>';
  }

  // Wires every "Add to bag" button that productCard() rendered.
  function bindAddToBagButtons() {
    document.querySelectorAll('[data-add-to-bag]').forEach(function (button) {
      button.addEventListener('click', function () {
        Shop.addToCart(button.getAttribute('data-add-to-bag'), 1);
        Shop.flash('Added to your bag.', 'success');
        window.location.href = 'bag.html';
      });
    });
  }

  function showFlash() {
    const message = Shop.takeFlash();
    if (!message) return;
    const host = document.getElementById('flash');
    if (!host) return;
    host.innerHTML = '<div class="notice notice--' + escapeHtml(message.type) + '">'
      + escapeHtml(message.message) + '</div>';
  }

  // Draws the shared chrome and hooks up the sign out link.
  function initLayout() {
    const header = document.getElementById('site-header');
    const footer = document.getElementById('site-footer');
    if (header) header.innerHTML = headerHtml();
    if (footer) footer.innerHTML = footerHtml();

    const signOut = document.getElementById('signOutLink');
    if (signOut) {
      signOut.addEventListener('click', function (event) {
        event.preventDefault();
        Shop.logout();
        Shop.flash('You are signed out.', 'info');
        window.location.href = 'index.html';
      });
    }

    showFlash();
  }

  // Reads ?name=value from the address bar.
  function queryParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name) || '';
  }

  return {
    money: money,
    escapeHtml: escapeHtml,
    productCard: productCard,
    bindAddToBagButtons: bindAddToBagButtons,
    initLayout: initLayout,
    showFlash: showFlash,
    queryParam: queryParam
  };
})();
