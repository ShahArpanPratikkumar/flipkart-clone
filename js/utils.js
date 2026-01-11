function formatPrice(price) { return 'â‚¹' + Number(price).toLocaleString('en-IN'); }

function calculateDiscount(original, discounted) { return Math.round(((original - discounted) / original) * 100); }

function getCart() { return JSON.parse(localStorage.getItem('cart')) || []; }

function saveCart(cart) { localStorage.setItem('cart', JSON.stringify(cart)); }

function addToCart(item) { let cart = getCart(); cart.push(item); saveCart(cart); }

function removeFromCart(id) { let cart = getCart(); cart = cart.filter(i => i.id !== id); saveCart(cart); }

function clearCart() { localStorage.removeItem('cart'); }

function getCartTotal() { return getCart().reduce((total, item) => total + item.price, 0); }

function validateEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }

function validatePhone(phone) { return /^[6-9]\d{9}$/.test(phone); }

function debounce(func, delay) { let timeout; return function(...args) { clearTimeout(timeout); timeout = setTimeout(() => func.apply(this, args), delay); }; }

