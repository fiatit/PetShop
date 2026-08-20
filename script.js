// ============================================
// DATA - Productos
// ============================================
const products = [
    { id: 1, name: "Royal Canin Perro Adulto Raza Mediana", category: "comida", price: 89990, oldPrice: 109990, image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400", badge: "sale", rating: 4.8, reviews: 234, sold: 1520 },
    { id: 2, name: "Pedigree Carne y Vegetales 15kg", category: "comida", price: 45990, oldPrice: null, image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400", badge: "hot", rating: 4.6, reviews: 189, sold: 2310 },
    { id: 3, name: "Whiskas Gatos Adultos Pollo 11kg", category: "comida", price: 52990, oldPrice: 64990, image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400", badge: "sale", rating: 4.7, reviews: 156, sold: 1890 },
    { id: 4, name: "Hueso de Cuero Natural Grande", category: "juguetes", price: 12990, oldPrice: null, image: "https://images.unsplash.com/photo-1534361960057-19889db9621e?w=400", badge: "new", rating: 4.5, reviews: 87, sold: 890 },
    { id: 5, name: "Juguete Interactivo Pelota Lanzadora", category: "juguetes", price: 18990, oldPrice: 24990, image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400", badge: "sale", rating: 4.9, reviews: 312, sold: 3200 },
    { id: 6, name: "Shampoo Antipulgas para Perros 500ml", category: "cuidado", price: 15990, oldPrice: null, image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400", badge: null, rating: 4.4, reviews: 98, sold: 760 },
    { id: 7, name: "Collar Ajustable con Placa ID", category: "accesorios", price: 22990, oldPrice: 29990, image: "https://images.unsplash.com/photo-1583337130417-13571c44d4b8?w=400", badge: "sale", rating: 4.7, reviews: 145, sold: 1100 },
    { id: 8, name: "Cama Orthopedic Foam XL para Perros", category: "accesorios", price: 89990, oldPrice: 119990, image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400", badge: "sale", rating: 4.9, reviews: 203, sold: 670 },
    { id: 9, name: "Cat Chow Gatos Sterilized 10kg", category: "comida", price: 38990, oldPrice: null, image: "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=400", badge: "new", rating: 4.6, reviews: 167, sold: 1450 },
    { id: 10, name: "Cepillo Deslanador para Gatos", category: "cuidado", price: 9990, oldPrice: 14990, image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400", badge: "sale", rating: 4.3, reviews: 76, sold: 540 },
    { id: 11, name: "Pretzels de Pollo Training Snacks", category: "comida", price: 8990, oldPrice: null, image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400", badge: "hot", rating: 4.8, reviews: 289, sold: 4100 },
    { id: 12, name: "Correa Retráctil 5 metros Resistente", category: "accesorios", price: 27990, oldPrice: 34990, image: "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=400", badge: "sale", rating: 4.5, reviews: 134, sold: 980 }
];

// ============================================
// DOM ELEMENTS
// ============================================
const productsGrid = document.getElementById("products-grid");
const bestsellersGrid = document.getElementById("bestsellers-grid");
const cartSidebar = document.getElementById("cart-sidebar");
const cartOverlay = document.getElementById("cart-overlay");
const cartItems = document.getElementById("cart-items");
const cartFooter = document.getElementById("cart-footer");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const toast = document.getElementById("toast");
const toastText = document.getElementById("toast-text");
const navMenu = document.getElementById("nav-menu");
const navToggle = document.getElementById("nav-toggle");
const navClose = document.getElementById("nav-close");
const header = document.getElementById("header");
const backToTop = document.getElementById("back-to-top");

let cart = [];
let visibleProducts = 8;

// ============================================
// RENDER PRODUCTS
// ============================================
function renderProducts(filter = "todos") {
    const filtered = filter === "todos" ? products : products.filter(p => p.category === filter);
    const toShow = filtered.slice(0, visibleProducts);

    productsGrid.innerHTML = toShow.map(p => `
        <div class="product-card" data-category="${p.category}">
            ${p.badge ? `<span class="product-card__badge badge--${p.badge}">${p.badge === "sale" ? "-30%" : p.badge === "new" ? "Nuevo" : "Popular"}</span>` : ""}
            <button class="product-card__wishlist" onclick="toggleWishlist(this)"><i class="far fa-heart"></i></button>
            <div class="product-card__image">
                <img src="${p.image}" alt="${p.name}" loading="lazy">
            </div>
            <div class="product-card__content">
                <span class="product-card__category">${p.category.charAt(0).toUpperCase() + p.category.slice(1)}</span>
                <h3 class="product-card__title">${p.name}</h3>
                <div class="product-card__rating">
                    <span class="product-card__stars">${getStars(p.rating)}</span>
                    <span class="product-card__reviews">(${p.reviews})</span>
                </div>
                <div class="product-card__price">
                    <span class="price__current">$${p.price.toLocaleString("es-CO")}</span>
                    ${p.oldPrice ? `<span class="price__old">$${p.oldPrice.toLocaleString("es-CO")}</span>` : ""}
                </div>
                <div class="product-card__actions">
                    <button class="product-card__btn product-card__btn--cart" onclick="addToCart(${p.id})">
                        <i class="fas fa-cart-plus"></i> Agregar
                    </button>
                    <button class="product-card__btn product-card__btn--quick">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join("");

    const loadMoreBtn = document.getElementById("load-more");
    if (loadMoreBtn) {
        loadMoreBtn.style.display = filtered.length <= visibleProducts ? "none" : "inline-flex";
    }
}

function getStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    let stars = "";
    for (let i = 0; i < full; i++) stars += '<i class="fas fa-star"></i>';
    if (half) stars += '<i class="fas fa-star-half-stroke"></i>';
    for (let i = full + half; i < 5; i++) stars += '<i class="far fa-star"></i>';
    return stars;
}

// ============================================
// BESTSELLERS
// ============================================
function renderBestsellers() {
    const sorted = [...products].sort((a, b) => b.sold - a.sold).slice(0, 6);
    bestsellersGrid.innerHTML = sorted.map((p, i) => `
        <div class="bestseller-card">
            <span class="bestseller-card__rank">${i + 1}</span>
            <div class="bestseller-card__image">
                <img src="${p.image}" alt="${p.name}" loading="lazy">
            </div>
            <div class="bestseller-card__info">
                <h4 class="bestseller-card__title">${p.name}</h4>
                <span class="bestseller-card__price">$${p.price.toLocaleString("es-CO")}</span>
                <span class="bestseller-card__sold">${p.sold.toLocaleString()} vendidos</span>
            </div>
        </div>
    `).join("");
}

// ============================================
// CART
// ============================================
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCart();
    showToast(`${product.name.substring(0, 30)}... agregado al carrito`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function changeQty(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            removeFromCart(productId);
            return;
        }
    }
    updateCart();
}

function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartCount.textContent = totalItems;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="cart__empty"><i class="fas fa-shopping-bag"></i><br>Tu carrito está vacío</p>';
        cartFooter.style.display = "none";
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart__item">
                <div class="cart__item-img">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart__item-info">
                    <h4 class="cart__item-title">${item.name.substring(0, 35)}...</h4>
                    <span class="cart__item-price">$${(item.price * item.qty).toLocaleString("es-CO")}</span>
                    <div class="cart__item-qty">
                        <button class="qty-btn" onclick="changeQty(${item.id}, -1)"><i class="fas fa-minus"></i></button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="changeQty(${item.id}, 1)"><i class="fas fa-plus"></i></button>
                    </div>
                    <button class="cart__item-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i> Eliminar</button>
                </div>
            </div>
        `).join("");
        cartFooter.style.display = "block";
        cartTotal.textContent = `$${totalPrice.toLocaleString("es-CO")}`;
    }
}

function openCart() {
    cartSidebar.classList.add("open");
    cartOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeCart() {
    cartSidebar.classList.remove("open");
    cartOverlay.classList.remove("open");
    document.body.style.overflow = "";
}

// ============================================
// TOAST
// ============================================
function showToast(message) {
    toastText.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3000);
}

// ============================================
// WISHLIST
// ============================================
function toggleWishlist(btn) {
    btn.classList.toggle("active");
    const icon = btn.querySelector("i");
    if (btn.classList.contains("active")) {
        icon.classList.replace("far", "fas");
        showToast("Agregado a favoritos");
    } else {
        icon.classList.replace("fas", "far");
        showToast("Eliminado de favoritos");
    }
}

// ============================================
// FILTERS
// ============================================
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        visibleProducts = 8;
        renderProducts(btn.dataset.filter);
    });
});

// ============================================
// LOAD MORE
// ============================================
document.getElementById("load-more")?.addEventListener("click", () => {
    visibleProducts += 4;
    const activeFilter = document.querySelector(".filter-btn.active")?.dataset.filter || "todos";
    renderProducts(activeFilter);
});

// ============================================
// MOBILE NAV
// ============================================
navToggle?.addEventListener("click", () => navMenu.classList.add("show"));
navClose?.addEventListener("click", () => navMenu.classList.remove("show"));

document.querySelectorAll(".nav__link").forEach(link => {
    link.addEventListener("click", () => navMenu.classList.remove("show"));
});

// ============================================
// HEADER SCROLL
// ============================================
window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 50);
    backToTop.classList.toggle("show", window.scrollY > 500);
});

