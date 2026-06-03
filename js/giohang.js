/* ============================================================
   DatStory – giohang.js
   Dữ liệu sản phẩm đồ gia dụng + logic giỏ hàng
   ============================================================ */

const categoryLabel = {
    bep:        'Nhà bếp',
    dientu:     'Thiết bị điện',
    phongkhach: 'Phòng khách',
    phongngu:   'Phòng ngủ',
    vesinhnha:  'Vệ sinh nhà cửa'
};

const products = [
    { id:1,  name:'Nồi cơm điện Sunhouse 1.8L',       price:650000,  category:'bep',        image:'https://picsum.photos/seed/ricecooker1/400/300',    featured:true  },
    { id:2,  name:'Máy xay sinh tố Philips HR2221',    price:890000,  category:'bep',        image:'https://picsum.photos/seed/blender22/400/300',       featured:true  },
    { id:3,  name:'Chảo chống dính Tefal 28cm',        price:380000,  category:'bep',        image:'https://picsum.photos/seed/tefalpan/400/300',        featured:true  },
    { id:4,  name:'Ấm đun nước điện Kangaroo 1.8L',    price:180000,  category:'dientu',     image:'https://picsum.photos/seed/kettle99/400/300',        featured:true  },
    { id:5,  name:'Bộ chén đĩa sứ Minh Long 12 món',  price:520000,  category:'bep',        image:'https://picsum.photos/seed/ceramicset/400/300',      featured:false },
    { id:6,  name:'Nồi áp suất điện Instant Pot 6L',  price:1250000, category:'bep',        image:'https://picsum.photos/seed/instantpot/400/300',      featured:false },
    { id:7,  name:'Bàn ủi hơi nước Electrolux',       price:450000,  category:'dientu',     image:'https://picsum.photos/seed/steamiron/400/300',       featured:false },
    { id:8,  name:'Quạt đứng Panasonic F-409MG',       price:750000,  category:'dientu',     image:'https://picsum.photos/seed/fanpanasonic/400/300',    featured:false },
    { id:9,  name:'Máy hút bụi Xiaomi G10 18000Pa',   price:1200000, category:'dientu',     image:'https://picsum.photos/seed/xiaomivac/400/300',       featured:false },
    { id:10, name:'Máy lọc không khí Sharp KC-G50',   price:2800000, category:'dientu',     image:'https://picsum.photos/seed/airpurifier/400/300',     featured:false },
    { id:11, name:'Bộ chăn ga gối cotton cao cấp',    price:890000,  category:'phongngu',   image:'https://picsum.photos/seed/bedding44/400/300',       featured:false },
    { id:12, name:'Gối ngủ Memory Foam Everon',        price:350000,  category:'phongngu',   image:'https://picsum.photos/seed/pillow88/400/300',        featured:false },
    { id:13, name:'Rèm cửa vải linen 1.4m × 2m',     price:480000,  category:'phongkhach', image:'https://picsum.photos/seed/curtain77/400/300',       featured:false },
    { id:14, name:'Thảm trải sàn phòng khách 160×230',price:650000,  category:'phongkhach', image:'https://picsum.photos/seed/carpet55/400/300',        featured:false },
    { id:15, name:'Nước lau sàn nhà Sunlight 3.8L',   price:55000,   category:'vesinhnha',  image:'https://picsum.photos/seed/cleanerfloor/400/300',    featured:false }
];

/* ── Giỏ hàng ── */
let cart = [];

function initCart() {
    const saved = localStorage.getItem('cart_datstory');
    if (saved) cart = JSON.parse(saved);
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('cart_datstory', JSON.stringify(cart));
}

function addToCart(productId, qty = 1) {
    const p = products.find(x => x.id === productId);
    if (!p) return;
    const item = cart.find(x => x.id === productId);
    if (item) { item.quantity += qty; }
    else { cart.push({ id:p.id, name:p.name, price:p.price, quantity:qty, image:p.image }); }
    saveCart();
    updateCartUI();
    showNotification('✅ Đã thêm "' + p.name + '" vào giỏ hàng!');
}

function removeFromCart(productId) {
    cart = cart.filter(x => x.id !== productId);
    saveCart(); updateCartUI();
}

function updateQuantity(productId, newQty) {
    if (newQty <= 0) { removeFromCart(productId); return; }
    const item = cart.find(x => x.id === productId);
    if (item) { item.quantity = newQty; saveCart(); updateCartUI(); }
}

