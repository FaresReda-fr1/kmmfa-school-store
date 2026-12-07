// page-register.js - creates a customer account in the browser store and signs
// the new customer in straight away.

(function () {
  KMMFA.initLayout();

  document.getElementById('registerForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const errors = [];

    if (username.length < 3) {
      errors.push('Username must be at least 3 characters.');
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      errors.push('Enter a valid email address.');
    }
    if (password.length < 6) {
      errors.push('Password must be at least 6 characters.');
    }

    if (errors.length > 0) {
      showErrors(errors);
      return;
    }

    const session = Shop.register(username, email, password);
    if (!session) {
      showErrors(['That username or email is already in use.']);
      return;
    }

    Shop.flash('Account created. Welcome, ' + session.username + '.', 'success');
    window.location.href = 'index.html';
  });

  function showErrors(errors) {
    document.getElementById('errors').innerHTML = '<div class="form-error" role="alert">'
      + errors.map(KMMFA.escapeHtml).join('<br>') + '</div>';
  }
})();
