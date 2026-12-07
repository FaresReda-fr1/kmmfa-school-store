<?php
require_once __DIR__ . '/config/db.php';

$categoryId = (int)($_GET['category'] ?? 0);
$search = trim((string)($_GET['q'] ?? ''));
$sort = (string)($_GET['sort'] ?? '');

$categories = $conn->query('SELECT * FROM categories ORDER BY id ASC')->fetch_all(MYSQLI_ASSOC);

$sql = 'SELECT p.*, c.name AS category_name
        FROM products p
        INNER JOIN categories c ON c.id = p.category_id';
$params = [];
$types = '';
$where = [];

if ($categoryId > 0) {
    $where[] = 'p.category_id = ?';
    $params[] = $categoryId;
    $types .= 'i';
}
if ($search !== '') {
    $where[] = '(p.name LIKE ? OR p.description LIKE ? OR p.tagline LIKE ?)';
    $like = '%' . $search . '%';
    $params[] = $like;
    $params[] = $like;
    $params[] = $like;
    $types .= 'sss';
}
if ($sort === 'deals') {
    $where[] = 'p.discount > 0';
}
if (!empty($where)) {
    $sql .= ' WHERE ' . implode(' AND ', $where);
}

if ($sort === 'deals') {
    $sql .= ' ORDER BY p.discount DESC, p.id ASC';
} elseif ($sort === 'price_asc') {
    $sql .= ' ORDER BY (p.price * (1 - p.discount / 100)) ASC';
} elseif ($sort === 'price_desc') {
    $sql .= ' ORDER BY (p.price * (1 - p.discount / 100)) DESC';
} else {
    $sql .= ' ORDER BY p.is_top_sale DESC, p.id ASC';
}

$stmt = $conn->prepare($sql);
if ($types !== '') {
    $stmt->bind_param($types, ...$params);
}
$stmt->execute();
$products = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
$stmt->close();

$activeCategory = null;
foreach ($categories as $c) {
    if ((int)$c['id'] === $categoryId) {
        $activeCategory = $c;
    }
}

$pageTitle = 'Store | KMMFA School Store';
require_once __DIR__ . '/includes/header.php';
?>

<div class="shell">
    <header class="store-head">
        <h1>Store</h1>
        <p>The best way to buy the school supplies you love.</p>
    </header>

    <div class="filter-bar">
        <a class="pill <?php echo $categoryId === 0 ? 'pill--on' : ''; ?>" href="store.php">All supplies</a>
        <?php foreach ($categories as $c): ?>
            <a class="pill <?php echo $categoryId === (int)$c['id'] ? 'pill--on' : ''; ?>"
               href="store.php?category=<?php echo (int)$c['id']; ?>"><?php echo e($c['name']); ?></a>
        <?php endforeach; ?>
        <a class="pill <?php echo $sort === 'deals' ? 'pill--on' : ''; ?>" href="store.php?sort=deals">Deals</a>
        <span class="filter-count">
            <?php echo count($products); ?> <?php echo count($products) === 1 ? 'product' : 'products'; ?>
            <?php if ($activeCategory): ?> in <?php echo e($activeCategory['name']); ?><?php endif; ?>
            <?php if ($search !== ''): ?> for &ldquo;<?php echo e($search); ?>&rdquo;<?php endif; ?>
        </span>
    </div>

    <?php if (empty($products)): ?>
        <div class="empty-state">
            <h2>Nothing here yet.</h2>
            <p>Try another category, or search for a different item.</p>
            <p style="margin-top: 20px;"><a class="btn" href="store.php">Shop all supplies</a></p>
        </div>
    <?php else: ?>
        <div class="grid grid--4" style="padding-bottom: 96px;">
            <?php foreach ($products as $p): ?>
                <?php require __DIR__ . '/includes/product-card.php'; ?>
            <?php endforeach; ?>
        </div>
    <?php endif; ?>
</div>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
