/* ============================================================
   CRUDE. — Complete E-Commerce JS
   Cook Bold. Live Raw.
   ============================================================ */

'use strict';

/* ── PRODUCTS DATA ──────────────────────────────────────── */
const PRODUCTS = [
  {
    id: 'P001',
    name: "Pro Chef's Knife Set",
    shortName: "Knife Set",
    desc: "Professional-grade German high-carbon steel blades forged for precision and durability. This 6-piece set includes a chef's knife, bread knife, paring knife, utility knife, santoku, and honing rod. Each blade features a full tang construction with triple-riveted pakkawood handles for supreme balance. The ultra-sharp 15-degree edge stays sharper longer than conventional knives. Comes in a solid acacia wood storage block.",
    price: 89,
    oldPrice: 129,
    category: "Knives",
    badge: true,
    badgeText: "Best Seller",
    badgeClass: "badge-best",
    image: "https://images.unsplash.com/photo-1638953479969-d89a536026ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600",
    thumb2: "https://images.unsplash.com/photo-1759990639089-e80026aeb6fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=140",
    thumb3: "https://images.unsplash.com/photo-1604543447675-5e7a5c508407?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=140",
    slug: "product-knife.html",
    rating: 4.9,
    reviews: 312,
    colors: ["#1C1110", "#8B5E3C", "#C0C0C0"]
  },
  {
    id: 'P002',
    name: "Cast Iron Skillet 12\"",
    shortName: "Cast Iron Skillet",
    desc: "Pre-seasoned with 100% natural flaxseed oil, this 12-inch cast iron skillet delivers unmatched heat retention and even distribution. The thick-wall construction handles any cooking surface — gas, electric, induction, oven, or open fire. Develops a naturally non-stick surface with each use. The dual-handle design makes transferring from stovetop to oven effortless. A true kitchen heirloom that gets better every year.",
    price: 65,
    oldPrice: null,
    category: "Cookware",
    badge: true,
    badgeText: "New",
    badgeClass: "badge-new",
    image: "https://images.unsplash.com/photo-1603038124597-2c5c207edf47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600",
    thumb2: "https://images.unsplash.com/photo-1567954046925-780ec4ab0157?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=140",
    thumb3: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=140",
    slug: "product-skillet.html",
    rating: 4.8,
    reviews: 198,
    colors: ["#1C1110", "#444"]
  },
  {
    id: 'P003',
    name: "Bamboo Cutting Board Set",
    shortName: "Cutting Board Set",
    desc: "Sustainably harvested Moso bamboo forms these three-board nesting sets — small, medium, and large. Bamboo is harder than traditional wood yet gentler on knife edges. The juice-groove design around each board prevents countertop messes. Non-slip rubber feet keep boards locked in place during prep. Easy to clean and naturally antimicrobial without chemical treatments. FSC-certified and earth-positive.",
    price: 42,
    oldPrice: 60,
    category: "Boards",
    badge: true,
    badgeText: "Sale",
    badgeClass: "badge-sale",
    image: "https://images.unsplash.com/photo-1549859454-6271f0764d7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600",
    thumb2: "https://images.unsplash.com/photo-1740993382242-29331c03a1bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=140",
    thumb3: "https://images.unsplash.com/photo-1608579528402-8b494d52269d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=140",
    slug: "product-cuttingboard.html",
    rating: 4.7,
    reviews: 224,
    colors: ["#C4A265", "#A0825A"]
  },
  {
    id: 'P004',
    name: "Ceramic Mixing Bowl Set",
    shortName: "Mixing Bowl Set",
    desc: "Hand-thrown stoneware mixing bowls in three graduated sizes — 1.5 qt, 3 qt, and 5 qt. The matte exterior and glazed interior make cleaning a breeze while looking stunning on any countertop. Each bowl features a wide rim for splash-free mixing and a flat bottom for stability. Microwave, dishwasher, and oven safe up to 450°F. The nesting design saves precious cabinet space.",
    price: 75,
    oldPrice: null,
    category: "Bowls",
    badge: true,
    badgeText: "New",
    badgeClass: "badge-new",
    image: "https://images.unsplash.com/photo-1762922425155-d03e6997e33e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600",
    thumb2: "https://images.unsplash.com/photo-1613161644817-476ed1d3d232?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=140",
    thumb3: "https://images.unsplash.com/photo-1648889095175-1757165415e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=140",
    slug: "product-mixingbowl.html",
    rating: 4.8,
    reviews: 143,
    colors: ["#F8F4EF", "#386641", "#D62828"]
  },
  {
    id: 'P005',
    name: "Ceramic Spice Jar Collection",
    shortName: "Spice Jars",
    desc: "A curated set of 12 hand-crafted ceramic spice jars with airtight bamboo lids and cork-seal technology. Each jar preserves aroma and potency far longer than plastic containers. The matte glaze finish and uniform sizing create a beautiful, organized spice station. Includes adhesive chalkboard labels and a chalk pen for custom labeling. Dishwasher-safe ceramic, hand-wash bamboo lids.",
    price: 55,
    oldPrice: 78,
    category: "Storage",
    badge: true,
    badgeText: "Sale",
    badgeClass: "badge-sale",
    image: "https://images.unsplash.com/photo-1768726455388-40aaf49698d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600",
    thumb2: "https://images.unsplash.com/photo-1587754823609-6c7ead28a09f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=140",
    thumb3: "https://images.unsplash.com/photo-1576596218485-5af9272c4a97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=140",
    slug: "product-spicejars.html",
    rating: 4.9,
    reviews: 189,
    colors: ["#F8F4EF", "#1C1110", "#F4A261"]
  }
];

