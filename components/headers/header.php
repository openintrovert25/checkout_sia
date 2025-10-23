<?php
// Optional: Set the current page variable if not already set
if (!isset($page)) {
    $page = basename($_SERVER['PHP_SELF'], '.php');
}
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <!-- Font Awesome for icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
</head>

<body>
    <nav class="navbar">
        <div class="container">
            <div class="logo">Whakapapa</div>

            <ul class="nav-links animated-tabs">
                <li><a href="../../index.php"
                        class="<?= ($page === 'home' || $page === 'index') ? 'active' : '' ?>"><span>Home</span></a>
                </li>

                <li><a href="../../stocks.php"
                        class="<?= ($page === 'stocks') ? 'active' : '' ?>"><span>Stocks</span></a></li>
                <li><a href="../../menu.php" class="<?= ($page === 'menu') ? 'active' : '' ?>"><span>Menu</span></a>
                </li>
                <li><button class="signin-btn"><span>Sign in</span></button></li>
                <li><i class="fa-solid fa-cart-shopping cart-icon" id="cart-btn" data-count="0"></i></li>
            </ul>
        </div>
    </nav>
</body>

</html>