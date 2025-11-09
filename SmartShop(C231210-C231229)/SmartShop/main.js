// SmartShop main.js

// API Endpoints
const PRODUCT_API = 'https://fakestoreapi.com/products';
const REVIEW_API = 'https://jsonplaceholder.typicode.com/comments?_limit=5';

// Banner Images
const bannerImages = [
    'https://via.placeholder.com/900x200?text=Promo+1',
    'https://via.placeholder.com/900x200?text=Promo+2',
    'https://via.placeholder.com/900x200?text=Promo+3',
    'https://via.placeholder.com/900x200?text=Promo+4'
];

// DOM Elements
const productList = document.getElementById('product-list');
const cartItems = document.getElementById('cart-items');
const cartSummary = document.getElementById('cart-summary');
const reviewCarousel = document.getElementById('review-carousel');
const banner = document.getElementById('banner');
const balanceAmount = document.getElementById('balance-amount');
const addMoneyBtn = document.getElementById('add-money');

// State
let cart = [];
let balance = 1000;
let bannerIndex = 0;
let reviews = [];

// Banner logic
function showBanner(idx) {
    banner.innerHTML = `<img src="${bannerImages[idx]}" class="w-full h-48 object-cover rounded shadow" alt="Banner Promo"/>`;
}
function nextBanner() {
    bannerIndex = (bannerIndex + 1) % bannerImages.length;
    showBanner(bannerIndex);
}
function prevBanner() {
    bannerIndex = (bannerIndex - 1 + bannerImages.length) % bannerImages.length;
    showBanner(bannerIndex);
}
// Initial banner load and controls
showBanner(bannerIndex);
setInterval(nextBanner, 5000); // auto slide every 5s

// Product Section
fetch(PRODUCT_API)
    .then(res => res.json())
    .then(products => {
        productList.innerHTML = '';
        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'bg-white p-4 rounded shadow flex flex-col';
            card.innerHTML = `
                <img src="${product.image}" class="w-full h-32 object-contain mb-2"/>
                <h3 class="font-bold">${product.title}</h3>
                <p class="text-sm">${product.description.substring(0, 60)}...</p>
                <span class="mt-1"><b>৳${product.price}</b> | ⭐${product.rating && product.rating.rate}</span>
                <button class="mt-2 px-2 py-1 bg-blue-700 text-white rounded add-to-cart" data-id="${product.id}">Add to Cart</button>
            `;
            productList.appendChild(card);
        });
        // Attach add-to-cart listeners
        document.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.onclick = () => addToCart(btn.dataset.id, products);
        });
    });

// Cart logic
function addToCart(id, products) {
    const product = products.find(p => p.id == id);
    cart.push(product);
    updateCart();
}
function removeFromCart(idx) {
    cart.splice(idx, 1);
    updateCart();
}
function updateCart() {
    cartItems.innerHTML = cart.map((item, idx) =>
        `<div class="flex justify-between items-center mb-2">
            <span>${item.title} (৳${item.price})</span>
            <button onclick="removeFromCart(${idx})" class="text-red-500">Remove</button>
        </div>`
    ).join('');
    updateCartSummary();
}
window.removeFromCart = removeFromCart; // Expose to DOM

function updateCartSummary() {
    let subtotal = cart.reduce((a, p) => a + p.price, 0);
    let delivery = subtotal > 0 ? 50 : 0;
    let shipping = subtotal > 0 ? 30 : 0;
    let discount = 0;
    let finalTotal = subtotal + delivery + shipping;

    // Coupon code
    const coupon = 'SMART10';
    if (finalTotal > 0) discount = finalTotal * 0.1;
    finalTotal -= discount;

    // Check balance
    if (finalTotal > balance) {
        cartSummary.innerHTML = `<div class="text-red-700">Warning: Balance insufficient!</div>`;
    }
    cartSummary.innerHTML = `
        <div>Subtotal: ৳${subtotal.toFixed(2)}</div>
        <div>Delivery: ৳${delivery}</div>
        <div>Shipping: ৳${shipping}</div>
        <div>Discount (SMART10): -৳${discount.toFixed(2)}</div>
        <div class="font-bold">Total: ৳${finalTotal.toFixed(2)}</div>
    `;
}

// User Balance System
balanceAmount.textContent = `${balance} BDT`;
addMoneyBtn.addEventListener('click', () => {
    balance += 1000;
    balanceAmount.textContent = `${balance} BDT`;
    updateCartSummary();
});

// Review Section
fetch(REVIEW_API)
    .then(res => res.json())
    .then(data => {
        reviews = data;
        showReviews(0);
    });
let currentReviewIndex = 0;
function showReviews(idx) {
    if (!reviews.length) return;
    const review = reviews[idx];
    reviewCarousel.innerHTML = `
        <div>
            <p class="font-bold">"${review.name}"</p>
            <p>${review.body}</p>
            <span class="text-sm text-gray-600">Rating: ${Math.floor(Math.random() * 5) + 1}/5</span>
        </div>
        <div class="mt-2 flex">
            <button class="mr-2 px-2 py-1 bg-blue-500 text-white rounded" onclick="prevReview()">Prev</button>
            <button class="px-2 py-1 bg-blue-500 text-white rounded" onclick="nextReview()">Next</button>
        </div>
    `;
}
window.nextReview = function() {
    currentReviewIndex = (currentReviewIndex + 1) % reviews.length;
    showReviews(currentReviewIndex);
};
window.prevReview = function() {
    currentReviewIndex = (currentReviewIndex - 1 + reviews.length) % reviews.length;
    showReviews(currentReviewIndex);
};

// Contact Form logic
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        document.getElementById('thank-you-message').classList.remove('hidden');
        contactForm.reset();
        setTimeout(() => document.getElementById('thank-you-message').classList.add('hidden'), 3500);
    });
}

// Active menu highlight logic
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('font-bold', 'underline'));
        item.classList.add('font-bold', 'underline');
    });
});
