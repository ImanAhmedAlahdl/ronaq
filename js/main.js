// ملف main.js
// بيانات المنتجات
const products = [
    {
        id: 1,
        name: "فستان صيفي طويل",
        category: "fashion",
        price: 89.99,
        originalPrice: 120.00,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: true,
        badge: "جديد"
    },
    {
        id: 2,
        name: "حقيبة يد جلدية",
        category: "accessories",
        price: 45.50,
        originalPrice: 60.00,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: true,
        badge: "عرض"
    },
    {
        id: 3,
        name: "ساعة نسائية أنيقة",
        category: "accessories",
        price: 75.00,
        originalPrice: 100.00,
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: true,
        badge: "الأكثر مبيعاً"
    },
    {
        id: 4,
        name: "سروال جينز ضيق",
        category: "fashion",
        price: 65.00,
        originalPrice: 80.00,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: true,
        badge: ""
    },
    {
        id: 5,
        name: "أحذية كعب عالي",
        category: "shoes",
        price: 110.00,
        originalPrice: 150.00,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: true,
        badge: "عرض"
    },
    {
        id: 6,
        name: "بلوزة حريرية",
        category: "fashion",
        price: 55.00,
        originalPrice: 70.00,
        image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: false,
        badge: ""
    },
    {
        id: 7,
        name: "قلادة فضية",
        category: "accessories",
        price: 35.00,
        originalPrice: 50.00,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: false,
        badge: "جديد"
    },
    {
        id: 8,
        name: "أحذية رياضية",
        category: "shoes",
        price: 85.00,
        originalPrice: 110.00,
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: false,
        badge: ""
    }
];

// سلة التسوق
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة القائمة المتنقلة
    initNavbar();
    
    // تحميل المنتجات المميزة
    if (document.getElementById('featuredProducts')) {
        loadFeaturedProducts();
    }
    
    // تحميل جميع المنتجات
    if (document.getElementById('allProducts')) {
        loadAllProducts();
    }
    
    // تحميل سلة التسوق
    if (document.getElementById('cartItems')) {
        loadCart();
    }
    
    // تهيئة أزرار إضافة للسلة
    initAddToCartButtons();
    
    // تحديث عداد السلة
    updateCartCount();
    
    // تهيئة نظام المصادقة
    initAuth();
    
    // تهيئة معرض الصور
    initProductGallery();
    
    // تهيئة طرق الدفع
    initPaymentMethods();
});

// تهيئة القائمة المتنقلة
function initNavbar() {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
    
    // إغلاق القائمة عند النقر على رابط
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
        });
    });
}

// تحميل المنتجات المميزة
function loadFeaturedProducts() {
    const featuredProductsContainer = document.getElementById('featuredProducts');
    if (!featuredProductsContainer) return;
    
    // تصفية المنتجات المميزة فقط
    const featured = products.filter(product => product.featured);
    
    featuredProductsContainer.innerHTML = '';
    
    featured.forEach(product => {
        const productCard = createProductCard(product);
        featuredProductsContainer.appendChild(productCard);
    });
}

// تحميل جميع المنتجات
function loadAllProducts() {
    const allProductsContainer = document.getElementById('allProducts');
    if (!allProductsContainer) return;
    
    allProductsContainer.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        allProductsContainer.appendChild(productCard);
    });
}

