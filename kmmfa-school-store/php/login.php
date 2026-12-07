<?php
require_once __DIR__ . '/config/db.php';

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username'] ?? '');
    $password = $_POST['password'] ?? '';

    $stmt = $conn->prepare('SELECT id, username, password_hash, role FROM users WHERE username = ? LIMIT 1');
    $stmt->bind_param('s', $username);
    $stmt->execute();
    $user = $stmt->get_result()->fetch_assoc();
    $stmt->close();

    if ($user && password_verify($password, $user['password_hash'])) {
        $_SESSION['user_id'] = (int)$user['id'];
        $_SESSION['username'] = $user['username'];
        $_SESSION['role'] = $user['role'];
        header('Location: ' . ($user['role'] === 'admin' ? 'admin.php' : 'index.php'));
        exit;
    } else {
        $error = 'Invalid username or password.';
    }
}

$pageTitle = 'Sign in | KMMFA School Store';
require_once __DIR__ . '/includes/header.php';
?>

<div class="shell">
    <div class="form-card">
        <h1>Sign in</h1>
        <p class="form-intro">Sign in to see your orders and check out faster.</p>

        <div id="errors">
            <?php if ($error !== ''): ?>
                <div class="form-error"><?php echo e($error); ?></div>
            <?php endif; ?>
        </div>

        <form id="loginForm" action="login.php" method="post">
            <div class="field">
                <label for="username">Username</label>
                <input type="text" name="username" id="username" autocomplete="username">
            </div>
            <div class="field">
                <label for="password">Password</label>
                <input type="password" name="password" id="password" autocomplete="current-password">
            </div>
            <div class="form-actions">
                <button class="btn" type="submit" id="loginBtn">Sign in</button>
            </div>
        </form>

        <p class="form-alt">
            New to KMMFA? <a href="register.php">Create an account</a>
        </p>
    </div>
</div>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
