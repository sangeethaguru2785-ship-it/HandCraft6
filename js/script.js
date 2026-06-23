// ===== PRODUCT DATA =====
const allProducts = [
  { id: 1, name: 'Hand-Thrown Stoneware Mug', category: 'Pottery', price: 34.00, image: 'images/handthrown.webp', badge: 'Best Seller', rating: 5, reviews: 24, description: 'Hand-thrown on the wheel using natural stoneware clay. Each mug features a unique glaze pattern and holds approximately 12 oz.' },
  { id: 2, name: 'Boho Beaded Bracelet Set', category: 'Jewelry', price: 28.00, image: 'images/bohobeadedbracelets.webp', badge: '', rating: 4, reviews: 18, description: 'Set of 3 hand-beaded bracelets with natural gemstone accents. Adjustable cord fits all wrist sizes.' },
  { id: 3, name: 'Handwoven Cotton Scarf', category: 'Textiles', price: 45.00, image: 'images/cottonscarf.webp', badge: 'New', rating: 5, reviews: 31, description: 'Handwoven on a traditional loom using 100% organic cotton. Lightweight and perfect for all seasons.' },
  { id: 4, name: 'Carved Wooden Serving Bowl', category: 'Woodwork', price: 62.00, image: 'images/woodenbowl1.webp', badge: '', rating: 4, reviews: 12, description: 'Hand-carved from a single piece of sustainably harvested mango wood. Each bowl has a unique grain pattern.' },
  { id: 5, name: 'Ceramic Succulent Planter', category: 'Pottery', price: 39.00, image: 'images/ceramic.webp', badge: 'Sale', rating: 4, reviews: 9, description: 'Hand-built ceramic planter with drainage hole and matching saucer. Glazed in a matte terracotta finish.' },
  { id: 6, name: 'Sterling Silver Hoop Earrings', category: 'Jewelry', price: 55.00, image: 'images/silverhoop.webp', badge: '', rating: 5, reviews: 42, description: 'Handcrafted sterling silver hoops with a hammered texture. Hypoallergenic and nickel-free.' },
  { id: 7, name: 'Embroidered Linen Tablecloth', category: 'Textiles', price: 68.00, image: 'images/linen.webp', badge: '', rating: 4, reviews: 7, description: 'Hand-embroidered on pure linen with traditional floral motifs. Machine washable for easy care.' },
  { id: 8, name: 'Walnut Cutting Board', category: 'Woodwork', price: 42.00, image: 'images/walnutcuttingboard.webp', badge: 'Best Seller', rating: 5, reviews: 56, description: 'Crafted from solid black walnut with a live edge. Oil-finished to bring out the natural beauty of the wood.' },
  { id: 9, name: 'Hand-Painted Tea Set', category: 'Pottery', price: 89.00, image: 'images/handpainted.webp', badge: '', rating: 5, reviews: 14, description: 'A 5-piece tea set hand-painted with botanical motifs. Includes teapot and 4 cups with saucers.' },
  { id: 10, name: 'Gemstone Pendant Necklace', category: 'Jewelry', price: 48.00, image: 'images/gemstone.webp', badge: 'New', rating: 4, reviews: 22, description: 'Real amethyst gemstone set in a handcrafted sterling silver bezel. Adjustable chain length 18-20 inches.' },
  { id: 11, name: 'Wool Throw Blanket', category: 'Textiles', price: 85.00, image: 'images/woolthrow.webp', badge: '', rating: 5, reviews: 38, description: 'Handwoven from pure merino wool. Soft, warm, and naturally dyed with plant-based colors.' },
  { id: 12, name: 'Wooden Jewelry Box', category: 'Woodwork', price: 54.00, image: 'images/woodenbox.webp', badge: '', rating: 4, reviews: 11, description: 'Handcrafted jewelry box with velvet lining and multiple compartments. Made from reclaimed teak wood.' },
  { id: 13, name: 'Hand-Knitted Wool Beanie', category: 'Textiles', price: 32.00, image: 'images/wool.webp', badge: 'New', rating: 5, reviews: 19, description: 'Warm and cozy beanie hand-knitted from premium merino wool. Each piece features a unique color pattern.' },
  { id: 14, name: 'Copper Mule Mug Set', category: 'Pottery', price: 72.00, image: 'images/coppermule.webp', badge: '', rating: 4, reviews: 27, description: 'Set of 4 hand-hammered copper mugs with nickel lining. Perfect for Moscow mules or everyday drinks.' },
  { id: 15, name: 'Leather Wrap Bracelet', category: 'Jewelry', price: 38.00, image: 'images/wrap.webp', badge: 'Best Seller', rating: 5, reviews: 63, description: 'Genuine leather wrap bracelet with magnetic clasp. Features hand-stamped geometric patterns.' },
  { id: 16, name: 'Bamboo Cheese Board', category: 'Woodwork', price: 46.00, image: 'images/bampoo.webp', badge: '', rating: 4, reviews: 15, description: 'Handcrafted bamboo cheese board with ceramic spreader and cheese knife set. Naturally antimicrobial.' },
  { id: 17, name: 'Macrame Wall Hanging', category: 'Textiles', price: 58.00, image: 'images/macrame.webp', badge: 'Sale', rating: 5, reviews: 34, description: 'Intricately hand-knotted macrame wall hanging using 100% organic cotton cord. Boho design approx 24x36 inches.' },
  { id: 18, name: 'Rose Gold Stud Earrings', category: 'Jewelry', price: 26.00, image: 'images/rosegold.webp', badge: 'New', rating: 4, reviews: 41, description: 'Hypoallergenic rose gold-plated stud earrings with cubic zirconia accents. Perfect for everyday elegance.' },
  { id: 19, name: 'Hand-Painted Vase', category: 'Pottery', price: 48.00, image: 'images/handpainted1.webp', badge: '', rating: 4, reviews: 16, description: 'Hand-thrown ceramic vase with hand-painted floral motifs. Each piece is individually painted by skilled artisans.' },
  { id: 20, name: 'Woven Tote Bag', category: 'Textiles', price: 52.00, image: 'images/woven.webp', badge: 'New', rating: 5, reviews: 23, description: 'Handwoven tote bag made from natural raffia and cotton. Spacious interior with inner pocket.' },
  { id: 21, name: 'Teak Wood Spice Rack', category: 'Woodwork', price: 36.00, image: 'images/wooden.webp', badge: '', rating: 4, reviews: 8, description: 'Wall-mounted teak wood spice rack with 6 glass jars. Handcrafted with natural oil finish.' },
  { id: 22, name: 'Crystal Healing Bracelet', category: 'Jewelry', price: 32.00, image: 'images/crystal.webp', badge: 'Sale', rating: 4, reviews: 29, description: 'Natural amethyst and rose quartz beads strung on elastic cord. Each bracelet is unique.' },
  { id: 23, name: 'Linen Apron', category: 'Textiles', price: 44.00, image: 'images/apron.webp', badge: '', rating: 5, reviews: 14, description: 'Hand-stitched linen apron with adjustable neck strap and large front pocket. Pre-washed for softness.' },
  { id: 24, name: 'Olive Wood Salad Bowl', category: 'Woodwork', price: 58.00, image: 'images/wood.webp', badge: 'Best Seller', rating: 5, reviews: 37, description: 'Hand-carved from a single piece of olive wood. Naturally antimicrobial with rich grain patterns.' }
];