// إنشاء بطاقة منتج
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-id', product.id);
    card.setAttribute('data-category', product.category);
    
    const badgeHTML = product.badge ? `<div class="product-badge">${product.badge}</div>` : '';
    
    const originalPriceHTML = product.originalPrice > product.price 
        ? `<span class="original-price">${product.originalPrice} ر.س</span>` 
        : '';
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            ${badgeHTML}
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <div class="product-price">
                <span class="current-price">${product.price} ر.س</span>
                ${originalPriceHTML}
            </div>
            <button class="add-to-cart" data-id="${product.id}">أضيفي إلى السلة</button>
        </div>
    `;
    
    return card;
}

// تهيئة أزرار إضافة للسلة
function initAddToCartButtons() {
    // أزرار إضافة للسلة في الصفحات
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            addToCart(productId);
            e.target.textContent = 'تم الإضافة ✓';
            e.target.style.backgroundColor = '#4CAF50';
            
            setTimeout(() => {
                e.target.textContent = 'أضيفي إلى السلة';
                e.target.style.backgroundColor = '';
            }, 1500);
        }
    });
    
    // أزرار إزالة من السلة
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('remove-item')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            removeFromCart(productId);
        }
    });
    
    // أزرار تعديل الكمية
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('quantity-btn')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            const action = e.target.getAttribute('data-action');
            updateQuantity(productId, action);
        }
    });
}

// إضافة منتج إلى السلة
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // التحقق إذا كان المنتج موجوداً بالفعل في السلة
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    // حفظ السلة في localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // تحديث عداد السلة
    updateCartCount();
    
    // إذا كنا في صفحة السلة، قم بتحديثها
    if (document.getElementById('cartItems')) {
        loadCart();
    }
}

// إزالة منتج من السلة
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    loadCart();
}

// تحديث كمية المنتج في السلة
function updateQuantity(productId, action) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    if (action === 'increase') {
        item.quantity += 1;
    } else if (action === 'decrease' && item.quantity > 1) {
        item.quantity -= 1;
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    loadCart();
}

// تحديث عداد السلة
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
}

// تحميل سلة التسوق
function loadCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartSummaryContainer = document.getElementById('cartSummary');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart"><p>سلة التسوق فارغة</p><a href="products.html" class="btn">تصفح المنتجات</a></div>';
        
        if (cartSummaryContainer) {
            cartSummaryContainer.innerHTML = '';
        }
        
        return;
    }
    
    // عرض عناصر السلة
    cartItemsContainer.innerHTML = '';
    let subtotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <div class="cart-item-price">${item.price} ر.س</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" data-id="${item.id}" data-action="decrease">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" data-id="${item.id}" data-action="increase">+</button>
                </div>
            </div>
            <div class="cart-item-actions">
                <div class="cart-item-total">${itemTotal.toFixed(2)} ر.س</div>
                <div class="remove-item" data-id="${item.id}"><i class="fas fa-trash"></i></div>
            </div>
        `;
        
        cartItemsContainer.appendChild(cartItem);
    });
    
    // عرض ملخص السلة
    if (cartSummaryContainer) {
        const shipping = subtotal > 200 ? 0 : 25;
        const total = subtotal + shipping;
        
        cartSummaryContainer.innerHTML = `
            <div class="summary-row">
                <span>المجموع الفرعي</span>
                <span>${subtotal.toFixed(2)} ر.س</span>
            </div>
            <div class="summary-row">
                <span>الشحن</span>
                <span>${shipping === 0 ? 'مجاني' : shipping + ' ر.س'}</span>
            </div>
            <div class="summary-row summary-total">
                <span>المجموع الكلي</span>
                <span>${total.toFixed(2)} ر.س</span>
            </div>
            <button class="btn checkout-btn" onclick="window.location.href='checkout.html'">إتمام الشراء</button>
        `;
    }
}

// تهيئة نظام المصادقة
function initAuth() {
    const authTabs = document.querySelectorAll('.auth-tab');
    const authForms = document.querySelectorAll('.auth-form');
    
    if (authTabs.length === 0) return;
    
    // تبديل بين تسجيل الدخول والتسجيل
    authTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            
            // تحديث التبويبات النشطة
            authTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // تحديث النماذج النشطة
            authForms.forEach(form => {
                form.classList.remove('active');
                if (form.id === target) {
                    form.classList.add('active');
                }
            });
        });
    });
    
    // معالجة تسجيل الدخول
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('#loginEmail').value;
            const password = this.querySelector('#loginPassword').value;
            
            // هنا نضع منطق تسجيل الدخول الفعلي
            alert(`تم تسجيل الدخول بنجاح: ${email}`);
            window.location.href = 'index.html';
        });
    }
    
    // معالجة التسجيل
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = this.querySelector('#registerName').value;
            const email = this.querySelector('#registerEmail').value;
            const password = this.querySelector('#registerPassword').value;
            
            // هنا نضع منطق التسجيل الفعلي
            alert(`تم إنشاء حساب جديد: ${name}`);
            window.location.href = 'index.html';
        });
    }
}

// تهيئة معرض الصور للمنتج
function initProductGallery() {
    const thumbs = document.querySelectorAll('.thumb');
    const mainImage = document.querySelector('.gallery-main img');
    
    if (thumbs.length === 0 || !mainImage) return;
    
    thumbs.forEach(thumb => {
        thumb.addEventListener('click', function() {
            // إزالة النشط من جميع الصور المصغرة
            thumbs.forEach(t => t.classList.remove('active'));
            
            // إضافة النشط للصورة المحددة
            this.classList.add('active');
            
            // تحديث الصورة الرئيسية
            const newSrc = this.getAttribute('data-src');
            if (newSrc) {
                mainImage.src = newSrc;
            }
        });
    });
}

// تهيئة طرق الدفع
function initPaymentMethods() {
    const paymentOptions = document.querySelectorAll('.payment-option');
    
    if (paymentOptions.length === 0) return;
    
    paymentOptions.forEach(option => {
        option.addEventListener('click', function() {
            // إزالة النشط من جميع الخيارات
            paymentOptions.forEach(o => o.classList.remove('active'));
            
            // إضافة النشط للخيار المحدد
            this.classList.add('active');
            
            // تحديث زر الراديو إذا كان موجوداً
            const radio = this.querySelector('input[type="radio"]');
            if (radio) {
                radio.checked = true;
            }
        });
    });
}

// تصفية المنتجات حسب الفئة
function filterProducts(category) {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
    
    // تحديث أزرار الفلتر النشطة
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        if (btn.getAttribute('data-filter') === category) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// تهيئة أزرار الفلتر
function initFilterButtons() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            filterProducts(filter);
        });
    });
}