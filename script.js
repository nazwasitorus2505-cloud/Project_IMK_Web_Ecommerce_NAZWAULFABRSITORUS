/* ==========================================
   ULFA UNIVERSE - SCRIPT.JS
   ========================================== */

// ========== DATA PRODUK ==========
const products = [
    // Fashion (4)
    { id:1, name:"Blouse Elegant Premium", price:120000, category:"fashion", badge:"Sale",
      desc:"Blouse elegan berbahan premium dengan detail cantik. Cocok untuk acara formal maupun semi-formal. Nyaman dipakai sepanjang hari dengan bahan adem.",
      image:"blouse.jpeg" },
    { id:2, name:"Blazer Batik Wanita", price:260000, category:"fashion", badge:"",
      desc:"Blazer batik kekinian bahan adem premium. Potongan slimfit bikin badan kelihatan ramping. Cocok buat kerja, wisuda, kondangan, daily.",
      image:"outer_batik.jpeg" },
    { id:3, name:"Hijab Instant Premium", price:85000, category:"fashion", badge:"",
      desc:"Hijab instant dengan bahan voal premium. Mudah dipakai, tidak mudah kusut, dan nyaman untuk aktivitas sehari-hari.",
      image:"hijab.webp" },
    { id:4, name:"Gaun Pesta Luxe", price:320000, category:"fashion", badge:"Best Seller",
      desc:"Gaun pesta mewah dengan detail sequin dan belahan elegan. Bahan jatuh sempurna, membuat Anda tampil memukau.",
      image:"gaun.jpg" },

    // Elektronik (4)
    { id:5, name:"Earbuds Pro Wireless", price:4375000, category:"elektronik", badge:"Best Seller",
      desc:"Earbuds wireless dengan noise cancelling aktif, bass mendalam, dan baterai 30 jam. Dilengkapi charging case wireless.",
      image:"earbuds.jpg" },
    { id:6, name:"Smartwatch Ultra", price:2150000, category:"elektronik", badge:"New",
      desc:"Smartwatch dengan layar AMOLED, fitur kesehatan lengkap, GPS, dan water resistant 50m. Baterai tahan 14 hari.",
      image:"smartwatch.webp" },
    { id:7, name:"Powerbank 20000mAh", price:185000, category:"elektronik", badge:"",
      desc:"Powerbank kapasitas besar dengan fast charging 22.5W. Bisa mengisi 3 perangkat sekaligus. Desain slim dan portable.",
      image:"powerbank.webp" },
    { id:8, name:"Speaker Bluetooth Mini", price:275000, category:"elektronik", badge:"Sale",
      desc:"Speaker bluetooth portable dengan suara 360° dan bass yang kuat. Tahan air IPX7, baterai 12 jam.",
      image:"speaker.jpeg" },

    // Makanan & Minuman (4)
    { id:9, name:"Kopi Arabica Premium", price:95000, category:"makanan", badge:"New",
      desc:"Kopi arabica single origin dari dataran tinggi Gayo. Roasting medium, rasa fruity dengan aftertaste cokelat.",
      image:"kopi.jpeg" },
    { id:10, name:"Coklat Artisan Box", price:132000, category:"makanan", badge:"",
      desc:"Box coklat artisan premium isi 12 rasa unik. Made with Belgian chocolate. Packaging mewah untuk hadiah.",
      image:"coklat.webp" },
    { id:11, name:"Milshake Coklat premium", price:35000, category:"makanan", badge:"Best Seller",
      desc:"Perpaduan sempurna antara susu murni yang creamy dan lelehan cokelat premium, menghasilkan rasa yang manis, pekat, dan menyegarkan. ",
      image:"milshake.jpg" },
    { id:12, name:"Pizza Mozzarella", price:85000, category:"makanan", badge:"",
      desc:"Pizza mozzarella dengan topping melimpah dan keju lumer.",
      image:"pizza.jpeg" },

    // Makeup (4)
    { id:13, name:"Dior Lip Glow Oil", price:790000, category:"makeup", badge:"Best Seller",
      desc:"Lip oil mewah dengan efek glossy dan melembabkan bibir.",
      image:"lip_dior.jpeg" },
    { id:14, name:"Wardah Cushion", price:132000, category:"makeup", badge:"",
      desc:"Cushion ringan coverage sempurna dengan hasil glowing natural. Mengandung SPF 30.",
      image:"cushion_produk.jpg" },
    { id:15, name:"YSL Blush On", price:1070000, category:"makeup", badge:"",
      desc:"Blush on premium dengan warna natural dan tahan lama.",
      image:"blush on ysl.jpeg" },
    { id:16, name:"Serum Vitamin C Dior", price:1630000, category:"makeup", badge:"New",
      desc:"Serum vitamin C 20% dengan vitamin E dan ferulic acid. Mencerahkan kulit, mengurangi hiperpigmentasi. 30ml.",
      image:"serum.jpg" },

    // Olahraga (4)
    { id:17, name:"Nuevo Velocity Running Shoes Sneakers", price:160000, category:"olahraga", badge:"Best Seller",
      desc:"Sepatu olahraga ringan dan nyaman untuk aktivitas sehari-hari maupun gym.",
      image:"sepatu_running_sport.jpeg" },
    { id:18, name:"Yoga Mat Premium", price:250000, category:"olahraga", badge:"",
      desc:"Mat yoga premium tebal 8mm anti-slip. Bahan TPE eco-friendly, mudah dibersihkan. Dilengkapi strap.",
      image:"yoga_mat.jpeg" },
    { id:19, name:"Dumbbell Set 10kg", price:350000, category:"olahraga", badge:"",
      desc:"Set dumbbell adjustable 2-10kg per sisi. Dilengkapi connector untuk jadi barbel. Grip anti-slip.",
      image:"dumbel.webp" },
    { id:20, name:"Raket Padel Head Bolt Original", price:2270500, category:"olahraga", badge:"New",
      desc:"Raket padel solid tanpa senar dengan frame carbon ringan & permukaan fiberglass tahan bentur.",
      image:"raket_padel.jpeg" },
];

