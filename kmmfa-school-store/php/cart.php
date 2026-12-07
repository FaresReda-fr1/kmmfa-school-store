<?php
require_once __DIR__ . '/config/db.php';

if (!isset($_SESSION['cart'])) {
    $_SESSION['cart'] = [];
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';
    $pid = (int)($_POST['product_id'] ?? 0);
    $qty = max(1, (int)($_POST['quantity'] ?? 1));

    if ($action === 'add' && $pid > 0) {
        $_SESSION['cart'][$pid] = ($_SESSION['cart'][$pid] ?? 0) + $qty;
        $_SESSION['msg'] = 'Added to your bag.';
        $_SESSION['msg_type'] = 'success';
        header('Location: cart.php');
        exit;
    }

    if ($action === 'update' && $pid > 0) {
        $_SESSION['cart'][$pid] = $qty;
        header('Location: cart.php');
        exit;
    }

    if ($action === 'remove' && $pid > 0) {
        unset($_SESSION['cart'][$pid]);
        $_SESSION['msg'] = 'Removed from your bag.';
        $_SESSION['msg_type'] = 'info';
        header('Location: cart.php');
        exit;
    }

    if ($action === 'checkout') {
        if (empty($_SESSION['user_id'])) {
            $_SESSION['msg'] = 'Please sign in first to place your order.';
            $_SESSION['msg_type'] = 'warning';
            header('Location: login.php');
            exit;
        }

        $name = trim($_POST['customer_name'] ?? '');
        $phone = trim($_POST['phone'] ?? '');
        $address = trim($_POST['address'] ?? '');

        if ($name === '' || $phone === '' || $address === '') {
            $_SESSION['msg'] = 'Please fill in your name, phone, and address.';
            $_SESSION['msg_type'] = 'danger';
            header('Location: cart.php');
            exit;
        }

        if (!empty($_SESSION['cart'])) {
            $ids = array_map('intval', array_keys($_SESSION['cart']));
            $in = implode(',', $ids);
            $rows = $conn->query("SELECT id, price, discount, stock FROM products WHERE id IN ($in)")->fetch_all(MYSQLI_ASSOC);

            $total = 0;
            $validItems = [];
            foreach ($rows as $row) {
                $id = (int)$row['id'];
                $orderQty = min((int)$row['stock'], (int)$_SESSION['cart'][$id]);
                if ($orderQty > 0) {
                    $unitPrice = finalPrice((float)$row['price'], (int)$row['discount']);
                    $total += $unitPrice * $orderQty;
                    $validItems[] = ['id' => $id, 'qty' => $orderQty, 'price' => $unitPrice];
                }
            }

            if (!empty($validItems)) {
                $userId = (int)$_SESSION['user_id'];
                $stmt = $conn->prepare('INSERT INTO orders (user_id, customer_name, phone, address, total_amount) VALUES (?, ?, ?, ?, ?)');
                $stmt->bind_param('isssd', $userId, $name, $phone, $address, $total);
                $stmt->execute();
                $orderId = (int)$conn->insert_id;
                $stmt->close();

                $itemStmt = $conn->prepare('INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)');
                $stockStmt = $conn->prepare('UPDATE products SET stock = stock - ? WHERE id = ?');
                foreach ($validItems as $vi) {
                    $itemStmt->bind_param('iiid', $orderId, $vi['id'], $vi['qty'], $vi['price']);
                    $itemStmt->execute();
                    $stockStmt->bind_param('ii', $vi['qty'], $vi['id']);
                    $stockStmt->execute();
                }
                $itemStmt->close();
                $stockStmt->close();

                $_SESSION['cart'] = [];
                $_SESSION['msg'] = "Order #$orderId placed. Pay cash when it arrives.";
                $_SESSION['msg_type'] = 'success';
                header('Location: orders.php');
                exit;
            }
        }
    }
}

// Fetch cart products from database
$cartItems = [];
$cartTotal = 0;
if (!empty($_SESSION['cart'])) {
    $ids = array_map('intval', array_keys($_SESSION['cart']));
    $in = implode(',', $ids);
    $rows = $conn->query("SELECT * FROM products WHERE id IN ($in)")->fetch_all(MYSQLI_ASSOC);
    foreach ($rows as $r) {
        $id = (int)$r['id'];
        $qty = (int)($_SESSION['cart'][$id] ?? 1);
        $unit = finalPrice((float)$r['price'], (int)$r['discount']);
        $sub = $unit * $qty;
        $cartTotal += $sub;
        $cartItems[] = ['product' => $r, 'qty' => $qty, 'unit' => $unit, 'sub' => $sub];
    }
}