/* ── RENDER PRODUCTS ────────────────────────────────────── */
function renderProducts(filter = 'all') {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  const filtered = filter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category.toLowerCase() === filter.toLowerCase());

  grid.innerHTML = filtered.map(p => {
    const oldPriceHTML = p.oldPrice
      ? `<span class="price-old">$${p.oldPrice}</span>`
      : '';
    const badgeHTML = p.badge
      ? `<span class="product-badge ${p.badgeClass}">${p.badgeText}</span>`
      : '';
    const stars = renderStars(p.rating);

    return `
      <div class="product-card">
        <div class="product-card-img">
          <a href="${p.slug}">
            <img src="${p.image}" alt="${p.name}" loading="lazy">
          </a>
          ${badgeHTML}
        </div>
        <div class="product-card-body">
          <div class="product-category">${p.category}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-rating">
            <span class="stars">${stars}</span>
            <span class="rating-count">(${p.reviews})</span>
          </div>
          <div class="product-price">
            <span class="price-current">$${p.price}</span>
            ${oldPriceHTML}
          </div>
          <div class="product-card-actions">
            <button class="btn-red" onclick="addToCart('${p.id}')">Add to Cart</button>
            <a href="${p.slug}" class="btn-outline">View</a>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

/* ── CART FUNCTIONS ─────────────────────────────────────── */
const CART_KEY = 'crude_cart';

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(productId) {
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart(cart);
  updateCartCount();
  showToast('&#x2714; Added to cart!');
}

function removeFromCart(productId) {
  const cart = getCart().filter(item => item.id !== productId);
  saveCart(cart);
  updateCartCount();
  renderCartPage();
}

function updateQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart(cart);
  renderCartPage();
  updateCartCount();
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce((sum, item) => {
    const product = PRODUCTS.find(p => p.id === item.id);
    return product ? sum + (product.price * item.qty) : sum;
  }, 0);
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function updateCartCount() {
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = getCartCount();
  });
}

/* ── RENDER CART PAGE ───────────────────────────────────── */
function renderCartPage() {
  const container = document.getElementById('cart-container');
  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <div class="icon">🪣</div>
        <h3>Your Cart Is Empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <a href="products.html" class="btn-red">Continue Shopping</a>
      </div>
    `;
    return;
  }

  const subtotal = getCartTotal();
  const shipping = subtotal >= 75 ? 0 : 8.99;
  const total    = subtotal + shipping;

  const promoDiscount = getPromoDiscount(subtotal);
  const finalTotal = total - promoDiscount;

  const rows = cart.map(item => {
    const p = PRODUCTS.find(prod => prod.id === item.id);
    if (!p) return '';
    return `
      <tr>
        <td>
          <div class="cart-product-cell">
            <img src="${p.image}" alt="${p.name}">
            <div>
              <div class="cart-product-name">${p.name}</div>
              <div class="cart-product-cat">${p.category}</div>
            </div>
          </div>
        </td>
        <td>$${p.price.toFixed(2)}</td>
        <td>
          <div class="cart-qty-control">
            <button class="cart-qty-btn" onclick="updateQty('${p.id}', -1)">−</button>
            <div class="cart-qty-display">${item.qty}</div>
            <button class="cart-qty-btn" onclick="updateQty('${p.id}', 1)">+</button>
          </div>
        </td>
        <td><strong>$${(p.price * item.qty).toFixed(2)}</strong></td>
        <td>
          <button class="cart-remove-btn" onclick="removeFromCart('${p.id}')">✕</button>
        </td>
      </tr>
    `;
  }).join('');

  const promoRow = promoDiscount > 0
    ? `<div class="summary-row" style="color:var(--green)">
         <span>Promo Discount</span><span>−$${promoDiscount.toFixed(2)}</span>
       </div>`
    : '';

  container.innerHTML = `
    <div class="cart-layout">
      <div>
        <table class="cart-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <div style="margin-top:1.5rem;display:flex;gap:1rem;flex-wrap:wrap">
          <a href="products.html" class="btn-outline">← Continue Shopping</a>
          <button class="btn-outline" onclick="clearCart()">Clear Cart</button>
        </div>
      </div>
      <div class="order-summary">
        <h3>Order Summary</h3>
        <div class="summary-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
        <div class="summary-row">
          <span>Shipping</span>
          <span class="${shipping === 0 ? 'free' : ''}">${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
        </div>
        ${promoRow}
        <div class="promo-row">
          <div class="promo-input-wrap">
            <input type="text" class="promo-input" id="promo-code" placeholder="PROMO CODE">
            <button class="promo-btn" onclick="applyPromo()">Apply</button>
          </div>
          <div class="promo-message" id="promo-msg"></div>
        </div>
        <div class="summary-row total"><span>Total</span><span>$${finalTotal.toFixed(2)}</span></div>
        <a href="checkout.html" class="btn-red" style="display:block;text-align:center;margin-top:1rem;">Proceed to Checkout</a>
        <a href="products.html" class="btn-outline" style="display:block;text-align:center;margin-top:8px;font-size:0.78rem">Continue Shopping</a>
      </div>
    </div>
  `;
}