// ===== CART =====
let cart = JSON.parse(localStorage.getItem('artisanCart')) || [];

function saveCart() {
  localStorage.setItem('artisanCart', JSON.stringify(cart));
}

function addToCart(id) {
  const product = allProducts.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`${product.name} added to cart!`, 'success');
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCartUI();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  saveCart();
  updateCartUI();
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartUI() {
  const count = getCartCount();
  document.querySelectorAll('.cart-count').forEach(el => { el.textContent = count; el.style.display = count > 0 ? 'flex' : 'none'; });
  const drawerCount = document.getElementById('cartDrawerCount');
  if (drawerCount) drawerCount.textContent = count;
  renderCartDrawer();
  updateCartPage();
}

function renderCartDrawer() {
  const container = document.getElementById('cartDrawerItems');
  const totalEl = document.getElementById('cartDrawerTotal');
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = '<div class="cart-empty-state"><i class="fas fa-shopping-bag"></i><p>Your cart is empty</p><p style="font-size:0.9rem;margin-top:8px">Add some handcrafted treasures!</p></div>';
    if (totalEl) totalEl.textContent = '$0.00';
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-drawer-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <div class="item-price">$${item.price.toFixed(2)}</div>
        <div class="cart-item-qty">
          <button onclick="updateQty(${item.id}, -1)"><i class="fas fa-minus"></i></button>
          <span>${item.qty}</span>
          <button onclick="updateQty(${item.id}, 1)"><i class="fas fa-plus"></i></button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash-alt"></i></button>
    </div>
  `).join('');
  if (totalEl) totalEl.textContent = '$' + getCartTotal().toFixed(2);
}

function updateCartPage() {
  const container = document.getElementById('cartPageItems');
  const subtotalEl = document.getElementById('cartSubtotal');
  const totalEl = document.getElementById('cartTotalAmount');
  const shippingEl = document.getElementById('shippingEstimate');
  const emptyEl = document.getElementById('cartEmpty');
  const contentEl = document.getElementById('cartContent');
  if (!container) return;
  if (cart.length === 0) {
    if (emptyEl) emptyEl.style.display = 'block';
    if (contentEl) contentEl.style.display = 'none';
    return;
  }
  if (emptyEl) emptyEl.style.display = 'none';
  if (contentEl) contentEl.style.display = 'block';
  container.innerHTML = cart.map(item => `
    <tr>
      <td data-label="Product"><img src="${item.image}" alt="${item.name}"> <span>${item.name}</span></td>
      <td data-label="Price">$${item.price.toFixed(2)}</td>
      <td data-label="Quantity">
        <div class="qty-control">
          <button onclick="updateQty(${item.id}, -1)"><i class="fas fa-minus"></i></button>
          <span>${item.qty}</span>
          <button onclick="updateQty(${item.id}, 1)"><i class="fas fa-plus"></i></button>
        </div>
      </td>
      <td data-label="Subtotal">$${(item.price * item.qty).toFixed(2)}</td>
      <td data-label=""><button class="remove-btn" onclick="removeFromCart(${item.id})"><i class="fas fa-trash-alt"></i></button></td>
    </tr>
  `).join('');
  const subtotal = getCartTotal();
  if (subtotalEl) subtotalEl.textContent = '$' + subtotal.toFixed(2);
  const shipping = subtotal >= 50 ? 0 : 7.99;
  if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2);
  const total = subtotal + (shipping === 0 ? 0 : shipping);
  if (totalEl) totalEl.textContent = '$' + total.toFixed(2);
}

// ===== TOAST =====
function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
  toast.innerHTML = `<i class="fas ${icon}"></i><span>${message}</span>`;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 500);
  }, 2800);
}

// ===== CART DRAWER =====
function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ===== ANIMATIONS =====
function initScrollAnimations() {
  const els = document.querySelectorAll('.animate-on-scroll');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
  els.forEach(el => observer.observe(el));
}

// ===== HEADER SCROLL =====
function initHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

// ===== MOBILE MENU =====
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.querySelector('.nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    const icon = toggle.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-bars');
      icon.classList.toggle('fa-times');
    }
  });
  document.querySelectorAll('.nav-list a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      const icon = toggle.querySelector('i');
      if (icon) { icon.classList.add('fa-bars'); icon.classList.remove('fa-times'); }
    });
  });
}

// ===== BACK TO TOP =====
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ===== TESTIMONIALS =====
function initTestimonials() {
  const slides = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.testimonial-dot');
  if (!slides.length) return;
  let current = 0;
  function show(idx) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slides[idx].classList.add('active');
    dots[idx].classList.add('active');
    current = idx;
  }
  dots.forEach(dot => {
    dot.addEventListener('click', () => show(parseInt(dot.dataset.slide)));
  });
  setInterval(() => show((current + 1) % slides.length), 5000);
}

// ===== PRODUCT RENDER =====
function renderProducts(containerId, filter) {
  const container = document.getElementById(containerId);
  if (!container) return;
  let items = allProducts;
  if (filter === 'featured') items = allProducts.filter(p => p.badge);
  if (typeof filter === 'function') items = allProducts.filter(filter);
  container.innerHTML = items.map(p => `
    <div class="product-card animate-on-scroll">
      <div class="product-img">
        <a href="product-detail.html?id=${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a>
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <div class="product-actions">
          <button onclick="addToCart(${p.id})" title="Add to Cart"><i class="fas fa-shopping-bag"></i></button>
          <a href="product-detail.html?id=${p.id}" title="Quick View"><i class="fas fa-eye"></i></a>
        </div>
      </div>
      <div class="product-info">
        <span class="product-cat">${p.category}</span>
        <h3><a href="product-detail.html?id=${p.id}">${p.name}</a></h3>
        <div class="product-rating">
          ${'<i class="fas fa-star"></i>'.repeat(p.rating)}${p.rating < 5 ? '<i class="far fa-star"></i>'.repeat(5 - p.rating) : ''}
          <span>(${p.reviews})</span>
        </div>
        <div class="product-footer">
          <span class="product-price">$${p.price.toFixed(2)}</span>
          <button class="btn btn-primary btn-sm" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== SHOP PAGE =====
function initShop() {
  const grid = document.getElementById('shopGrid');
  const countEl = document.getElementById('productCount');
  const sortEl = document.getElementById('sortBy');
  const priceRange = document.getElementById('priceRange');
  const priceLabel = document.getElementById('priceLabel');
  const categoryChecks = document.querySelectorAll('.filter-check');
  if (!grid) return;
  let filtered = [...allProducts];
  const categoryParam = new URLSearchParams(window.location.search).get('category');
  if (categoryParam) {
    categoryChecks.forEach(cb => { if (cb.value === categoryParam) cb.checked = true; });
  }
  function filterAndRender() {
    let result = [...allProducts];
    const selectedCategories = [];
    categoryChecks.forEach(cb => { if (cb.checked) selectedCategories.push(cb.value); });
    if (selectedCategories.length > 0) result = result.filter(p => selectedCategories.includes(p.category));
    const maxPrice = priceRange ? parseInt(priceRange.value) : 200;
    result = result.filter(p => p.price <= maxPrice);
    const sort = sortEl ? sortEl.value : 'default';
    if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);
    else if (sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
    filtered = result;
    renderShopGrid(result);
    if (countEl) countEl.textContent = result.length + ' products found';
  }
  function renderShopGrid(items) {
    if (items.length === 0) {
      grid.innerHTML = '<div class="no-results"><i class="fas fa-search"></i><h3>No products found</h3><p>Try adjusting your filters.</p></div>';
      return;
    }
    grid.innerHTML = items.map(p => `
      <div class="product-card animate-on-scroll">
        <div class="product-img">
          <a href="product-detail.html?id=${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a>
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
          <div class="product-actions">
            <button onclick="addToCart(${p.id})" title="Add to Cart"><i class="fas fa-shopping-bag"></i></button>
            <a href="product-detail.html?id=${p.id}" title="Quick View"><i class="fas fa-eye"></i></a>
          </div>
        </div>
        <div class="product-info">
          <span class="product-cat">${p.category}</span>
          <h3><a href="product-detail.html?id=${p.id}">${p.name}</a></h3>
          <div class="product-rating">
            ${'<i class="fas fa-star"></i>'.repeat(p.rating)}${p.rating < 5 ? '<i class="far fa-star"></i>'.repeat(5 - p.rating) : ''}
            <span>(${p.reviews})</span>
          </div>
          <div class="product-footer">
            <span class="product-price">$${p.price.toFixed(2)}</span>
            <button class="btn btn-primary btn-sm" onclick="addToCart(${p.id})">Add to Cart</button>
          </div>
        </div>
      </div>
    `).join('');
    initScrollAnimations();
  }
  filterAndRender();
  categoryChecks.forEach(cb => cb.addEventListener('change', filterAndRender));
  if (sortEl) sortEl.addEventListener('change', filterAndRender);
  if (priceRange) {
    priceRange.addEventListener('input', function() {
      if (priceLabel) priceLabel.textContent = 'Max: $' + this.value;
      filterAndRender();
    });
  }
}

// ===== PRODUCT DETAIL =====
function initProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  if (!id) { const section = document.querySelector('.product-detail-section'); if (section) section.innerHTML = '<div class="container"><h2>Product not found</h2></div>'; return; }
  const product = allProducts.find(p => p.id === id);
  if (!product) return;
  document.title = product.name + ' - Stackly';
  document.getElementById('pdName').textContent = product.name;
  document.getElementById('pdPrice').textContent = '$' + product.price.toFixed(2);
  document.getElementById('pdCategory').textContent = product.category;
  document.getElementById('pdDescription').textContent = product.description;
  document.getElementById('pdRating').innerHTML = '<i class="fas fa-star"></i> '.repeat(product.rating) + '<span>(' + product.reviews + ' reviews)</span>';
  document.getElementById('pdMainImage').src = product.image;
  document.getElementById('pdMainImage').alt = product.name;
  if (product.badge) document.getElementById('pdBadge').textContent = product.badge;
  const gallery = document.getElementById('pdGallery');
  if (gallery) {
    for (let i = 0; i < 4; i++) {
      const div = document.createElement('div');
      div.className = 'gallery-thumb' + (i === 0 ? ' active' : '');
      div.innerHTML = `<img src="${product.image}" alt="">`;
      div.addEventListener('click', () => {
        document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
        div.classList.add('active');
        document.getElementById('pdMainImage').src = product.image;
      });
      gallery.appendChild(div);
    }
  }
  // Related products
  const related = allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const container = document.getElementById('relatedProducts');
  if (container) {
    container.innerHTML = related.map(p => `
      <div class="product-card animate-on-scroll">
        <div class="product-img">
          <a href="product-detail.html?id=${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a>
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
          <div class="product-actions">
            <button onclick="addToCart(${p.id})"><i class="fas fa-shopping-bag"></i></button>
            <a href="product-detail.html?id=${p.id}"><i class="fas fa-eye"></i></a>
          </div>
        </div>
        <div class="product-info">
          <span class="product-cat">${p.category}</span>
          <h3><a href="product-detail.html?id=${p.id}">${p.name}</a></h3>
          <div class="product-footer"><span class="product-price">$${p.price.toFixed(2)}</span></div>
        </div>
      </div>
    `).join('');
  }
  // Quantity selector
  const qtyEl = document.getElementById('pdQty');
  window.changeQty = function(delta) {
    let val = parseInt(qtyEl.value) + delta;
    if (val < 1) val = 1;
    if (val > 99) val = 99;
    qtyEl.value = val;
  };
  // Add to cart from detail
  document.getElementById('addToCartBtn').addEventListener('click', () => {
    const qty = parseInt(qtyEl.value) || 1;
    for (let i = 0; i < qty; i++) addToCart(product.id);
  });
  // Tab switching
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      this.classList.add('active');
      document.getElementById(this.dataset.tab).classList.add('active');
    });
  });
}

