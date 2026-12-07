// page-login.js - signs a visitor in against the accounts kept in the browser.

(function () {
  KMMFA.initLayout();

  document.getElementById('loginForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const errors = [];

    if (username.length === 0) {
      errors.push('Username is required.');
    } else if (username.length < 3) {
      errors.push('Username must be at least 3 characters.');
    }

    if (password.length === 0) {
      errors.push('Password is required.');
    } else if (password.length < 6) {
      errors.push('Password must be at least 6 characters.');
    }

    if (errors.length > 0) {
      showErrors(errors);
      return;
    }

    const session = Shop.login(username, password);
    if (!session) {
      showErrors(['Invalid username or password.']);
      return;
    }

    Shop.flash('Welcome back, ' + session.username + '.', 'success');
    window.location.href = session.role === 'admin' ? 'admin.html' : 'index.html';
  });

  function showErrors(errors) {
    document.getElementById('errors').innerHTML = '<div class="form-error" role="alert">'
      + errors.map(KMMFA.escapeHtml).join('<br>') + '</div>';
  }
})();