function clearCart() {
  saveCart([]);
  updateCartCount();
  renderCartPage();
}

/* ── PROMO CODES ────────────────────────────────────────── */
const APPLIED_PROMO = { code: null, type: null };

function getPromoDiscount(subtotal) {
  if (!APPLIED_PROMO.code) return 0;
  if (APPLIED_PROMO.type === 'percent') return subtotal * 0.10;
  return 0;
}

function applyPromo() {
  const input = document.getElementById('promo-code');
  const msg   = document.getElementById('promo-msg');
  if (!input || !msg) return;

  const code = input.value.trim().toUpperCase();

  if (code === 'CRUDE10') {
    APPLIED_PROMO.code = code;
    APPLIED_PROMO.type = 'percent';
    msg.textContent = '✓ 10% discount applied!';
    msg.className = 'promo-message success';
  } else if (code === 'KITCHEN') {
    APPLIED_PROMO.code = code;
    APPLIED_PROMO.type = 'freeship';
    msg.textContent = '✓ Free shipping applied!';
    msg.className = 'promo-message success';
  } else {
    APPLIED_PROMO.code = null;
    APPLIED_PROMO.type = null;
    msg.textContent = '✗ Invalid promo code.';
    msg.className = 'promo-message error';
  }

  renderCartPage();
}