// ===== FAQ ACCORDION =====
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', function() {
      const item = this.parentElement;
      const isOpen = item.classList.contains('active');
      document.querySelectorAll('.faq-item.active').forEach(i => i.classList.remove('active'));
      if (!isOpen) item.classList.add('active');
    });
  });
}

// ===== NEWSLETTER =====
function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const input = this.querySelector('input[type="email"]');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (input && emailRegex.test(input.value)) {
      showToast('Thanks for subscribing! Check your inbox.', 'success');
      input.value = '';
    } else {
      showToast('Please enter a valid email address.', 'error');
    }
  });
}

// ===== CONTACT FORM =====
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name)) {
      showToast('Name should only contain letters.', 'error');
      return;
    }
    const email = document.getElementById('contactEmail').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('Please enter a valid email address (e.g. abc@gmail.com).', 'error');
      return;
    }
    const subject = document.getElementById('contactSubject').value.trim();
    const alphaRegex = /^[A-Za-z\s]+$/;
    if (!alphaRegex.test(subject)) {
      showToast('Subject should only contain letters.', 'error');
      return;
    }
    showToast('Message sent! We\'ll get back to you soon.', 'success');
    this.reset();
  });
}

// ===== CHECKOUT =====
function initCheckout() {
  const btn = document.getElementById('checkoutBtn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    if (cart.length === 0) { showToast('Your cart is empty!', 'error'); return; }
    window.location.href = '404.html';
  });
}

