<?php
require_once __DIR__ . '/config/db.php';

$id = (int)($_GET['id'] ?? 0);
$stmt = $conn->prepare(
    'SELECT p.*, c.name AS category_name
     FROM products p
     INNER JOIN categories c ON c.id = p.category_id
     WHERE p.id = ?'
);
$stmt->bind_param('i', $id);
$stmt->execute();
$product = $stmt->get_result()->fetch_assoc();
$stmt->close();

$related = [];
if ($product) {
    $relStmt = $conn->prepare(
        'SELECT p.*, c.name AS category_name
         FROM products p
         INNER JOIN categories c ON c.id = p.category_id
         WHERE p.category_id = ? AND p.id <> ?
         ORDER BY p.is_top_sale DESC, p.id ASC
         LIMIT 4'
    );
    $relStmt->bind_param('ii', $product['category_id'], $product['id']);
    $relStmt->execute();
    $related = $relStmt->get_result()->fetch_all(MYSQLI_ASSOC);
    $relStmt->close();
}

$pageTitle = $product ? $product['name'] . ' | KMMFA School Store' : 'Product not found';
require_once __DIR__ . '/includes/header.php';
?>

<?php if (!$product): ?>
    <div class="shell">
        <div class="empty-state">
            <h2>We cannot find that item.</h2>
            <p>It may have sold out or moved.</p>
            <p style="margin-top: 20px;"><a class="btn" href="store.php">Back to the store</a></p>
        </div>
    </div>
<?php else: ?>
    <?php
    $final = finalPrice((float)$product['price'], (int)$product['discount']);
    $inStock = (int)$product['stock'] > 0;
    ?>
    <div class="shell">
        <div class="pdp">
            <div class="pdp-media">
                <img src="<?php echo e($product['image']); ?>" alt="<?php echo e($product['name']); ?>">
            </div>
            <div class="pdp-info">
                <p class="eyebrow"><?php echo e($product['category_name']); ?></p>
                <h1><?php echo e($product['name']); ?></h1>
                <p class="pdp-tagline"><?php echo e($product['tagline']); ?></p>

                <p class="pdp-price">
                    <?php echo money($final); ?>
                    <?php if ((int)$product['discount'] > 0): ?>
                        <span class="price-was"><?php echo money((float)$product['price']); ?></span>
                        <span class="price-save">Save <?php echo (int)$product['discount']; ?>%</span>
                    <?php endif; ?>
                </p>

                <p class="pdp-desc"><?php echo e($product['description']); ?></p>

                <p class="pdp-stock">
                    <strong><?php echo $inStock ? 'In stock' : 'Sold out'; ?></strong>
                    <?php if ($inStock): ?>&middot; <?php echo (int)$product['stock']; ?> left<?php endif; ?>
                </p>

                <?php if ($inStock): ?>
                    <form class="buy-row" action="cart.php" method="post">
                        <input type="hidden" name="action" value="add">
                        <input type="hidden" name="product_id" value="<?php echo (int)$product['id']; ?>">
                        <input class="qty-input" type="number" name="quantity" value="1" min="1"
                               max="<?php echo (int)$product['stock']; ?>" aria-label="Quantity">
                        <button class="btn" type="submit">Add to bag</button>
                        <a class="btn btn--ghost" href="cart.php">View bag</a>
                    </form>
                <?php else: ?>
                    <p style="margin-top: 26px;"><a class="btn btn--ghost" href="store.php">See what is in stock</a></p>
                <?php endif; ?>

                <ul class="pdp-perks">
                    <li><span>Free delivery</span> on orders over E&pound;750</li>
                    <li><span>Free returns</span> within 14 days</li>
                    <li><span>Cash on delivery</span> anywhere in Egypt</li>
                </ul>
            </div>
        </div>

        <?php if (!empty($related)): ?>
            <section class="section" style="padding-top: 0;">
                <div class="section-head">
                    <h2>You may also like.</h2>
                </div>
                <div class="grid grid--4">
                    <?php foreach ($related as $p): ?>
                        <?php require __DIR__ . '/includes/product-card.php'; ?>
                    <?php endforeach; ?>
                </div>
            </section>
        <?php endif; ?>
    </div>
<?php endif; ?>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
