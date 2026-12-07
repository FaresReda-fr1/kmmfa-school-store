<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Fill these four in with the database details of your own server.
// On XAMPP they are usually: host localhost, user root, password empty.
// They are left blank on purpose so nothing private is published.
$host = '';
$user = '';
$pass = '';
$dbname = '';

if ($host === '' || $user === '' || $dbname === '') {
    die('<div style="font-family:sans-serif;padding:30px;">
        <h3>Database not configured yet</h3>
        <p>Open <b>config/db.php</b> and fill in the host, user, password and database name.</p>
    </div>');
}

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

try {
    $conn = new mysqli($host, $user, $pass, $dbname);
    $conn->set_charset('utf8mb4');
} catch (mysqli_sql_exception $e) {
    die('<div style="font-family:sans-serif;padding:30px;">
        <h3>Database Connection Failed</h3>
        <p>Start Apache &amp; MySQL in XAMPP and import <b>database.sql</b> in phpMyAdmin.</p>
        <small>' . htmlspecialchars($e->getMessage()) . '</small>
    </div>');
}

function e($text) {
    return htmlspecialchars((string)$text, ENT_QUOTES, 'UTF-8');
}

function finalPrice($price, $discount) {
    return round($price * (1 - ($discount / 100)), 2);
}

function money($amount) {
    return 'E&pound;' . number_format((float)$amount, 0);
}

function cartCount() {
    return isset($_SESSION['cart']) ? array_sum($_SESSION['cart']) : 0;
}