const categories = [
    { id:"fashion", name:"Fashion", icon:"fa-tshirt", desc:"Pakaian, hijab, aksesoris & lainnya", count:4, image:"fashion.jpg" },
    { id:"elektronik", name:"Elektronik", icon:"fa-laptop", desc:"Gadget, audio, aksesoris tech", count:4, image:"elektronik.jpg" },
    { id:"makanan", name:"Makanan & Minuman", icon:"fa-utensils", desc:"Makanan premium, minuman spesial", count:4, image:"makanan.jpg" },
    { id:"makeup", name:"Makeup", icon:"fa-palette", desc:"Skincare, kosmetik, perawatan", count:4, image:"makeup.jpg" },
    { id:"olahraga", name:"Olahraga", icon:"fa-running", desc:"Alat olahraga, fitness, outdoor", count:4, image:"olahraga.webp" },
];

// ========== STATE ==========
let cart = JSON.parse(localStorage.getItem('ulfa_cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('ulfa_user')) || null;
let registeredUsers = JSON.parse(localStorage.getItem('ulfa_users')) || [];
let currentFilter = 'semua';

const ONGKIR = 15000; 

// ========== FORMAT HARGA ==========
function formatRupiah(num) {
    return 'Rp ' + num.toLocaleString('id-ID');
}

function generateOrderId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'ULFA-';
    for (let i = 0; i < 8; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

// ========== TOAST NOTIFICATION ==========
function showToast(message, icon = 'fa-check-circle') {
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        container.id = 'toastContainer';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'ulfa-toast';
    toast.innerHTML = `<i class="fas ${icon}"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('hide');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// ========== CREATE PRODUCT CARD ==========
function createProductCard(product) {
    const badgeHtml = product.badge ? `<span class="prod-badge">${product.badge}</span>` : '';
    return `
    <div class="col-6 col-md-4 col-lg-3">
        <div class="product-card">
            <div class="prod-img-wrap" onclick="showDetail(${product.id})">
                ${badgeHtml}
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="prod-body">
                <div class="prod-category">${product.category}</div>
                <div class="prod-name" onclick="showDetail(${product.id})">${product.name}</div>
                <div class="prod-price">${formatRupiah(product.price)}</div>
                <div class="prod-actions">
                    <button class="btn-cart" onclick="addToCart(${product.id})"><i class="fas fa-cart-plus"></i> Keranjang</button>
                    <button class="btn-buy" onclick="buyNow(${product.id})">Beli</button>
                </div>
            </div>
        </div>
    </div>`;
}

// ========== CART FUNCTIONS ==========
function addToCart(id) {
    const existing = cart.find(item => item.id === id);
    if (existing) { existing.qty++; } 
    else { cart.push({ id, qty: 1 }); }
    saveCart();
    updateCartBadge();
    const p = products.find(x => x.id === id);
    showToast(`${p.name} ditambahkan ke keranjang!`, 'fa-cart-plus');
}

function buyNow(id) {
    addToCart(id);
    window.location.href = 'keranjang.html';
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartBadge();
    renderCart();
    showToast('Produk dihapus dari keranjang', 'fa-trash-alt');
}

function updateQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) { removeFromCart(id); return; }
    saveCart();
    updateCartBadge();
    renderCart();
}

function saveCart() {
    localStorage.setItem('ulfa_cart', JSON.stringify(cart));
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
        const total = cart.reduce((sum, item) => sum + item.qty, 0);
        badge.textContent = total;
    }
}

// ========== RENDER CART (FORM INPUT ALAMAT) ==========
function renderCart() {
    const container = document.getElementById('cartContent');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-cart"></i>
                <h5>Keranjang Anda Kosong</h5>
                <p>Belum ada produk di keranjang. Yuk mulai belanja!</p>
                <a href="produk.html" class="btn-primary-ulfa mt-3"><i class="fas fa-store me-2"></i>Belanja Sekarang</a>
            </div>`;
        return;
    }

    let subtotalPrice = 0;
    const itemsHtml = cart.map(item => {
        const p = products.find(x => x.id === item.id);
        if (!p) return '';
        const subtotal = p.price * item.qty;
        subtotalPrice += subtotal;
        return `
        <div class="cart-item">
            <img src="${p.image}" alt="${p.name}">
            <div class="cart-info">
                <h6>${p.name}</h6>
                <span class="cart-cat">${p.category}</span>
                <div class="cart-price mt-1">${formatRupiah(p.price)}</div>
                <div class="d-flex align-items-center gap-3 mt-2 flex-wrap">
                    <div class="qty-control">
                        <button onclick="updateQty(${p.id}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button onclick="updateQty(${p.id}, 1)">+</button>
                    </div>
                    <span class="text-muted" style="font-size:0.85rem;">Subtotal: <strong style="color:var(--navy);">${formatRupiah(subtotal)}</strong></span>
                </div>
            </div>
            <button class="cart-remove" onclick="removeFromCart(${p.id})" title="Hapus"><i class="fas fa-trash-alt"></i></button>
        </div>`;
    }).join('');

    const totalPrice = subtotalPrice + ONGKIR;
    
    // Cek data user, jika kosong atau "-" maka string kosong agar input kelihatan rapi
    const defName = currentUser ? (currentUser.name !== '-' ? currentUser.name : '') : '';
    const defPhone = currentUser && currentUser.phone ? (currentUser.phone !== '-' ? currentUser.phone : '') : '';
    const defAddress = currentUser && currentUser.address ? (currentUser.address !== '-' ? currentUser.address : '') : '';

    container.innerHTML = `
    <div class="row">
        <div class="col-lg-8">
            <div class="p-4 bg-white rounded shadow-sm mb-4">
                <h5 class="mb-4 border-bottom pb-2"><i class="fas fa-shopping-bag me-2"></i>Daftar Belanja</h5>
                ${itemsHtml}
            </div>
            
            <div class="p-4 bg-white rounded shadow-sm">
                <h5 class="mb-3 border-bottom pb-2"><i class="fas fa-map-marker-alt me-2"></i>Alamat Pengiriman</h5>
                <div class="mb-3">
                    <label class="form-label text-muted small">Nama Penerima</label>
                    <input type="text" class="form-control form-control-sm" id="checkName" value="${defName}" placeholder="Masukkan nama penerima">
                </div>
                <div class="mb-3">
                    <label class="form-label text-muted small">No. Telepon</label>
                    <input type="text" class="form-control form-control-sm" id="checkPhone" value="${defPhone}" placeholder="Contoh: 08123456789">
                </div>
                <div class="mb-3">
                    <label class="form-label text-muted small">Alamat Lengkap</label>
                    <textarea class="form-control form-control-sm" id="checkAddress" rows="3" placeholder="Masukkan alamat lengkap (Jalan, Kota, Kode Pos)">${defAddress}</textarea>
                </div>
            </div>
        </div>

        <div class="col-lg-4 mt-4 mt-lg-0">
            <div class="p-4 bg-white rounded shadow-sm">
                <h5 class="mb-3 border-bottom pb-2"><i class="fas fa-receipt me-2"></i>Ringkasan Pesanan</h5>
                <div class="d-flex justify-content-between mb-2" style="font-size:0.95rem;">
                    <span class="text-muted">Subtotal</span>
                    <span style="font-weight:600;">${formatRupiah(subtotalPrice)}</span>
                </div>
                <div class="d-flex justify-content-between mb-2" style="font-size:0.95rem;">
                    <span class="text-muted">Ongkos Kirim</span>
                    <span style="font-weight:600;">${formatRupiah(ONGKIR)}</span>
                </div>
                <hr>
                <div class="d-flex justify-content-between mb-4">
                    <span style="font-weight:700;font-size:1.1rem;">Total</span>
                    <span style="font-weight:800;font-size:1.2rem;color:var(--mahogany-dark);">${formatRupiah(totalPrice)}</span>
                </div>

                <h6 class="mb-3"><i class="fas fa-credit-card me-2"></i>Metode Pembayaran</h6>
                <div class="mb-4">
                    <div class="form-check mb-2">
                        <input class="form-check-input" type="radio" name="paymentMethod" id="payQRIS" value="QRIS" checked>
                        <label class="form-check-label" for="payQRIS">QRIS</label>
                    </div>
                    <div class="form-check mb-2">
                        <input class="form-check-input" type="radio" name="paymentMethod" id="payTransfer" value="Transfer Bank">
                        <label class="form-check-label" for="payTransfer">Transfer Bank</label>
                    </div>
                    <div class="form-check mb-2">
                        <input class="form-check-input" type="radio" name="paymentMethod" id="payEWallet" value="E-Wallet">
                        <label class="form-check-label" for="payEWallet">E-Wallet</label>
                    </div>
                    <div class="form-check">
                        <input class="form-check-input" type="radio" name="paymentMethod" id="payCOD" value="COD">
                        <label class="form-check-label" for="payCOD">COD (Bayar di Tempat)</label>
                    </div>
                </div>

                <button class="btn-primary-ulfa w-100 mb-2" onclick="checkout()"><i class="fas fa-lock me-2"></i>Bayar Sekarang</button>
                <a href="produk.html" class="btn-outline-ulfa w-100 d-flex justify-content-center"><i class="fas fa-arrow-left me-2"></i>Lanjut Belanja</a>
            </div>
        </div>
    </div>`;
}

// ========== CHECKOUT & SUKSES (MENYIMPAN ALAMAT INPUT) ==========
function checkout() {
    if (!currentUser) {
        showToast('Silakan login terlebih dahulu!', 'fa-exclamation-circle');
        window.location.href = 'login.html';
        return;
    }
    if (cart.length === 0) return;
    
    // Ambil nilai dari form input alamat pengiriman
    const inputName = document.getElementById('checkName').value.trim();
    const inputPhone = document.getElementById('checkPhone').value.trim();
    const inputAddress = document.getElementById('checkAddress').value.trim();
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

    // Validasi: Alamat wajib diisi
    if (!inputName || !inputPhone || !inputAddress) {
        showToast('Mohon lengkapi data alamat pengiriman!', 'fa-exclamation-circle');
        return; // Berhenti, tidak bisa bayar jika alamat kosong
    }

    // Simpan data alamat ke currentUser agar otomatis keisi saat belanja lagi
    currentUser.name = inputName;
    currentUser.phone = inputPhone;
    currentUser.address = inputAddress;
    localStorage.setItem('ulfa_user', JSON.stringify(currentUser));

    let subtotalPrice = 0;
    cart.forEach(item => {
        const p = products.find(x => x.id === item.id);
        if (p) subtotalPrice += p.price * item.qty;
    });

    const totalBayar = subtotalPrice + ONGKIR;
    const orderId = generateOrderId();

    // Keranjang dikosongkan
    cart = [];
    saveCart();
    updateCartBadge();

    // Tampilkan halaman sukses (Gambar 2) menggunakan variabel inputan tadi
    document.getElementById('cartContent').innerHTML = `
        <div class="row justify-content-center">
            <div class="col-lg-6 col-md-8">
                <div class="p-5 bg-white rounded shadow-sm text-center">
                    <i class="fas fa-check-circle mb-4" style="font-size: 4rem; color: #25D366;"></i>
                    <h3 class="mb-2" style="font-weight: 700;">Pembayaran Berhasil!</h3>
                    <p class="text-muted mb-4">Transaksi telah selesai dan pembayaran berhasil. Pesanan sedang diproses oleh penjual.</p>
                    
                    <div class="text-start bg-light p-4 rounded mb-4" style="font-size: 0.95rem;">
                        <div class="d-flex justify-content-between mb-2">
                            <span class="text-muted">Order ID</span>
                            <strong>${orderId}</strong>
                        </div>
                        <div class="d-flex justify-content-between mb-2">
                            <span class="text-muted">Subtotal</span>
                            <strong>${formatRupiah(subtotalPrice)}</strong>
                        </div>
                        <div class="d-flex justify-content-between mb-2">
                            <span class="text-muted">Ongkir</span>
                            <strong>${formatRupiah(ONGKIR)}</strong>
                        </div>
                        <hr>
                        <div class="d-flex justify-content-between mb-2">
                            <span class="text-muted font-weight-bold">Total Bayar</span>
                            <strong style="color: var(--mahogany-dark); font-size: 1.1rem;">${formatRupiah(totalBayar)}</strong>
                        </div>
                        <hr>
                        <div class="d-flex justify-content-between mb-2">
                            <span class="text-muted">Pembayaran</span>
                            <strong>${paymentMethod}</strong>
                        </div>
                        <div class="d-flex justify-content-between mb-2">
                            <span class="text-muted">Penyedia</span>
                            <strong>Ulfa Universe</strong>
                        </div>
                        <div class="d-flex justify-content-between mb-2">
                            <span class="text-muted">Telepon</span>
                            <strong>${inputPhone}</strong>
                        </div>
                        <div class="d-flex justify-content-between">
                            <span class="text-muted">Alamat</span>
                            <strong class="text-end" style="max-width: 60%;">${inputAddress}</strong>
                        </div>
                    </div>

                    <a href="index.html" class="btn-primary-ulfa w-100 mb-2"><i class="fas fa-home me-2"></i>Kembali ke Beranda</a>
                    <a href="produk.html" class="btn-outline-ulfa w-100 d-flex justify-content-center"><i class="fas fa-shopping-bag me-2"></i>Yuk Belanja Lagi!</a>
                </div>
            </div>
        </div>`;
    showToast('Checkout berhasil! Terima kasih telah berbelanja.', 'fa-check-circle');
}

// ========== PRODUCT DETAIL MODAL ==========
function showDetail(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    const modalEl = document.getElementById('productDetailModal');
    if (!modalEl) return;
    document.getElementById('detailImg').src = p.image;
    document.getElementById('detailCat').textContent = p.category.toUpperCase();
    document.getElementById('detailName').textContent = p.name;
    document.getElementById('detailPrice').textContent = formatRupiah(p.price);
    document.getElementById('detailDesc').textContent = p.desc;
    document.getElementById('detailAddCart').onclick = () => {
        addToCart(id);
        const modal = bootstrap.Modal.getInstance(modalEl);
        if (modal) modal.hide();
    };
    new bootstrap.Modal(modalEl).show();
}

// ========== PRODUCT FILTER & SEARCH ==========
function setFilter(filter) {
    currentFilter = filter;
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    if (event && event.target) event.target.classList.add('active');
    renderProductGrid();
}

function renderProductGrid() {
    const searchInput = document.getElementById('productSearchInput');
    const search = searchInput ? searchInput.value.toLowerCase() : '';
    let filtered = products;

    if (currentFilter !== 'semua') {
        filtered = filtered.filter(p => p.category === currentFilter);
    }
    if (search) {
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(search) ||
            p.category.toLowerCase().includes(search) ||
            p.desc.toLowerCase().includes(search)
        );
    }

    const grid = document.getElementById('productGrid');
    if (!grid) return;

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-12 empty-state"><i class="fas fa-search"></i><h5>Produk tidak ditemukan</h5><p>Coba kata kunci lain atau ubah filter</p></div>`;
    } else {
        grid.innerHTML = filtered.map(p => createProductCard(p)).join('');
    }
}

