// Cart Management System
class CartManager {
    constructor() {
        this.cart = this.loadCart();
        this.discountCodes = {
            'SAVE10': 0.10,
            'SAVE20': 0.20,
            'WELCOME': 0.15
        };
        this.appliedDiscount = 0;
    }

    loadCart() {
        // Load from memory (in production, this would come from the menu page)
        const savedCart = [
            {
                id: 1,
                name: 'Breakfast Burritos',
                price: 159.99,
                quantity: 1,
                image: 'Breakfast'
            },
            {
                id: 2,
                name: 'Coffee Brew',
                price: 49.98,
                quantity: 2,
                image: 'Coffee'
            }
        ];
        return savedCart;
    }

    addItem(item) {
        const existing = this.cart.find(i => i.id === item.id);
        if (existing) {
            existing.quantity += item.quantity;
        } else {
            this.cart.push(item);
        }
        this.updateDisplay();
    }

    removeItem(itemId) {
        this.cart = this.cart.filter(item => item.id !== itemId);
        this.updateDisplay();
    }

    updateQuantity(itemId, quantity) {
        const item = this.cart.find(i => i.id === itemId);
        if (item) {
            item.quantity = quantity;
            if (quantity <= 0) {
                this.removeItem(itemId);
            } else {
                this.updateDisplay();
            }
        }
    }

    calculateSubtotal() {
        return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }

    calculateTax() {
        return this.calculateSubtotal() * 0.08; // 8% tax
    }

    calculateDiscount() {
        return this.calculateSubtotal() * this.appliedDiscount;
    }

    calculateTotal() {
        return this.calculateSubtotal() + this.calculateTax() - this.calculateDiscount();
    }

    applyDiscountCode(code) {
        const upperCode = code.toUpperCase();
        if (this.discountCodes[upperCode]) {
            this.appliedDiscount = this.discountCodes[upperCode];
            this.updateDisplay();
            return true;
        }
        return false;
    }

    updateDisplay() {
        const container = document.getElementById('orderItems');
        container.innerHTML = '';

        this.cart.forEach(item => {
            const itemEl = document.createElement('div');
            itemEl.className = 'order-item';
            itemEl.innerHTML = `
                <div class="item-image">${item.image}</div>
                <div class="item-details">
                    <div class="item-name">${item.name}</div>
                    <div class="item-qty">Qty: ${item.quantity}</div>
                </div>
                <div class="item-price">₱${(item.price * item.quantity).toFixed(2)}</div>
            `;
            container.appendChild(itemEl);
        });

        // Update totals
        document.getElementById('subtotal').textContent = `₱${this.calculateSubtotal().toFixed(2)}`;
        document.getElementById('tax').textContent = `₱${this.calculateTax().toFixed(2)}`;
        document.getElementById('total').textContent = `₱${this.calculateTotal().toFixed(2)}`;

        if (this.appliedDiscount > 0) {
            document.getElementById('discountRow').style.display = 'flex';
            document.getElementById('discount').textContent = `-₱${this.calculateDiscount().toFixed(2)}`;
        } else {
            document.getElementById('discountRow').style.display = 'none';
        }
    }

    getOrderData() {
        return {
            items: this.cart,
            subtotal: this.calculateSubtotal(),
            tax: this.calculateTax(),
            discount: this.calculateDiscount(),
            total: this.calculateTotal()
        };
    }
}

// Address Management
class AddressManager {
    constructor() {
        this.addresses = this.loadAddresses();
        this.currentAddress = this.addresses[0] || null;
    }

    loadAddresses() {
        // In production, load from database/API
        return [{
            id: 1,
            name: 'John Doe',
            street: 'Malumet St. Lot 2 Block 156',
            barangay: 'Brgy Mabolo',
            city: 'Marikina City',
            phone: '+63 912 345 6789'
        }];
    }

    saveAddress(addressData) {
        if (this.currentAddress) {
            Object.assign(this.currentAddress, addressData);
        } else {
            addressData.id = Date.now();
            this.addresses.push(addressData);
            this.currentAddress = addressData;
        }
        // In production, save to database/API
        return this.currentAddress;
    }

    getCurrentAddress() {
        return this.currentAddress;
    }
}

// Payment Processing
class PaymentProcessor {
    constructor() {
        this.selectedMethod = 'cod';
    }

    selectMethod(method) {
        this.selectedMethod = method;
    }

    async processPayment(orderData) {
        // Placeholder for future API integration
        switch(this.selectedMethod) {
            case 'card':
                return await this.processCardPayment(orderData);
            case 'gcash':
                return await this.processGCashPayment(orderData);
            case 'cod':
                return await this.processCOD(orderData);
            default:
                throw new Error('Invalid payment method');
        }
    }

    async processCardPayment(orderData) {
        // Future integration with Stripe/PayMongo API
        console.log('Processing card payment...', orderData);
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    success: true,
                    transactionId: 'CARD_' + Date.now(),
                    method: 'card'
                });
            }, 1500);
        });
    }

    async processGCashPayment(orderData) {
        // Future integration with GCash API
        console.log('Processing GCash payment...', orderData);
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    success: true,
                    transactionId: 'GCASH_' + Date.now(),
                    method: 'gcash'
                });
            }, 1500);
        });
    }

    async processCOD(orderData) {
        // Cash on delivery - no payment processing needed
        console.log('Processing COD order...', orderData);
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    success: true,
                    transactionId: 'COD_' + Date.now(),
                    method: 'cod'
                });
            }, 500);
        });
    }
}