// ============================================
// ACTIVE NAV LINK ON SCROLL
// ============================================
const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");
        const link = document.querySelector(`.nav__link[href="#${id}"]`);
        if (link) {
            link.classList.toggle("active", scrollY >= top && scrollY < top + height);
        }
    });
});

// ============================================
// CART EVENTS
// ============================================
document.getElementById("cart-btn")?.addEventListener("click", openCart);
document.getElementById("cart-close")?.addEventListener("click", closeCart);
cartOverlay?.addEventListener("click", closeCart);

// ============================================
// COUNTDOWN TIMER
// ============================================
function startCountdown() {
    const end = new Date();
    end.setDate(end.getDate() + 2);
    end.setHours(end.getHours() + 14);

    function update() {
        const now = new Date();
        const diff = end - now;

        if (diff <= 0) return;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById("days").textContent = String(days).padStart(2, "0");
        document.getElementById("hours").textContent = String(hours).padStart(2, "0");
        document.getElementById("minutes").textContent = String(mins).padStart(2, "0");
        document.getElementById("seconds").textContent = String(secs).padStart(2, "0");
    }

    update();
    setInterval(update, 1000);
}

// ============================================
// FORMS
// ============================================
document.getElementById("newsletter-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Suscripcion exitosa. Revisa tu correo.");
    e.target.reset();
});

document.getElementById("contact-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Mensaje enviado. Te responderemos pronto.");
    e.target.reset();
});

// ============================================
// INIT
// ============================================
renderProducts();
renderBestsellers();
startCountdown();