/* ── CHECKOUT SUMMARY ───────────────────────────────────── */
function renderCheckoutSummary() {
  const container = document.getElementById('checkout-summary');
  if (!container) return;

  const cart     = getCart();
  const subtotal = getCartTotal();
  const shipping = subtotal >= 75 ? 0 : 8.99;
  const total    = subtotal + shipping;

  const items = cart.map(item => {
    const p = PRODUCTS.find(prod => prod.id === item.id);
    if (!p) return '';
    return `
      <div class="checkout-item">
        <img src="${p.image}" alt="${p.name}">
        <div class="checkout-item-info">
          <div class="checkout-item-name">${p.name}</div>
          <div class="checkout-item-qty">Qty: ${item.qty}</div>
        </div>
        <div class="checkout-item-price">$${(p.price * item.qty).toFixed(2)}</div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <h3>Order Summary</h3>
    ${items}
    <div class="summary-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
    <div class="summary-row">
      <span>Shipping</span>
      <span class="${shipping === 0 ? 'free' : ''}">${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
    </div>
    <div class="summary-row total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
  `;
}

/* ── PAYMENT TABS ───────────────────────────────────────── */
function initPaymentTabs() {
  const btns   = document.querySelectorAll('.payment-tab-btn');
  const panels = document.querySelectorAll('.payment-panel');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById('payment-' + btn.dataset.tab);
      if (target) target.classList.add('active');
    });
  });
}

/* ── THUMBNAIL SWITCHER ─────────────────────────────────── */
function initThumbs() {
  const mainImg = document.getElementById('main-product-img');
  const thumbs  = document.querySelectorAll('.thumb-item');
  if (!mainImg || !thumbs.length) return;

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      const newSrc = thumb.dataset.src;
      if (newSrc) mainImg.src = newSrc;
    });
  });
}

/* ── PRODUCT FILTER TABS ────────────────────────────────── */
function initProductTabs() {
  const tabs = document.querySelectorAll('.filter-tab');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderProducts(tab.dataset.filter);
    });
  });
}

/* ── QTY CONTROL (product detail) ───────────────────────── */
function initQtyControl() {
  const minusBtn = document.getElementById('qty-minus');
  const plusBtn  = document.getElementById('qty-plus');
  const qtyInput = document.getElementById('qty-input');
  if (!minusBtn || !plusBtn || !qtyInput) return;

  minusBtn.addEventListener('click', () => {
    const v = parseInt(qtyInput.value) || 1;
    if (v > 1) qtyInput.value = v - 1;
  });

  plusBtn.addEventListener('click', () => {
    const v = parseInt(qtyInput.value) || 1;
    qtyInput.value = v + 1;
  });
}

/* ── COLOR SWATCHES ─────────────────────────────────────── */
function initSwatches() {
  const swatches = document.querySelectorAll('.swatch');
  swatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      swatches.forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');
    });
  });
}

/* ── FAQ ACCORDION ──────────────────────────────────────── */
function initFAQ() {
  const questions = document.querySelectorAll('.faq-question');
  questions.forEach(q => {
    q.addEventListener('click', () => {
      const answer = q.nextElementSibling;
      const icon   = q.querySelector('.faq-icon');
      const isOpen = answer.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('open'));
      document.querySelectorAll('.faq-question').forEach(btn => {
        btn.classList.remove('open');
        const ic = btn.querySelector('.faq-icon');
        if (ic) ic.textContent = '+';
      });

      if (!isOpen) {
        answer.classList.add('open');
        q.classList.add('open');
        if (icon) icon.textContent = '−';
      }
    });
  });
}

/* ── PRODUCT DETAIL TABS (Description / Specs) ──────────── */
function initDetailTabs() {
  const tabBtns   = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  if (!tabBtns.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById('tab-' + btn.dataset.tab);
      if (target) target.classList.add('active');
    });
  });
}