// ===== HERO PARALLAX =====
function initHeroParallax() {
  const hero = document.getElementById('hero');
  const bg = document.getElementById('heroBg');
  if (!hero || !bg) return;
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    bg.style.transform = `translate(${x * -20}px, ${y * -20}px) scale(1.05)`;
  });
  hero.addEventListener('mouseleave', () => {
    bg.style.transform = 'translate(0, 0) scale(1)';
  });
}

// ===== 3D TILT =====
function initTilt() {
  document.querySelectorAll('.product-card, .category-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform =
        card.classList.contains('product-card')
          ? `perspective(1000px) rotateX(${y * -6}deg) rotateY(${x * 6}deg) translateY(-10px)`
          : `perspective(1000px) rotateX(${y * -6}deg) rotateY(${x * 6}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = card.classList.contains('product-card')
        ? 'perspective(1000px) rotateX(0deg) rotateY(0deg)'
        : 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
  });
}

// ===== BUTTON RIPPLE =====
function initButtonRipple() {
  document.querySelectorAll('.btn, .add-to-cart, .faq-question, .qty-control button').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute; border-radius: 50%; background: rgba(255,255,255,0.4);
        width: 20px; height: 20px;
        left: ${e.clientX - this.getBoundingClientRect().left - 10}px;
        top: ${e.clientY - this.getBoundingClientRect().top - 10}px;
        pointer-events: none; animation: rippleEffect 0.6s ease forwards;
      `;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });
}

