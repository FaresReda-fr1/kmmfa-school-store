// page-home.js - fills the three product rails on the home page:
// "The latest", "Shop by category" and the deals band.

(function () {
  KMMFA.initLayout();

  const products = Shop.products();

  // Featured products first, then the rest by id.
  const latest = products
    .slice()
    .sort(function (a, b) {
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a.id - b.id;
    })
    .slice(0, 4);

  // Biggest discount first, only products that are actually on offer.
  const deals = products
    .filter(function (product) {
      return product.discount > 0;
    })
    .sort(function (a, b) {
      return b.discount - a.discount || a.id - b.id;
    })
    .slice(0, 4);

  document.getElementById('latest').innerHTML = latest.map(KMMFA.productCard).join('');
  document.getElementById('deals').innerHTML = deals.map(KMMFA.productCard).join('');

  // One tile per category, with how many products sit inside it.
  document.getElementById('categories').innerHTML = CATEGORIES.map(function (category) {
    const count = products.filter(function (product) {
      return product.categoryId === category.id;
    }).length;
    return ''
      + '<a class="category-tile" href="store.html?category=' + category.id + '">'
      + '  <span class="category-name">' + KMMFA.escapeHtml(category.name) + '</span>'
      + '  <span class="category-count">' + count + (count === 1 ? ' product' : ' products') + '</span>'
      + '  <span class="category-go">Shop <span class="chev">&rsaquo;</span></span>'
      + '</a>';
  }).join('');

  KMMFA.bindAddToBagButtons();
})();
