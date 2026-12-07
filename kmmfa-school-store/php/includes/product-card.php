<?php
$final = finalPrice((float)$p['price'], (int)$p['discount']);
$soldOut = (int)$p['stock'] <= 0;
?>
<article class="card">
    <a class="card-media" href="product.php?id=<?php echo (int)$p['id']; ?>">
        <img src="<?php echo e($p['image']); ?>" alt="<?php echo e($p['name']); ?>">
    </a>
    <p class="card-cat"><?php echo e($p['category_name']); ?></p>
    <h3><a href="product.php?id=<?php echo (int)$p['id']; ?>"><?php echo e($p['name']); ?></a></h3>
    <p class="card-tagline"><?php echo e($p['tagline']); ?></p>
    <p class="card-price">
        <?php echo money($final); ?>
        <?php if ((int)$p['discount'] > 0): ?>
            <span class="price-was"><?php echo money((float)$p['price']); ?></span>
            <span class="price-save">Save <?php echo (int)$p['discount']; ?>%</span>
        <?php endif; ?>
    </p>
    <div class="card-actions">
        <a class="btn btn--small" href="product.php?id=<?php echo (int)$p['id']; ?>">Buy</a>
        <form action="cart.php" method="post">
            <input type="hidden" name="action" value="add">
            <input type="hidden" name="product_id" value="<?php echo (int)$p['id']; ?>">
            <button class="btn btn--ghost btn--small" type="submit"<?php echo $soldOut ? ' disabled' : ''; ?>>
                <?php echo $soldOut ? 'Sold out' : 'Add to bag'; ?>
            </button>
        </form>
    </div>
</article>