// Order Management
class OrderManager {
    constructor() {
        this.orders = [];
    }

    async createOrder(orderData) {
        const order = {
            id: 'ORD' + Date.now(),
            ...orderData,
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        this.orders.push(order);
        
        // In production, send to backend API
        await this.sendToBackend(order);
        
        return order;
    }

    async sendToBackend(order) {
        // Placeholder for future API integration
        console.log('Sending order to backend:', order);
        
        // Example API call structure:
        /*
        try {
            const response = await fetch('/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(order)
            });
            return await response.json();
        } catch (error) {
            console.error('Error sending order:', error);
            throw error;
        }
        */
        
        return new Promise(resolve => setTimeout(() => resolve(order), 500));
    }

    getOrders() {
        return this.orders;
    }
}

// Initialize managers
const cartManager = new CartManager();
const addressManager = new AddressManager();
const paymentProcessor = new PaymentProcessor();
const orderManager = new OrderManager();

// Initialize display
cartManager.updateDisplay();

// UI Functions
function toggleAddressEdit() {
    const display = document.getElementById('addressDisplay');
    const form = document.getElementById('addressForm');
    
    if (form.classList.contains('active')) {
        form.classList.remove('active');
        display.classList.remove('hidden');
    } else {
        form.classList.add('active');
        display.classList.add('hidden');
    }
}

function saveAddress() {
    const addressData = {
        name: document.getElementById('fullName').value,
        street: document.getElementById('street').value,
        barangay: document.getElementById('barangay').value,
        city: document.getElementById('city').value,
        phone: document.getElementById('phone').value
    };

    addressManager.saveAddress(addressData);

    // Update display
    document.getElementById('displayName').textContent = addressData.name;
    document.getElementById('displayStreet').textContent = addressData.street;
    document.getElementById('displayBarangay').textContent = addressData.barangay;
    document.getElementById('displayCity').textContent = addressData.city;

    toggleAddressEdit();
}

function selectPayment(method, element) {
    document.getElementById(method).checked = true;
    paymentProcessor.selectMethod(method);
    
    // Update UI
    document.querySelectorAll('.payment-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Find and select the clicked element
    if (element) {
        element.classList.add('selected');
    } else {
        // Fallback: find by radio button
        const option = document.querySelector(`#${method}`).closest('.payment-option');
        if (option) option.classList.add('selected');
    }
}

function handleSameAddress() {
    const checked = document.getElementById('sameAddress').checked;
    // In production, toggle delivery address fields
    console.log('Same address for delivery:', checked);
}

function applyDiscount() {
    const code = document.getElementById('discountCode').value.trim();
    
    if (!code) {
        alert('Please enter a discount code');
        return;
    }

    const success = cartManager.applyDiscountCode(code);
    
    if (success) {
        alert('Discount code applied successfully!');
        document.getElementById('discountCode').value = '';
    } else {
        alert('Invalid discount code. Try: SAVE10, SAVE20, or WELCOME');
    }
}

async function completeOrder() {
    const btn = document.querySelector('.complete-order-btn');
    btn.disabled = true;
    btn.textContent = 'Processing...';

    try {
        // Get all order data
        const orderData = {
            ...cartManager.getOrderData(),
            address: addressManager.getCurrentAddress(),
            paymentMethod: paymentProcessor.selectedMethod,
            sameAddress: document.getElementById('sameAddress').checked
        };

        // Validate order
        if (!orderData.address) {
            throw new Error('Please add a delivery address');
        }

        if (orderData.items.length === 0) {
            throw new Error('Your cart is empty');
        }

        // Process payment
        const paymentResult = await paymentProcessor.processPayment(orderData);
        
        if (!paymentResult.success) {
            throw new Error('Payment processing failed');
        }

        // Create order
        orderData.paymentResult = paymentResult;
        const order = await orderManager.createOrder(orderData);

        // Show success modal
        document.getElementById('orderId').textContent = order.id;
        document.getElementById('successModal').classList.add('active');

        // Log order for admin dashboard integration
        console.log('Order created successfully:', order);
        console.log('Ready to send to admin dashboard and order queue');

        // In production, you would:
        // 1. Send to order queue system
        // 2. Update admin dashboard via WebSocket or polling
        // 3. Send confirmation email/SMS
        // 4. Clear cart

    } catch (error) {
        alert('Error: ' + error.message);
        btn.disabled = false;
        btn.textContent = 'Complete Order';
    }
}

function closeModal() {
    document.getElementById('successModal').classList.remove('active');
    // In production, redirect to orders page or home
    window.location.href = '#menu';
}

// Public API for menu page integration
window.WhakapapaCheckout = {
    addToCart: function(item) {
        cartManager.addItem(item);
    },
    
    removeFromCart: function(itemId) {
        cartManager.removeItem(itemId);
    },
    
    updateQuantity: function(itemId, quantity) {
        cartManager.updateQuantity(itemId, quantity);
    },
    
    getCart: function() {
        return cartManager.cart;
    },
    
    clearCart: function() {
        cartManager.cart = [];
        cartManager.updateDisplay();
    }
};

// Initialize payment method selection
document.addEventListener('DOMContentLoaded', function() {
    const codOption = document.querySelector('.payment-option:has(#cod)');
    selectPayment('cod', codOption);
});