// ========== CATEGORY FUNCTIONS ==========
function renderCategoryGrid() {
    const grid = document.getElementById('categoryGrid');
    if (!grid) return;
    grid.innerHTML = categories.map(c => `
        <div class="col-md-6 col-lg-4">
            <div class="cat-page-card" onclick="showCategoryProducts('${c.id}')">
                <img src="${c.image}" alt="${c.name}">
                <div class="cat-overlay">
                    <h5>${c.name}</h5>
                    <p>${c.desc} &bull; ${c.count} produk</p>
                </div>
            </div>
        </div>
    `).join('');
}

function showCategoryProducts(catId) {
    const cat = categories.find(c => c.id === catId);
    const prods = products.filter(p => p.category === catId);
    const titleEl = document.getElementById('catProdTitle');
    const gridEl = document.getElementById('catProductGrid');
    const wrapper = document.getElementById('categoryProducts');
    if (!titleEl || !gridEl || !wrapper) return;

    titleEl.textContent = 'Produk ' + cat.name;
    gridEl.innerHTML = prods.map(p => createProductCard(p)).join('');
    wrapper.style.display = 'block';
    wrapper.scrollIntoView({ behavior: 'smooth' });
}

// ========== LOGIN / REGISTER ==========
function switchLoginTab(tab) {
    document.querySelectorAll('.login-tabs button').forEach((btn, i) => {
        btn.classList.toggle('active', (tab === 'login' && i === 0) || (tab === 'register' && i === 1));
    });
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    if (loginForm) loginForm.style.display = tab === 'login' ? 'block' : 'none';
    if (registerForm) registerForm.style.display = tab === 'register' ? 'block' : 'none';
    const loginAlert = document.getElementById('loginAlert');
    const regAlert = document.getElementById('regAlert');
    if (loginAlert) loginAlert.classList.add('d-none');
    if (regAlert) regAlert.classList.add('d-none');
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const alertEl = document.getElementById('loginAlert');

    const user = registeredUsers.find(u => u.email === email && u.password === password);
    if (user) {
        currentUser = { name: user.name, email: user.email, phone: user.phone, address: user.address };
        localStorage.setItem('ulfa_user', JSON.stringify(currentUser));
        updateLoginButton();
        showToast(`Selamat datang, ${currentUser.name}!`, 'fa-user-check');
        window.location.href = 'index.html';
    } else if (email === 'admin@ulfa.com' && password === 'admin123') {
        currentUser = { name: 'Admin', email: email, phone: '08123456789', address: 'Jl. Admin Center No. 1, Jakarta' };
        localStorage.setItem('ulfa_user', JSON.stringify(currentUser));
        updateLoginButton();
        showToast('Selamat datang, Admin!', 'fa-user-check');
        window.location.href = 'index.html';
    } else {
        alertEl.classList.remove('d-none');
        alertEl.innerHTML = '<i class="fas fa-exclamation-triangle me-2"></i>Email atau password salah. Silakan coba lagi.';
    }
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const phone = document.getElementById('regPhone') ? document.getElementById('regPhone').value.trim() : '-';
    const address = document.getElementById('regAddress') ? document.getElementById('regAddress').value.trim() : '-';
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;
    const alertEl = document.getElementById('regAlert');

    if (password.length < 6) {
        alertEl.classList.remove('d-none');
        alertEl.innerHTML = '<i class="fas fa-exclamation-triangle me-2"></i>Password minimal 6 karakter.';
        return;
    }
    if (password !== confirm) {
        alertEl.classList.remove('d-none');
        alertEl.innerHTML = '<i class="fas fa-exclamation-triangle me-2"></i>Konfirmasi password tidak cocok.';
        return;
    }
    if (registeredUsers.find(u => u.email === email)) {
        alertEl.classList.remove('d-none');
        alertEl.innerHTML = '<i class="fas fa-exclamation-triangle me-2"></i>Email sudah terdaftar. Silakan login.';
        return;
    }

    registeredUsers.push({ name, email, phone, address, password });
    localStorage.setItem('ulfa_users', JSON.stringify(registeredUsers));
    currentUser = { name, email, phone, address };
    localStorage.setItem('ulfa_user', JSON.stringify(currentUser));
    updateLoginButton();
    showToast('Registrasi berhasil! Selamat datang, ' + name, 'fa-user-plus');
    window.location.href = 'index.html';
}

