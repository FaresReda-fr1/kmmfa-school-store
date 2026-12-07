// page-store.js - the listing page: category filter, search, deals and sorting.
// Everything is read from the address bar, the same way the PHP page reads $_GET.

(function () {
  KMMFA.initLayout();

  const categoryId = Number(KMMFA.queryParam('category')) || 0;
  const search = KMMFA.queryParam('q').trim();
  const sort = KMMFA.queryParam('sort');

  renderCategoryPills(categoryId, sort);
  syncSortForm(categoryId, search, sort);

  const results = filterProducts(categoryId, search, sort);
  renderProducts(results, categoryId, search);
  KMMFA.bindAddToBagButtons();

  // ---------- filter pills ----------

  function renderCategoryPills(activeCategoryId, activeSort) {
    let html = '<a class="pill ' + (activeCategoryId === 0 && activeSort !== 'deals' ? 'pill--on' : '')
      + '" href="store.html">All supplies</a>';

    CATEGORIES.forEach(function (category) {
      const isActive = activeCategoryId === category.id;
      html += '<a class="pill ' + (isActive ? 'pill--on' : '') + '" href="store.html?category='
        + category.id + '">' + KMMFA.escapeHtml(category.name) + '</a>';
    });

    html += '<a class="pill ' + (activeSort === 'deals' ? 'pill--on' : '') + '" href="store.html?sort=deals">Deals</a>';
    document.getElementById('category-pills').innerHTML = html;
  }

  // ---------- sort menu ----------

  function syncSortForm(activeCategoryId, activeSearch, activeSort) {
    const select = document.getElementById('sort-select');
    document.getElementById('sort-category').value = activeCategoryId || '';
    document.getElementById('sort-search').value = activeSearch;
    select.value = ['deals', 'price_asc', 'price_desc'].indexOf(activeSort) !== -1 ? activeSort : '';
    select.addEventListener('change', function () {
      select.form.submit();
    });
  }

  // ---------- filtering and sorting ----------

  function filterProducts(activeCategoryId, activeSearch, activeSort) {
    let list = Shop.products();

    if (activeCategoryId > 0) {
      list = list.filter(function (product) {
        return product.categoryId === activeCategoryId;
      });
    }

    if (activeSearch !== '') {
      const needle = activeSearch.toLowerCase();
      list = list.filter(function (product) {
        const haystack = (product.name + ' ' + product.description + ' ' + product.tagline).toLowerCase();
        return haystack.indexOf(needle) !== -1;
      });
    }

    if (activeSort === 'deals') {
      list = list.filter(function (product) {
        return product.discount > 0;
      });
      list.sort(function (a, b) {
        return b.discount - a.discount || a.id - b.id;
      });
    } else if (activeSort === 'price_asc') {
      list.sort(function (a, b) {
        return Shop.finalPrice(a) - Shop.finalPrice(b);
      });
    } else if (activeSort === 'price_desc') {
      list.sort(function (a, b) {
        return Shop.finalPrice(b) - Shop.finalPrice(a);
      });
    } else {
      list.sort(function (a, b) {
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a.id - b.id;
      });
    }

    return list;
  }

  // ---------- results ----------

  function renderProducts(list, activeCategoryId, activeSearch) {
    let countText = list.length + (list.length === 1 ? ' product' : ' products');

    if (activeCategoryId > 0) {
      countText += ' in ' + Shop.categoryName(activeCategoryId);
    }
    if (activeSearch !== '') {
      countText += ' for "' + activeSearch + '"';
    }
    document.getElementById('filter-count').textContent = countText;

    const grid = document.getElementById('product-grid');

    if (list.length === 0) {
      grid.innerHTML = ''
        + '<div class="empty-state" style="grid-column: 1 / -1;">'
        + '  <h2>Nothing here yet.</h2>'
        + '  <p>Try another category, or search for a different item.</p>'
        + '  <p style="margin-top: 20px;"><a class="btn" href="store.html">Shop all supplies</a></p>'
        + '</div>';
      return;
    }

    grid.innerHTML = list.map(KMMFA.productCard).join('');
  }
})();
