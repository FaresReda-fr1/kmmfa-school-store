// page-admin.js - the admin panel: stats, adding and deleting products, and
// moving an order through its statuses. All of it writes to the same browser
// store the shop reads from, so the change shows on the next page load.

(function () {
  KMMFA.initLayout();

  const user = Shop.currentUser();
  const isAdmin = user && user.role === 'admin';

  document.getElementById('admin-guard').hidden = isAdmin;
  document.getElementById('admin-panel').hidden = !isAdmin;
  if (!isAdmin) return;

  fillCategorySelect();
  renderAll();
  bindAddProductForm();

  // ---------- stats, tables ----------

  function renderAll() {
    const products = Shop.products();
    const orders = Shop.orders();

    const revenue = orders.reduce(function (total, order) {
      return order.status === 'cancelled' ? total : total + order.total;
    }, 0);
    const lowStock = products.filter(function (product) {
      return product.stock < 10;
    }).length;

    document.getElementById('stat-products').textContent = products.length;
    document.getElementById('stat-orders').textContent = orders.length;
    document.getElementById('stat-revenue').textContent = KMMFA.money(revenue);
    document.getElementById('stat-low-stock').textContent = lowStock;

    renderProductsTable(products);
    renderOrdersTable(orders);
  }

  function renderProductsTable(products) {
    document.getElementById('products-count').textContent = products.length + ' in the catalogue';
    document.getElementById('products-body').innerHTML = products.map(function (product) {
      return ''
        + '<tr>'
        + '  <td><img src="' + KMMFA.escapeHtml(product.image) + '" alt=""></td>'
        + '  <td>' + KMMFA.escapeHtml(product.name) + '</td>'
        + '  <td>' + KMMFA.escapeHtml(Shop.categoryName(product.categoryId)) + '</td>'
        + '  <td>' + KMMFA.money(product.price) + '</td>'
        + '  <td>' + product.discount + '%</td>'
        + '  <td>' + product.stock + '</td>'
        + '  <td>' + (product.featured ? 'Yes' : '&mdash;') + '</td>'
        + '  <td><button class="link-button" type="button" data-delete-product="'
        + product.id + '">Delete</button></td>'
        + '</tr>';
    }).join('');

    document.querySelectorAll('[data-delete-product]').forEach(function (button) {
      button.addEventListener('click', function () {
        const id = button.getAttribute('data-delete-product');
        if (!confirm('Delete this product?')) return;
        Shop.deleteProduct(id);
        Shop.flash('Product deleted.', 'info');
        renderAll();
      });
    });
  }

  function renderOrdersTable(orders) {
    document.getElementById('orders-count').textContent = orders.length + ' placed';

    if (orders.length === 0) {
      document.getElementById('orders-body').innerHTML = '<tr><td colspan="6">No orders yet.</td></tr>';
      return;
    }

    document.getElementById('orders-body').innerHTML = orders.slice().sort(function (a, b) {
      return b.id - a.id;
    }).map(function (order) {
      const placed = new Date(order.createdAt).toLocaleString('en-GB');
      let options = '';
      ['pending', 'confirmed', 'shipped', 'cancelled'].forEach(function (status) {
        options += '<option value="' + status + '"'
          + (order.status === status ? ' selected' : '') + '>'
          + status.charAt(0).toUpperCase() + status.slice(1) + '</option>';
      });

      return ''
        + '<tr>'
        + '  <td>#' + order.id + '<br><span class="order-date">' + KMMFA.escapeHtml(placed) + '</span></td>'
        + '  <td>' + KMMFA.escapeHtml(order.customerName) + '</td>'
        + '  <td>' + KMMFA.escapeHtml(order.phone) + '</td>'
        + '  <td>' + KMMFA.escapeHtml(order.address) + '</td>'
        + '  <td>' + KMMFA.money(order.total) + '</td>'
        + '  <td><select class="status-select" data-status-for="' + order.id + '">'
        + options + '</select></td>'
        + '</tr>';
    }).join('');

    document.querySelectorAll('[data-status-for]').forEach(function (select) {
      select.addEventListener('change', function () {
        Shop.setOrderStatus(select.getAttribute('data-status-for'), select.value);
        Shop.flash('Order #' + select.getAttribute('data-status-for') + ' updated.', 'success');
        renderAll();
      });
    });
  }

  // ---------- add a product ----------

  function fillCategorySelect() {
    document.getElementById('categoryId').innerHTML = CATEGORIES.map(function (category) {
      return '<option value="' + category.id + '">' + KMMFA.escapeHtml(category.name) + '</option>';
    }).join('');
  }

  function bindAddProductForm() {
    document.getElementById('addProductForm').addEventListener('submit', function (event) {
      event.preventDefault();

      const name = document.getElementById('name').value.trim();
      const price = Number(document.getElementById('price').value);

      if (name === '' || !(price > 0)) {
        alert('A product needs a name and a price above zero.');
        return;
      }

      Shop.addProduct({
        categoryId: Number(document.getElementById('categoryId').value),
        name: name,
        tagline: document.getElementById('tagline').value.trim(),
        description: document.getElementById('description').value.trim(),
        price: price,
        discount: Number(document.getElementById('discount').value) || 0,
        stock: Number(document.getElementById('stock').value) || 0,
        image: document.getElementById('image').value.trim() || 'assets/images/p-notebook.jpg',
        featured: document.getElementById('featured').value === 'yes'
      });

      event.target.reset();
      Shop.flash('Product added.', 'success');
      renderAll();
      KMMFA.showFlash();
    });
  }
})();
