<?php
require_once __DIR__ . '/config/db.php';

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';

    if (strlen($username) < 3 || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 6) {
        $error = 'Please fill in every field (password at least 6 characters).';
    } else {
        $check = $conn->prepare('SELECT id FROM users WHERE username = ? OR email = ?');
        $check->bind_param('ss', $username, $email);
        $check->execute();
        if ($check->get_result()->fetch_assoc()) {
            $error = 'That username or email is already in use.';
        } else {
            $hash = password_hash($password, PASSWORD_DEFAULT);

            // The first account on a fresh database becomes the admin, so a new
            // install has someone who can manage products without any default
            // password. Every account after that is a customer.
            $count = $conn->query('SELECT COUNT(*) AS cnt FROM users')->fetch_assoc();
            $role = ((int)$count['cnt'] === 0) ? 'admin' : 'customer';

            $stmt = $conn->prepare('INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, ?)');
            $stmt->bind_param('ssss', $username, $email, $hash, $role);
            $stmt->execute();
            $_SESSION['user_id'] = (int)$conn->insert_id;
            $_SESSION['username'] = $username;
            $_SESSION['role'] = $role;
            $stmt->close();
            header('Location: index.php');
            exit;
        }
        $check->close();
    }
}

$pageTitle = 'Create account | KMMFA School Store';
require_once __DIR__ . '/includes/header.php';
?>

<div class="shell">
    <div class="form-card">
        <h1>Create account</h1>
        <p class="form-intro">One account for orders, delivery updates, and school lists.</p>

        <div id="errors">
            <?php if ($error !== ''): ?>
                <div class="form-error"><?php echo e($error); ?></div>
            <?php endif; ?>
        </div>

        <form id="registerForm" action="register.php" method="post">
            <div class="field">
                <label for="username">Username</label>
                <input type="text" name="username" id="username" autocomplete="username">
            </div>
            <div class="field">
                <label for="email">Email</label>
                <input type="email" name="email" id="email" autocomplete="email">
            </div>
            <div class="field">
                <label for="password">Password</label>
                <input type="password" name="password" id="password" autocomplete="new-password">
            </div>
            <div class="form-actions">
                <button class="btn" type="submit">Create account</button>
            </div>
        </form>

        <p class="form-alt">Already have an account? <a href="login.php">Sign in</a></p>
    </div>
</div>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
