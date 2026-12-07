function generateErrorHtml(errorsList) {
    return '<div class="form-error" role="alert">' + errorsList.join('<br>') + '</div>';
}

document.addEventListener('DOMContentLoaded', function () {
    // Login validation
    var loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function (ev) {
            var username = document.getElementById('username').value.trim();
            var password = document.getElementById('password').value.trim();
            var errors = document.getElementById('errors');
            errors.innerHTML = '';
            var errorList = [];

            if (username.length === 0) {
                errorList.push('Username is required.');
            } else if (username.length < 3) {
                errorList.push('Username must be at least 3 characters.');
            }

            if (password.length === 0) {
                errorList.push('Password is required.');
            } else if (password.length < 6) {
                errorList.push('Password must be at least 6 characters.');
            }

            if (errorList.length > 0) {
                ev.preventDefault();
                errors.insertAdjacentHTML('afterbegin', generateErrorHtml(errorList));
            }
        });
    }

    // Register validation
    var registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function (ev) {
            var username = document.getElementById('username').value.trim();
            var email = document.getElementById('email').value.trim();
            var password = document.getElementById('password').value.trim();
            var errors = document.getElementById('errors');
            errors.innerHTML = '';
            var errorList = [];

            if (username.length < 3) {
                errorList.push('Username must be at least 3 characters.');
            }
            if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
                errorList.push('Enter a valid email address.');
            }
            if (password.length < 6) {
                errorList.push('Password must be at least 6 characters.');
            }

            if (errorList.length > 0) {
                ev.preventDefault();
                errors.insertAdjacentHTML('afterbegin', generateErrorHtml(errorList));
            }
        });
    }

    // Checkout validation
    var checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function (ev) {
            var name = document.getElementById('customer_name').value.trim();
            var phone = document.getElementById('phone').value.trim();
            var address = document.getElementById('address').value.trim();
            var errorList = [];

            if (name.length === 0) {
                errorList.push('Name is required.');
            }
            if (phone.length < 8) {
                errorList.push('Enter a phone number we can reach you on.');
            }
            if (address.length === 0) {
                errorList.push('Delivery address is required.');
            }

            if (errorList.length > 0) {
                ev.preventDefault();
                alert(errorList.join('\n'));
            }
        });
    }
});