$pageTitle = 'Your bag | KMMFA School Store';
require_once __DIR__ . '/includes/header.php';
?>

<div class="shell">
    <div style="padding-top: 56px;">
        <h1 class="page-title">Your bag</h1>
        <p class="page-sub">Free delivery on orders over E&pound;750, and free returns within 14 days.</p>
    </div>

    <?php if (empty($cartItems)): ?>
        <div class="empty-state">
            <h2>Your bag is empty.</h2>
            <p>Add something from the school list and it will show up here.</p>
            <p style="margin-top: 20px;"><a class="btn" href="store.php">Shop supplies</a></p>
        </div>
    <?php else: ?>
        <div class="bag-layout">
            <div>
                <?php foreach ($cartItems as $item): ?>
                    <?php $prod = $item['product']; ?>
                    <div class="bag-row">
                        <div class="bag-thumb">
                            <img src="<?php echo e($prod['image']); ?>" alt="<?php echo e($prod['name']); ?>">
                        </div>
                        <div>
                            <p class="bag-name">
                                <a href="product.php?id=<?php echo (int)$prod['id']; ?>"><?php echo e($prod['name']); ?></a>
                            </p>
                            <p class="bag-meta"><?php echo money($item['unit']); ?> each</p>
                            <div class="bag-controls">
                                <form action="cart.php" method="post">
                                    <input type="hidden" name="action" value="update">
                                    <input type="hidden" name="product_id" value="<?php echo (int)$prod['id']; ?>">
                                    <label for="qty-<?php echo (int)$prod['id']; ?>">Qty</label>
                                    <select class="qty-select" id="qty-<?php echo (int)$prod['id']; ?>" name="quantity" onchange="this.form.submit()">
                                        <?php for ($i = 1; $i <= min(10, max(1, (int)$prod['stock'])); $i++): ?>
                                            <option value="<?php echo $i; ?>"<?php echo $i === (int)$item['qty'] ? ' selected' : ''; ?>><?php echo $i; ?></option>
                                        <?php endfor; ?>
                                    </select>
                                </form>
                                <form action="cart.php" method="post">
                                    <input type="hidden" name="action" value="remove">
                                    <input type="hidden" name="product_id" value="<?php echo (int)$prod['id']; ?>">
                                    <button class="link-button" type="submit">Remove</button>
                                </form>
                            </div>
                        </div>
                        <p class="bag-price"><?php echo money($item['sub']); ?></p>
                    </div>
                <?php endforeach; ?>
            </div>

            <aside class="summary">
                <h2>Order summary</h2>
                <p class="summary-line"><span>Items</span><span><?php echo array_sum(array_column($cartItems, 'qty')); ?></span></p>
                <p class="summary-line"><span>Delivery</span><span><?php echo $cartTotal >= 750 ? 'Free' : money(60); ?></span></p>
                <p class="summary-total"><span>Total</span><span><?php echo money($cartTotal + ($cartTotal >= 750 ? 0 : 60)); ?></span></p>

                <form action="cart.php" method="post" id="checkoutForm">
                    <input type="hidden" name="action" value="checkout">
                    <div class="field">
                        <label for="customer_name">Full name</label>
                        <input type="text" name="customer_name" id="customer_name"
                               value="<?php echo e($_SESSION['username'] ?? ''); ?>">
                    </div>
                    <div class="field">
                        <label for="phone">Phone</label>
                        <input type="tel" name="phone" id="phone" placeholder="01xxxxxxxxx">
                    </div>
                    <div class="field">
                        <label for="address">Delivery address</label>
                        <input type="text" name="address" id="address" placeholder="Street, building, city">
                    </div>
                    <button class="btn" type="submit">Place order</button>
                </form>
                <p class="summary-note">
                    Cash on delivery. We call to confirm the address before dispatch.
                    <?php if (empty($_SESSION['user_id'])): ?>
                        You need to <a href="login.php">sign in</a> to place the order.
                    <?php endif; ?>
                </p>
            </aside>
        </div>
    <?php endif; ?>
</div>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