// ===== COUNT UP WITH BAR =====
function initCounters() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const target = parseInt(el.dataset.target);
    if (!target) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const parent = el.closest('.stat-card');
          if (parent) parent.classList.add('visible');
          let current = 0;
          const step = Math.ceil(target / 50);
          const interval = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(interval); }
            el.textContent = current + (el.dataset.suffix || '');
          }, 30);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    observer.observe(el);
  });
}

// ===== AUTH / LOGIN =====
function getAuth() {
  const data = localStorage.getItem('artisanAuth');
  return data ? JSON.parse(data) : null;
}

function requireAuth() {
  const auth = getAuth();
  if (!auth) {
    window.location.href = 'login.html';
    return null;
  }
  return auth;
}

function logout() {
  localStorage.removeItem('artisanAuth');
  window.location.href = 'login.html';
}

function initLoginForm() {
  const form = document.getElementById('loginForm');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    const roleEl = document.querySelector('input[name="role"]:checked');
    if (!roleEl) {
      showToast('Please select a role.', 'error');
      return;
    }
    const role = roleEl.value;
    const existing = JSON.parse(localStorage.getItem('artisanAuth'));
    const name = existing && existing.email === email ? existing.name : email.split('@')[0];

    localStorage.setItem('artisanAuth', JSON.stringify({ email, name, role }));

    showToast(`Welcome${role === 'admin' ? ', Admin' : ''}! Redirecting...`, 'success');

    setTimeout(() => {
      if (role === 'admin') {
        window.location.href = 'admin-dashboard.html';
      } else {
        window.location.href = 'user-dashboard.html';
      }
    }, 800);
  });
}