/* ── HANDLE CHECKOUT ────────────────────────────────────── */
function handleCheckout(e) {
  e.preventDefault();
  const orderNum = 'CR-' + Math.floor(1000 + Math.random() * 9000);
  saveCart([]);
  updateCartCount();
  showToast('&#x2714; Order ' + orderNum + ' placed!');
  setTimeout(() => {
    window.location.href = 'index.html?order=' + orderNum;
  }, 2200);
}

/* ── MOBILE MENU ────────────────────────────────────────── */
function toggleMenu() {
  const menu = document.getElementById('mobile-menu');
  if (!menu) return;
  menu.classList.toggle('open');
  document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
}

/* ── TOAST ──────────────────────────────────────────────── */
function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = '<span class="toast-icon">★</span>' + message;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2500);
}

/* ── COOKIE BANNER ──────────────────────────────────────── */
function initCookieBanner() {
  const banner = document.getElementById('cookie-banner');
  if (!banner) return;

  if (localStorage.getItem('crude_cookies')) {
    banner.style.display = 'none';
    return;
  }

  document.getElementById('cookie-accept')?.addEventListener('click', () => {
    localStorage.setItem('crude_cookies', 'accepted');
    banner.style.display = 'none';
  });

  document.getElementById('cookie-decline')?.addEventListener('click', () => {
    localStorage.setItem('crude_cookies', 'declined');
    banner.style.display = 'none';
  });
}

/* ── ORDER CONFIRMATION CHECK ───────────────────────────── */
function checkOrderConfirmation() {
  const params = new URLSearchParams(window.location.search);
  const order  = params.get('order');
  if (order) {
    showToast('&#x2714; Order ' + order + ' confirmed! Thank you!');
    // Clean URL
    window.history.replaceState({}, '', window.location.pathname);
  }
}

/* ── INIT ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  initCookieBanner();
  initPaymentTabs();
  initThumbs();
  initProductTabs();
  initQtyControl();
  initSwatches();
  initFAQ();
  initDetailTabs();
  renderProducts();
  renderCartPage();
  renderCheckoutSummary();
  checkOrderConfirmation();

  // Checkout form
  const checkoutForm = document.getElementById('checkout-form');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', handleCheckout);
  }

  // Hamburger
  const hamburger = document.getElementById('hamburger-btn');
  if (hamburger) hamburger.addEventListener('click', toggleMenu);

  const menuClose = document.getElementById('menu-close');
  if (menuClose) menuClose.addEventListener('click', toggleMenu);

  // Detail page add to cart
  const detailAddBtn = document.getElementById('detail-add-cart');
  if (detailAddBtn) {
    detailAddBtn.addEventListener('click', () => {
      const productId = detailAddBtn.dataset.productId;
      const qty = parseInt(document.getElementById('qty-input')?.value) || 1;
      const cart = getCart();
      const existing = cart.find(i => i.id === productId);
      if (existing) existing.qty += qty;
      else cart.push({ id: productId, qty });
      saveCart(cart);
      updateCartCount();
      showToast('&#x2714; Added to cart!');
    });
  }

  const detailBuyBtn = document.getElementById('detail-buy-now');
  if (detailBuyBtn) {
    detailBuyBtn.addEventListener('click', () => {
      const productId = detailBuyBtn.dataset.productId;
      const qty = parseInt(document.getElementById('qty-input')?.value) || 1;
      const cart = getCart();
      const existing = cart.find(i => i.id === productId);
      if (existing) existing.qty += qty;
      else cart.push({ id: productId, qty });
      saveCart(cart);
      updateCartCount();
      window.location.href = 'checkout.html';
    });
  }

  // Newsletter form
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', e => {
      e.preventDefault();
      showToast('&#x2714; Subscribed successfully!');
      newsletterForm.reset();
    });
  }

  // Contact form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      showToast('&#x2714; Message sent! We\'ll be in touch.');
      contactForm.reset();
    });
  }
});
