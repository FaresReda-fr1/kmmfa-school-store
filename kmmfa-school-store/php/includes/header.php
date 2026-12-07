<?php
$pageTitle = $pageTitle ?? 'KMMFA School Store';
$search = $search ?? '';
$navCategories = $conn->query('SELECT * FROM categories ORDER BY id ASC')->fetch_all(MYSQLI_ASSOC);
$navOpen = ['Notebooks', 'Pens & Pencils', 'Bags', 'Clothes', 'Art & Craft'];
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo e($pageTitle); ?></title>
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
<div class="promo-bar">
    Free delivery on orders over E&pound;750, and free returns within 14 days.
    <a href="store.php">Shop school supplies</a>
</div>
<nav class="global-nav">
    <div class="shell nav-inner">
        <a class="brand" href="index.php" aria-label="KMMFA home">
            <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path fill="currentColor" d="M12 2.4 21.2 21H2.8L12 2.4Zm0 4.9L6.2 18.7h11.6L12 7.3Z"/></svg>
            <span>KMMFA</span>
        </a>
        <ul class="nav-links">
            <li><a href="store.php">Store</a></li>
            <?php foreach ($navCategories as $c): ?>
                <?php if (in_array($c['name'], $navOpen, true)): ?>
                    <li><a href="store.php?category=<?php echo (int)$c['id']; ?>"><?php echo e($c['name']); ?></a></li>
                <?php endif; ?>
            <?php endforeach; ?>
            <li><a href="store.php?sort=deals">Deals</a></li>
        </ul>
        <div class="nav-tools">
            <form class="nav-search" action="store.php" method="get">
                <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M10.5 3a7.5 7.5 0 1 0 4.55 13.46l4.24 4.24 1.41-1.41-4.24-4.24A7.5 7.5 0 0 0 10.5 3Zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Z"/></svg>
                <input type="search" name="q" placeholder="Search" value="<?php echo e($search); ?>" aria-label="Search products">
            </form>
            <a class="bag-link" href="cart.php" aria-label="Shopping bag">
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M7 7V6a5 5 0 0 1 10 0v1h2.2l.9 13.1A2 2 0 0 1 18.1 22H5.9a2 2 0 0 1-2-2.1L4.8 7H7Zm2 0h6V6a3 3 0 0 0-6 0v1Zm-1.9 2-.7 10.9h11.2L17 9H7.1Z"/></svg>
                <?php if (cartCount() > 0): ?>
                    <span class="bag-count"><?php echo cartCount(); ?></span>
                <?php endif; ?>
            </a>
            <?php if (!empty($_SESSION['user_id'])): ?>
                <a class="nav-account" href="orders.php"><?php echo e($_SESSION['username']); ?></a>
                <?php if (($_SESSION['role'] ?? '') === 'admin'): ?>
                    <a class="nav-account nav-account--admin" href="admin.php">Admin</a>
                <?php endif; ?>
                <a class="nav-account" href="logout.php">Sign out</a>
            <?php else: ?>
                <a class="nav-account" href="login.php">Sign in</a>
            <?php endif; ?>
        </div>
    </div>
</nav>
<main>
<?php if (!empty($_SESSION['msg'])): ?>
    <div class="shell">
        <div class="notice notice--<?php echo e($_SESSION['msg_type'] ?? 'info'); ?>">
            <?php echo e($_SESSION['msg']); ?>
        </div>
    </div>
    <?php unset($_SESSION['msg'], $_SESSION['msg_type']); ?>
<?php endif; ?>
