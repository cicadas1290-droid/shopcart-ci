const products = [
    { id: 1, title: "Смартфон", price: 25000, icon: "📱" },
    { id: 2, title: "Ноутбук", price: 60000, icon: "💻" },
    { id: 3, title: "Наушники", price: 3000, icon: "🎧" },
    { id: 4, title: "Умные часы", price: 15000, icon: "⌚" }
];

let cart = JSON.parse(localStorage.getItem('shopcart')) || [];

const productsContainer = document.getElementById('products-container');
const cartSection = document.getElementById('cart-section');
const catalogSection = document.getElementById('catalog');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountSpan = document.getElementById('cart-count');
const totalPriceSpan = document.getElementById('total-price');
const checkoutModal = document.getElementById('checkout-modal');
const orderForm = document.getElementById('order-form');

function renderProducts() {
    productsContainer.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img">${product.icon}</div>
            <div class="product-title">${product.title}</div>
            <div class="product-price">${product.price} ₽</div>
            <button onclick="addToCart(${product.id})">В корзину</button>
        `;
        productsContainer.appendChild(card);
    });
}

function renderCart() {
    cartItemsContainer.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; color:#888;">Корзина пуста</p>';
    } else {
        cart.forEach(item => {
            const product = products.find(p => p.id === item.id);
            total += product.price * item.quantity;

            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div>
                    <strong>${product.icon} ${product.title}</strong><br>
                    ${product.price} ₽
                </div>
                <div class="cart-item-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button onclick="removeFromCart(${item.id})" style="background:#e74c3c;">Удалить</button>
                </div>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
    }

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountSpan.textContent = totalItems;
    totalPriceSpan.textContent = total;
}


function saveCart() {
    localStorage.setItem('shopcart', JSON.stringify(cart));
}

function addToCart(productId) {
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }
    saveCart();
    renderCart();
    alert('Товар добавлен в корзину!');
}

function changeQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            renderCart();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
}

document.getElementById('cart-btn').addEventListener('click', () => {
    catalogSection.classList.add('hidden');
    cartSection.classList.remove('hidden');
});

document.getElementById('back-to-catalog').addEventListener('click', () => {
    cartSection.classList.add('hidden');
    catalogSection.classList.remove('hidden');
});

document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Корзина пуста! Добавьте товары.');
        return;
    }
    checkoutModal.classList.remove('hidden');
});

document.getElementById('close-modal').addEventListener('click', () => {
    checkoutModal.classList.add('hidden');
    clearErrors();
});


function clearErrors() {
    document.getElementById('name-error').textContent = '';
    document.getElementById('phone-error').textContent = '';
    document.getElementById('name').style.borderColor = '#ccc';
    document.getElementById('phone').style.borderColor = '#ccc';
}

orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    let isValid = true;

    if (nameInput.value.trim() === '') {
        document.getElementById('name-error').textContent = 'Введите имя';
        nameInput.style.borderColor = '#e74c3c';
        isValid = false;
    }

    if (phoneInput.value.trim() === '') {
        document.getElementById('phone-error').textContent = 'Введите телефон';
        phoneInput.style.borderColor = '#e74c3c';
        isValid = false;
    }

    if (isValid) {
        const orderData = {
            name: nameInput.value,
            phone: phoneInput.value,
            items: cart,
            total: totalPriceSpan.textContent,
            date: new Date().toLocaleString()
        };

        console.log('Заказ успешно оформлен:', orderData);
        alert(`Спасибо, ${orderData.name}! Ваш заказ на сумму ${orderData.total} ₽ принят.`);

        cart = [];
        saveCart();
        renderCart();
        orderForm.reset();
        checkoutModal.classList.add('hidden');
        
        cartSection.classList.add('hidden');
        catalogSection.classList.remove('hidden');
    }
});

renderProducts();
renderCart();