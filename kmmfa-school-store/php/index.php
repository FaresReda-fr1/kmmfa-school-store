<?php
require_once __DIR__ . '/config/db.php';

$latest = $conn->query(
    'SELECT p.*, c.name AS category_name
     FROM products p
     INNER JOIN categories c ON c.id = p.category_id
     ORDER BY p.is_top_sale DESC, p.id ASC
     LIMIT 4'
)->fetch_all(MYSQLI_ASSOC);

$deals = $conn->query(
    'SELECT p.*, c.name AS category_name
     FROM products p
     INNER JOIN categories c ON c.id = p.category_id
     WHERE p.discount > 0
     ORDER BY p.discount DESC, p.id ASC
     LIMIT 4'
)->fetch_all(MYSQLI_ASSOC);

$categories = $conn->query(
    'SELECT c.*, (SELECT COUNT(*) FROM products p WHERE p.category_id = c.id) AS total
     FROM categories c
     ORDER BY c.id ASC'
)->fetch_all(MYSQLI_ASSOC);

$pageTitle = 'KMMFA School Store | Everything for the school year';
require_once __DIR__ . '/includes/header.php';
?>

<section class="hero hero--backpack">
    <div class="hero-copy">
        <p class="eyebrow">Back to school</p>
        <h1>Everyday Backpack</h1>
        <p class="hero-sub">Carries everything. Weighs next to nothing.</p>
        <p class="hero-links">
            <a href="product.php?id=5">Learn more <span class="chev">&rsaquo;</span></a>
            <a href="product.php?id=5">Buy <span class="chev">&rsaquo;</span></a>
        </p>
    </div>
    <div class="hero-media">
        <img src="assets/images/hero-backpack.jpg" alt="Navy Everyday Backpack">
    </div>
</section>

<div class="tile-pair">
    <section class="hero hero--notebook hero--compact">
        <div class="hero-copy">
            <h2>Aero Notebook</h2>
            <p class="hero-sub">Thin. Light. Every page.</p>
            <p class="hero-links">
                <a href="product.php?id=1">Learn more <span class="chev">&rsaquo;</span></a>
            </p>
        </div>
        <div class="hero-media">
            <img src="assets/images/hero-notebook.jpg" alt="Stack of hardcover notebooks">
        </div>
    </section>
    <section class="hero hero--uniform hero--compact">
        <div class="hero-copy">
            <h2>School wardrobe</h2>
            <p class="hero-sub">Polo shirts and sweaters, made to last the year.</p>
            <p class="hero-links">
                <a href="store.php?category=4">Shop clothes <span class="chev">&rsaquo;</span></a>
            </p>
        </div>
        <div class="hero-media">
            <img src="assets/images/hero-uniform.jpg" alt="Folded school polo shirt and sweater">
        </div>
    </section>
</div>

<section class="section">
    <div class="shell">
        <div class="section-head section-head--row">
            <div>
                <h2>The latest.</h2>
                <p>Take a look at what is new for the school year.</p>
            </div>
            <a href="store.php">See all supplies <span class="chev">&rsaquo;</span></a>
        </div>
        <div class="grid grid--4">
            <?php foreach ($latest as $p): ?>
                <?php require __DIR__ . '/includes/product-card.php'; ?>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<section class="section section--alt">
    <div class="shell">
        <div class="section-head">
            <h2>Shop by category.</h2>
            <p>Everything on the school list, in one place.</p>
        </div>
        <div class="grid grid--4">
            <?php foreach ($categories as $c): ?>
                <a class="category-tile" href="store.php?category=<?php echo (int)$c['id']; ?>">
                    <span class="category-name"><?php echo e($c['name']); ?></span>
                    <span class="category-count"><?php echo (int)$c['total']; ?> <?php echo (int)$c['total'] === 1 ? 'product' : 'products'; ?></span>
                    <span class="category-go">Shop <span class="chev">&rsaquo;</span></span>
                </a>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<section class="hero hero--art hero--compact">
    <div class="hero-copy">
        <h2>Art &amp; Craft</h2>
        <p class="hero-sub">Every colour you need. Nothing you do not.</p>
        <p class="hero-links">
            <a href="store.php?category=5">Shop art <span class="chev">&rsaquo;</span></a>
        </p>
    </div>
    <div class="hero-media">
        <img src="assets/images/hero-art.jpg" alt="Pencil and brush on drawing paper">
    </div>
</section>

<section class="deals">
    <div class="shell">
        <div class="section-head section-head--row">
            <div>
                <h2>Save on the school list.</h2>
                <p>Up to 20% off selected supplies, while stock lasts.</p>
            </div>
            <a class="btn" href="store.php?sort=deals">Shop deals</a>
        </div>
        <div class="grid grid--4">
            <?php foreach ($deals as $p): ?>
                <?php require __DIR__ . '/includes/product-card.php'; ?>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
