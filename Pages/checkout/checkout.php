<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Checkout - Whakapapa</title>
    <link rel="stylesheet" href="checkout.css">
    <link rel="stylesheet" href="../../components/headers/header.css">
    <link rel="stylesheet" href="../../components/footers/footer.css">
</head>

<body>
    <header>
        <?php include '../../components/headers/header.php'; ?>
    </header>
    <main class="checkout-page">
        <h1 class="checkout-title">
            <i class="fa-solid fa-cart-shopping"></i> CHECKOUT
        </h1>
        <div class="checkout-grid">
            <!-- Left Column -->
            <div class="checkout-left-column">
                <!-- Address Section -->
                <div class="address-section">
                    <div class="section-header">
                        <h2>Address</h2>
                        <button class="edit-btn" onclick="toggleAddressEdit()">Edit</button>
                    </div>

                    <div class="address-display" id="addressDisplay">
                        <p><strong id="displayName">John Doe</strong></p>
                        <p id="displayStreet">Malumet St. Lot 2 Block 156</p>
                        <p id="displayBarangay">Brgy Mabolo</p>
                        <p id="displayCity">Marikina City</p>
                    </div>

                    <form class="address-form" id="addressForm">
                        <div class="form-group">
                            <label for="fullName">Full Name</label>
                            <input type="text" id="fullName" value="John Doe" required>
                        </div>
                        <div class="form-group">
                            <label for="street">Street Address</label>
                            <input type="text" id="street" value="Malumet St. Lot 2 Block 156" required>
                        </div>
                        <div class="form-group">
                            <label for="barangay">Barangay</label>
                            <input type="text" id="barangay" value="Brgy Mabolo" required>
                        </div>
                        <div class="form-group">
                            <label for="city">City</label>
                            <input type="text" id="city" value="Marikina City" required>
                        </div>
                        <div class="form-group">
                            <label for="phone">Phone Number</label>
                            <input type="tel" id="phone" value="+63 912 345 6789" required>
                        </div>
                        <button type="button" class="save-btn" onclick="saveAddress()">Save Address</button>
                    </form>
                </div>

                <!-- Payment Method Section -->
                <div class="payment-section">
                    <div class="section-header">
                        <h2>Payment Method</h2>
                    </div>

                    <div class="payment-methods">
                        <div class="payment-option" onclick="selectPayment('card', this)">
                            <input type="radio" name="payment" id="card" value="card">
                            <span class="payment-icon">💳</span>
                            <label for="card" class="payment-label">Credit/Debit Card</label>
                        </div>

                        <div class="payment-option" onclick="selectPayment('gcash', this)">
                            <input type="radio" name="payment" id="gcash" value="gcash">
                            <span class="payment-icon">📱</span>
                            <label for="gcash" class="payment-label">Gcash Payment</label>
                        </div>

                        <div class="payment-option" onclick="selectPayment('cod', this)">
                            <input type="radio" name="payment" id="cod" value="cod" checked>
                            <span class="payment-icon">🚚</span>
                            <label for="cod" class="payment-label">Cash On Delivery</label>
                        </div>
                    </div>
                </div>

                <!-- Same Address Checkbox -->
                <div class="checkbox-group">
                    <input type="checkbox" id="sameAddress" checked onchange="handleSameAddress()">
                    <label for="sameAddress">Drop of Same with Address</label>
                </div>
            </div>

            <!-- Right Column - Order Summary -->
            <div class="order-summary">
                <h2>Order Summary</h2>

                <div class="order-items" id="orderItems">
                    <!-- Items will be dynamically loaded here -->
                </div>

                <div class="discount-section">
                    <div class="discount-input-group">
                        <input type="text" id="discountCode" placeholder="Discount code">
                        <button class="apply-btn" onclick="applyDiscount()">Apply</button>
                    </div>
                </div>

                <div class="order-totals">
                    <div class="total-row">
                        <span>Subtotal</span>
                        <span id="subtotal">₱0.00</span>
                    </div>
                    <div class="total-row">
                        <span>Tax</span>
                        <span id="tax">₱0.00</span>
                    </div>
                    <div class="total-row" id="discountRow" style="display: none; color: green;">
                        <span>Discount</span>
                        <span id="discount">-₱0.00</span>
                    </div>
                    <div class="total-row final">
                        <span>Total</span>
                        <span id="total">₱0.00</span>
                    </div>
                </div>

                <button class="complete-order-btn" onclick="completeOrder()">Complete Order</button>

                <div class="security-info">
                    <span>🔒 Secure checkout</span>
                    <span>🔐 SSL encrypted</span>
                </div>
            </div>
        </div>
    </main>

    <!-- Success Modal -->
    <div class="modal" id="successModal">
        <div class="modal-content">
            <div class="modal-icon">✅</div>
            <h2>Order Placed Successfully!</h2>
            <p>Your order has been received and will be processed soon. Order ID: <strong id="orderId"></strong></p>
            <button class="modal-btn" onclick="closeModal()">Continue Shopping</button>
        </div>
    </div>

    <footer>
        <?php include '../../components/footers/footer.php'; ?>
    </footer>

    <script src="checkout.js"></script>
</body>

</html>