function initDashboardProtection() {
  const isAdminPage = window.location.pathname.includes('admin-dashboard');
  const isUserPage = window.location.pathname.includes('user-dashboard');
  if (!isAdminPage && !isUserPage) return;

  const auth = requireAuth();
  if (!auth) return;

  if (isAdminPage && auth.role !== 'admin') {
    window.location.href = 'user-dashboard.html';
    return;
  }

  if (isUserPage && auth.role !== 'user') {
    window.location.href = 'admin-dashboard.html';
    return;
  }

  const emailEl = document.getElementById('adminEmail') || document.getElementById('userEmail');
  if (emailEl) emailEl.textContent = auth.email;

  const nameEl = document.getElementById('userName');
  if (nameEl) nameEl.textContent = auth.name;

  const displayNameEl = document.getElementById('userDisplayName');
  if (displayNameEl) displayNameEl.textContent = auth.name;

  const profileNameEl = document.getElementById('profileName');
  if (profileNameEl) profileNameEl.textContent = auth.name;

  const profileEmailEl = document.getElementById('profileEmail');
  if (profileEmailEl) profileEmailEl.textContent = auth.email;

  const profileName2El = document.getElementById('profileName2');
  if (profileName2El) profileName2El.textContent = auth.name;

  const profileEmail2El = document.getElementById('profileEmail2');
  if (profileEmail2El) profileEmail2El.textContent = auth.email;

  const adminEmailStoreEl = document.getElementById('adminEmailStore');
  if (adminEmailStoreEl) adminEmailStoreEl.textContent = auth.email;

  document.querySelectorAll('#logoutBtn, #logoutBtnSidebar').forEach(el => {
    if (el) el.addEventListener('click', function(e) {
      e.preventDefault();
      logout();
    });
  });

  initDashboardTabs();
}

