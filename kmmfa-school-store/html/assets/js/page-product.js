// page-product.js - one product page: big image, price, stock, quantity and
// "Add to bag", plus the related products from the same category.

(function () {
  KMMFA.initLayout();

  const productId = Number(KMMFA.queryParam('id'));
  const product = Shop.productById(productId);
  const detail = document.getElementById('product-detail');

  if (!product) {
    document.title = 'Product not found | KMMFA School Store';
    detail.innerHTML = ''
      + '<div class="empty-state">'
      + '  <h2>We cannot find that item.</h2>'
      + '  <p>It may have sold out or moved.</p>'
      + '  <p style="margin-top: 20px;"><a class="btn" href="store.html">Back to the store</a></p>'
      + '</div>';
    return;
  }

  document.title = product.name + ' | KMMFA School Store';

  const price = Shop.finalPrice(product);
  const inStock = product.stock > 0;

  let priceHtml = KMMFA.money(price);
  if (product.discount > 0) {
    priceHtml += ' <span class="price-was">' + KMMFA.money(product.price) + '</span>'
      + ' <span class="price-save">Save ' + product.discount + '%</span>';
  }

  const buyBlock = inStock
    ? ''
      + '<form class="buy-row" id="buyForm">'
      + '  <input class="qty-input" type="number" id="quantity" value="1" min="1" max="' + product.stock + '" aria-label="Quantity">'
      + '  <button class="btn" type="submit">Add to bag</button>'
      + '  <a class="btn btn--ghost" href="bag.html">View bag</a>'
      + '</form>'
    : '<p style="margin-top: 26px;"><a class="btn btn--ghost" href="store.html">See what is in stock</a></p>';

  detail.innerHTML = ''
    + '<div class="pdp">'
    + '  <div class="pdp-media">'
    + '    <img src="' + KMMFA.escapeHtml(product.image) + '" alt="' + KMMFA.escapeHtml(product.name) + '">'
    + '  </div>'
    + '  <div class="pdp-info">'
    + '    <p class="eyebrow">' + KMMFA.escapeHtml(Shop.categoryName(product.categoryId)) + '</p>'
    + '    <h1>' + KMMFA.escapeHtml(product.name) + '</h1>'
    + '    <p class="pdp-tagline">' + KMMFA.escapeHtml(product.tagline) + '</p>'
    + '    <p class="pdp-price">' + priceHtml + '</p>'
    + '    <p class="pdp-desc">' + KMMFA.escapeHtml(product.description) + '</p>'
    + '    <p class="pdp-stock"><strong>' + (inStock ? 'In stock' : 'Sold out') + '</strong>'
    + (inStock ? ' &middot; ' + product.stock + ' left' : '') + '</p>'
    + buyBlock
    + '    <ul class="pdp-perks">'
    + '      <li><span>Free delivery</span> on orders over E£750</li>'
    + '      <li><span>Free returns</span> within 14 days</li>'
    + '      <li><span>Cash on delivery</span> anywhere in Egypt</li>'
    + '    </ul>'
    + '  </div>'
    + '</div>';

  if (inStock) {
    document.getElementById('buyForm').addEventListener('submit', function (event) {
      event.preventDefault();
      const quantity = Math.max(1, Number(document.getElementById('quantity').value) || 1);
      Shop.addToCart(product.id, quantity);
      Shop.flash('Added to your bag.', 'success');
      window.location.href = 'bag.html';
    });
  }

  renderRelated(product);
  KMMFA.bindAddToBagButtons();

  // ---------- related products ----------

  function renderRelated(current) {
    const related = Shop.products().filter(function (item) {
      return item.categoryId === current.categoryId && item.id !== current.id;
    }).slice(0, 4);

    if (related.length === 0) return;

    document.getElementById('related').innerHTML = ''
      + '<section class="section" style="padding-top: 0;">'
      + '  <div class="section-head"><h2>You may also like.</h2></div>'
      + '  <div class="grid grid--4">' + related.map(KMMFA.productCard).join('') + '</div>'
      + '</section>';
  }
})();