function updateCartUI() {
    /* badge */
    const total = cart.reduce((s, x) => s + x.quantity, 0);
    document.querySelectorAll('#cartCount').forEach(el => { if (el) el.textContent = total; });

    /* cart page */
    const cartDiv = document.getElementById('cartItems');
    if (cartDiv) {
        if (cart.length === 0) {
            cartDiv.innerHTML = '<div class="empty-cart">🛒 Giỏ hàng của bạn đang trống</div>';
        } else {
            cartDiv.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}"
                         onerror="this.src='https://placehold.co/72x72/f5f0e8/1b4332?text=SP'">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>${item.price.toLocaleString('vi-VN')}đ</p>
                    </div>
                    <div class="cart-item-quantity">
                        <button onclick="updateQuantity(${item.id},${item.quantity-1})">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id},${item.quantity+1})">+</button>
                    </div>
                    <div class="cart-item-total">${(item.price*item.quantity).toLocaleString('vi-VN')}đ</div>
                    <button class="remove-btn" title="Xoá" onclick="removeFromCart(${item.id})">🗑</button>
                </div>
            `).join('');
        }

        const subtotal = cart.reduce((s, x) => s + x.price * x.quantity, 0);
        const shipping = 30000;
        const el_sub   = document.getElementById('subtotal');
        const el_tot   = document.getElementById('total');
        if (el_sub) el_sub.textContent = subtotal.toLocaleString('vi-VN') + 'đ';
        if (el_tot) el_tot.textContent = (subtotal + shipping).toLocaleString('vi-VN') + 'đ';
    }

    renderProducts();
}

/* ── Render sản phẩm ── */
let currentFilter = 'all';

function renderProducts() {
    const featDiv = document.getElementById('featuredProducts');
    if (featDiv) {
        featDiv.innerHTML = products
            .filter(p => p.featured)
            .map(productCard)
            .join('');
    }

    const allDiv = document.getElementById('allProducts');
    if (allDiv) {
        const list = currentFilter === 'all'
            ? products
            : products.filter(p => p.category === currentFilter);
        allDiv.innerHTML = list.map(productCard).join('');
    }
}

function productCard(p) {
    const fallback = encodeURIComponent(p.name);
    return `
        <div class="product-card">
            <img src="${p.image}" alt="${p.name}"
                 onerror="this.src='https://placehold.co/400x300/f5f0e8/1b4332?text=${fallback}'">
            <div class="product-card-body">
                <span class="category-tag">${categoryLabel[p.category] || p.category}</span>
                <h3>${p.name}</h3>
                <p class="price">${p.price.toLocaleString('vi-VN')}đ</p>
                <button onclick="addToCart(${p.id})">🛒 Thêm giỏ hàng</button>
            </div>
        </div>`;
}

function setupFilters() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.category;
            renderProducts();
        });
    });
}

/* ── Thông báo ── */
function showNotification(msg) {
    const el = document.getElementById('cartNotification');
    if (el) {
        el.textContent = msg;
        el.style.display = 'block';
        clearTimeout(el._t);
        el._t = setTimeout(() => { el.style.display = 'none'; }, 2500);
    } else {
        alert(msg);
    }
}

/* ── Thanh toán ── */
function checkout() {
    if (!isLoggedIn()) {
        sessionStorage.setItem('returnUrl', 'giohang.html');
        showNotification('Vui lòng đăng nhập để thanh toán!');
        setTimeout(() => { window.location.href = 'dangnhap.html'; }, 1200);
        return;
    }
    if (cart.length === 0) { showNotification('Giỏ hàng đang trống!'); return; }

    const total = cart.reduce((s, x) => s + x.price * x.quantity, 0) + 30000;
    alert(`✅ Thanh toán thành công!\n\nĐơn hàng của bạn đã được ghi nhận.\nTổng tiền: ${total.toLocaleString('vi-VN')}đ\n\n📧 Chúng tôi sẽ xác nhận qua email trong 5 phút.`);
    cart = [];
    saveCart();
    updateCartUI();
    window.location.href = 'index.html';
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
    initCart();
    setupFilters();
    renderProducts();

    const btn = document.getElementById('checkoutBtn');
    if (btn) btn.addEventListener('click', checkout);
});