function initDashboardTabs() {
  document.querySelectorAll('.dash-nav a[data-panel]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      document.querySelectorAll('.dash-nav a').forEach(a => a.classList.remove('active'));
      this.classList.add('active');
      document.querySelectorAll('.dash-panel').forEach(p => p.classList.remove('active'));
      const panel = document.getElementById('panel-' + this.dataset.panel);
      if (panel) panel.classList.add('active');
    });
  });
}

function initRegisterForm() {
  const form = document.getElementById('registerForm');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('regEmail').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    const name = document.getElementById('regName').value.trim();
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name)) {
      showToast('Name should only contain letters.', 'error');
      return;
    }
    const roleEl = document.querySelector('input[name="role"]:checked');
    if (!roleEl) {
      showToast('Please select a role.', 'error');
      return;
    }
    const role = roleEl.value;

    localStorage.setItem('artisanAuth', JSON.stringify({ email, name, role }));
    showToast('Account created! Welcome to Stackly.', 'success');

    setTimeout(() => {
      window.location.href = 'login.html';
    }, 800);
  });
}

// ===== PASSWORD TOGGLE =====
function initPasswordToggle() {
  document.querySelectorAll('.toggle-password').forEach(icon => {
    icon.addEventListener('click', function() {
      const input = this.closest('.input-wrapper').querySelector('input');
      if (!input) return;
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      this.classList.toggle('fa-eye', !isPassword);
      this.classList.toggle('fa-eye-slash', isPassword);
    });
  });
}

// ===== MOUNT =====
document.addEventListener('DOMContentLoaded', function() {
  initScrollAnimations();
  initHeaderScroll();
  initMobileMenu();
  initBackToTop();
  initHeroParallax();
  initTilt();
  initButtonRipple();
  initCounters();
  initTestimonials();
  initFAQ();
  initNewsletter();
  initPasswordToggle();
  initContactForm();
  initCheckout();
  initLoginForm();
  initRegisterForm();
  initDashboardProtection();
  initShop();
  initProductDetail();
  updateCartUI();
  document.querySelectorAll('.cart-icon-link').forEach(el => el.addEventListener('click', e => { e.preventDefault(); openCart(); }));
  document.getElementById('cartClose')?.addEventListener('click', closeCart);
  document.getElementById('overlay')?.addEventListener('click', closeCart);

  // Inject ripple keyframe if not present
  if (!document.getElementById('rippleStyle')) {
    const style = document.createElement('style');
    style.id = 'rippleStyle';
    style.textContent = `@keyframes rippleEffect { to { transform: scale(4); opacity: 0; } }`;
    document.head.appendChild(style);
  }
});
