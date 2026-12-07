<?php
require_once __DIR__ . '/config/db.php';

if (empty($_SESSION['user_id'])) {
    header('Location: login.php');
    exit;
}

$userId = (int)$_SESSION['user_id'];
$stmt = $conn->prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC');
$stmt->bind_param('i', $userId);
$stmt->execute();
$orders = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
$stmt->close();

$pageTitle = 'My orders | KMMFA School Store';
require_once __DIR__ . '/includes/header.php';
?>

<div class="shell">
    <div style="padding-top: 56px;">
        <h1 class="page-title">My orders</h1>
        <p class="page-sub">Everything you have ordered from KMMFA.</p>
    </div>

    <?php if (empty($orders)): ?>
        <div class="empty-state">
            <h2>No orders yet.</h2>
            <p>When you place an order it will appear here with its status.</p>
            <p style="margin-top: 20px;"><a class="btn" href="store.php">Shop supplies</a></p>
        </div>
    <?php else: ?>
        <div class="orders">
            <?php foreach ($orders as $ord): ?>
                <?php
                $oid = (int)$ord['id'];
                $itStmt = $conn->prepare(
                    'SELECT oi.quantity, oi.unit_price, p.name
                     FROM order_items oi
                     INNER JOIN products p ON p.id = oi.product_id
                     WHERE oi.order_id = ?'
                );
                $itStmt->bind_param('i', $oid);
                $itStmt->execute();
                $items = $itStmt->get_result()->fetch_all(MYSQLI_ASSOC);
                $itStmt->close();
                $status = (string)$ord['status'];
                ?>
                <article class="order-card">
                    <div class="order-head">
                        <div>
                            <h2>Order #<?php echo $oid; ?></h2>
                            <p class="order-date"><?php echo e($ord['created_at']); ?></p>
                        </div>
                        <span class="order-status order-status--<?php echo e($status); ?>"><?php echo e($status); ?></span>
                    </div>
                    <ul class="order-items">
                        <?php foreach ($items as $it): ?>
                            <li>
                                <span><?php echo e($it['name']); ?> &times; <?php echo (int)$it['quantity']; ?></span>
                                <span><?php echo money((float)$it['unit_price'] * (int)$it['quantity']); ?></span>
                            </li>
                        <?php endforeach; ?>
                    </ul>
                    <div class="order-foot">
                        <span>Deliver to <?php echo e($ord['address']); ?> &middot; <?php echo e($ord['phone']); ?></span>
                        <strong><?php echo money((float)$ord['total_amount']); ?></strong>
                    </div>
                </article>
            <?php endforeach; ?>
        </div>
    <?php endif; ?>
</div>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