function updateLoginButton() {
    const btn = document.getElementById('loginBtn');
    if (!btn) return;
    if (currentUser) {
        btn.innerHTML = `<i class="fas fa-user-circle me-1"></i>${currentUser.name}`;
        btn.classList.remove('btn-login-nav');
        btn.classList.add('btn-account-nav');
        btn.href = '#';
        btn.onclick = function(e) { e.preventDefault(); showAccountMenu(); };
    } else {
        btn.innerHTML = '<i class="fas fa-user me-1"></i>Login';
        btn.classList.add('btn-login-nav');
        btn.classList.remove('btn-account-nav');
        btn.href = 'login.html';
        btn.onclick = null;
    }
}

function showAccountMenu() {
    if (confirm('Apakah Anda ingin logout?')) {
        currentUser = null;
        localStorage.removeItem('ulfa_user');
        updateLoginButton();
        showToast('Anda telah logout.', 'fa-sign-out-alt');
        window.location.href = 'index.html';
    }
}

// ========== HELP FORM ==========
function submitHelpForm(e) {
    e.preventDefault();
    showToast('Pesan Anda berhasil dikirim! Kami akan merespons dalam 1x24 jam.', 'fa-paper-plane');
    e.target.reset();
}

// ========== NAV SEARCH ==========
function searchFromNav() {
    const q = document.getElementById('navSearchInput').value;
    localStorage.setItem('ulfa_search', q);
    window.location.href = 'produk.html';
}

// ========== SCROLL EFFECTS ==========
function initScrollEffects() {
    const navbar = document.getElementById('mainNavbar');
    const btnTop = document.getElementById('btnBackTop');

    window.addEventListener('scroll', () => {
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
        if (btnTop) btnTop.classList.toggle('show', window.scrollY > 400);
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

// ========== GLOBAL INIT ==========
function initCommon() {
    updateCartBadge();
    updateLoginButton();
    initScrollEffects();

    const navSearch = document.getElementById('navSearchInput');
    if (navSearch) {
        navSearch.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') searchFromNav();
        });
    }
}

document.addEventListener('DOMContentLoaded', initCommon);