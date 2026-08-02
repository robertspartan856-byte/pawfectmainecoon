const shopProducts = [
  {
    id: 1,
    name: 'Cloud Cat Bed',
    price: 72,
    rating: '4.9',
    image: 'images/kittens/kitten1.jpg',
    description: 'A plush, supportive bed designed for restful naps and settled evenings.',
    features: ['Machine-washable', 'Supportive cushion', 'Warm neutral finish'],
    category: 'beds',
    section: 'featured'
  },
  {
    id: 2,
    name: 'Velvet Blanket Set',
    price: 44,
    rating: '4.8',
    image: 'images/kittens/kitten2.jpg',
    description: 'Soft, breathable layers that make a new home feel calm and secure.',
    features: ['Premium fabric', 'Easy-care wash', 'Neutral tones'],
    category: 'beds',
    section: 'best'
  },
  {
    id: 3,
    name: 'Play Tunnel Set',
    price: 36,
    rating: '4.7',
    image: 'images/kittens/kitten3.jpg',
    description: 'Encourages gentle exercise, confidence building, and happy exploration.',
    features: ['Soft tunnel', 'Interactive teaser', 'Great for shy kittens'],
    category: 'toys',
    section: 'featured'
  },
  {
    id: 4,
    name: 'Wander Wand Kit',
    price: 28,
    rating: '4.6',
    image: 'images/kittens/kitten4.jpg',
    description: 'A playful teaser set for interactive bonding and daily enrichment.',
    features: ['Feather wand', 'Catnip teaser', 'Indoor-friendly'],
    category: 'toys',
    section: 'new'
  },
  {
    id: 5,
    name: 'Stainless Bowls Duo',
    price: 34,
    rating: '4.8',
    image: 'images/kittens/kitten5.jpg',
    description: 'A polished feeding duo for comfort, easy cleaning, and everyday use.',
    features: ['Stainless steel', 'Non-slip base', 'Perfect for wet and dry food'],
    category: 'bowls',
    section: 'best'
  },
  {
    id: 6,
    name: 'Litter Luxe Set',
    price: 58,
    rating: '4.9',
    image: 'images/gallery/gallery1.jpg',
    description: 'A sleek, easy-clean starter litter setup for a calm first week home.',
    features: ['Low-odor design', 'Easy-to-scoop tray', 'Fits small apartments'],
    category: 'litter',
    section: 'new'
  },
  {
    id: 7,
    name: 'Silk Grooming Kit',
    price: 32,
    rating: '4.7',
    image: 'images/gallery/gallery2.jpg',
    description: 'Gentle grooming tools for coats, paws, and daily comfort.',
    features: ['Soft brush', 'Paw comb', 'Travel pouch included'],
    category: 'grooming',
    section: 'featured'
  },
  {
    id: 8,
    name: 'Carry-On Carrier Deluxe',
    price: 86,
    rating: '4.9',
    image: 'images/gallery/gallery3.jpg',
    description: 'A secure, breathable carrier for vet visits and safe travel.',
    features: ['Ventilated panels', 'Soft interior', 'Easy-carry handle'],
    category: 'travel',
    section: 'best'
  }
];

const state = {
  cart: JSON.parse(localStorage.getItem('pawfect-cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('pawfect-wishlist') || '[]')
};

function formatPrice(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

function saveCart() {
  localStorage.setItem('pawfect-cart', JSON.stringify(state.cart));
}

function saveWishlist() {
  localStorage.setItem('pawfect-wishlist', JSON.stringify(state.wishlist));
}

function updateCartCount() {
  const count = state.cart.reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll('[id="cartCount"]').forEach((node) => {
    node.textContent = count;
  });
}

function addToCart(productId) {
  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ id: productId, quantity: 1 });
  }
  saveCart();
  updateCartCount();
  renderCart();
  renderCheckoutSummary();
}

function updateQty(productId, delta) {
  const item = state.cart.find((entry) => entry.id === productId);
  if (!item) return;
  item.quantity = Math.max(0, item.quantity + delta);
  if (item.quantity === 0) {
    state.cart = state.cart.filter((entry) => entry.id !== productId);
  }
  saveCart();
  updateCartCount();
  renderCart();
  renderCheckoutSummary();
}

function toggleWishlist(productId) {
  if (state.wishlist.includes(productId)) {
    state.wishlist = state.wishlist.filter((id) => id !== productId);
  } else {
    state.wishlist.push(productId);
  }
  saveWishlist();
  renderShopSections(getSearchTerm());
}

function getSearchTerm() {
  const input = document.getElementById('productSearch');
  return input ? input.value.trim().toLowerCase() : '';
}

function matchesSearch(product, query) {
  if (!query) return true;
  const haystack = `${product.name} ${product.description} ${product.category} ${product.features.join(' ')}`.toLowerCase();
  return haystack.includes(query);
}

function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'shop-card';
  const isSaved = state.wishlist.includes(product.id);
  card.innerHTML = `
    <button class="wishlist-btn ${isSaved ? 'active' : ''}" type="button" data-wishlist="${product.id}" aria-label="Save to wishlist">${isSaved ? '♥' : '♡'}</button>
    <img src="${product.image}" alt="${product.name}">
    <div class="card-meta">
      <span class="pill">${product.category}</span>
      <span class="rating-pill">★ ${product.rating}</span>
    </div>
    <h3>${product.name}</h3>
    <p>${product.description}</p>
    <div class="card-meta">
      <span class="price-tag">${formatPrice(product.price)}</span>
      <span class="pill">Luxury pick</span>
    </div>
    <div class="shop-card-actions">
      <button class="btn btn-gold" type="button" data-add="${product.id}">Add to Cart</button>
      <a class="btn btn-outline" href="product.html?id=${product.id}">View Details</a>
    </div>
  `;
  return card;
}

function renderShopSections(searchTerm = '') {
  const featured = document.getElementById('featuredProducts');
  const best = document.getElementById('bestSellers');
  const arrivals = document.getElementById('newArrivals');
  if (!featured && !best && !arrivals) return;

  [featured, best, arrivals].forEach((container, index) => {
    if (!container) return;
    const sectionFilter = index === 0 ? 'featured' : index === 1 ? 'best' : 'new';
    container.innerHTML = '';
    shopProducts
      .filter((product) => product.section === sectionFilter && matchesSearch(product, searchTerm))
      .forEach((product) => container.appendChild(createProductCard(product)));
  });
}

function renderCart() {
  const container = document.getElementById('cartItemsList');
  const subtotal = document.getElementById('cartSubtotal');
  const total = document.getElementById('cartTotal');
  if (!container) return;

  if (!state.cart.length) {
    container.innerHTML = '<div class="checkout-card"><p>Your cart is empty. Choose a luxury item to begin.</p></div>';
    if (subtotal) subtotal.textContent = formatPrice(0);
    if (total) total.textContent = formatPrice(0);
    return;
  }

  container.innerHTML = '';
  const subtotalValue = state.cart.reduce((sum, item) => {
    const product = shopProducts.find((entry) => entry.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  if (subtotal) subtotal.textContent = formatPrice(subtotalValue);
  if (total) total.textContent = formatPrice(subtotalValue);

  state.cart.forEach((item) => {
    const product = shopProducts.find((entry) => entry.id === item.id);
    if (!product) return;
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div>
        <h3>${product.name}</h3>
        <p>${formatPrice(product.price)} each</p>
        <div class="cart-qty">
          <button class="qty-btn" data-action="decrease" data-id="${product.id}">−</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" data-action="increase" data-id="${product.id}">+</button>
        </div>
      </div>
      <div class="price-tag">${formatPrice(product.price * item.quantity)}</div>
    `;
    container.appendChild(row);
  });
}

function renderProductDetail() {
  const card = document.getElementById('productDetailCard');
  if (!card) return;

  const params = new URLSearchParams(window.location.search);
  const productId = Number(params.get('id'));
  const product = shopProducts.find((entry) => entry.id === productId) || shopProducts[0];

  document.getElementById('productImage').src = product.image;
  document.getElementById('productImage').alt = product.name;
  document.getElementById('productBadge').textContent = product.category.toUpperCase();
  document.getElementById('productTitle').textContent = product.name;
  document.getElementById('productPrice').textContent = formatPrice(product.price);
  document.getElementById('productRating').textContent = `★ ${product.rating}`;
  document.getElementById('productDescription').textContent = product.description;
  document.getElementById('productStock').textContent = 'In stock';
  document.getElementById('productCategory').textContent = product.category;
  document.getElementById('productCare').textContent = 'Easy care';
  document.getElementById('longDescription').textContent = `${product.description} Designed for comfort, style, and everyday ease.`;

  const features = document.getElementById('productFeatures');
  features.innerHTML = '';
  product.features.forEach((feature) => {
    const li = document.createElement('li');
    li.textContent = feature;
    features.appendChild(li);
  });

  const thumbnails = document.getElementById('productThumbnails');
  if (thumbnails) {
    thumbnails.innerHTML = '';
    [product.image, product.image, product.image].forEach((image) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.innerHTML = `<img src="${image}" alt="${product.name}">`;
      button.onclick = () => {
        document.getElementById('productImage').src = image;
      };
      thumbnails.appendChild(button);
    });
  }

  const addButton = document.getElementById('addToCartDetail');
  addButton.onclick = () => addToCart(product.id);

  const buyButton = document.getElementById('buyNowButton');
  buyButton.onclick = () => {
    addToCart(product.id);
    window.location.href = 'checkout.html';
  };

  const wishlistButton = document.getElementById('wishlistButton');
  wishlistButton.onclick = () => {
    const isSaved = state.wishlist.includes(product.id);
    if (isSaved) {
      state.wishlist = state.wishlist.filter((id) => id !== product.id);
    } else {
      state.wishlist.push(product.id);
    }
    saveWishlist();
    wishlistButton.textContent = state.wishlist.includes(product.id) ? '♥' : '♡';
  };

  const related = document.getElementById('relatedProducts');
  if (related) {
    related.innerHTML = '';
    shopProducts
      .filter((entry) => entry.id !== product.id)
      .slice(0, 3)
      .forEach((entry) => related.appendChild(createProductCard(entry)));
  }
}

function renderCheckoutSummary() {
  const container = document.getElementById('checkoutSummary');
  const total = document.getElementById('checkoutTotal');
  if (!container) return;

  if (!state.cart.length) {
    container.innerHTML = '<p>Your cart is empty.</p>';
    if (total) total.textContent = formatPrice(0);
    return;
  }

  const subtotalValue = state.cart.reduce((sum, item) => {
    const product = shopProducts.find((entry) => entry.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  container.innerHTML = state.cart.map((item) => {
    const product = shopProducts.find((entry) => entry.id === item.id);
    return `<div class="summary-line"><span>${product ? product.name : 'Item'} × ${item.quantity}</span><span>${formatPrice((product ? product.price : 0) * item.quantity)}</span></div>`;
  }).join('');
  if (total) total.textContent = formatPrice(subtotalValue);
}

function bindShopEvents() {
  document.addEventListener('click', (event) => {
    const addButton = event.target.closest('[data-add]');
    if (addButton) {
      addToCart(Number(addButton.dataset.add));
    }

    const wishlistButton = event.target.closest('[data-wishlist]');
    if (wishlistButton) {
      toggleWishlist(Number(wishlistButton.dataset.wishlist));
    }

    const qtyButton = event.target.closest('[data-action]');
    if (qtyButton) {
      updateQty(Number(qtyButton.dataset.id), qtyButton.dataset.action === 'increase' ? 1 : -1);
    }
  });

  const searchInput = document.getElementById('productSearch');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      renderShopSections(getSearchTerm());
    });
  }

  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const button = newsletterForm.querySelector('button');
      if (button) {
        button.textContent = 'Subscribed';
      }
      newsletterForm.reset();
    });
  }

  document.querySelectorAll('.category-card').forEach((card) => {
    card.addEventListener('click', () => {
      const category = card.dataset.category;
      const target = document.getElementById('featuredProducts');
      if (!target) return;
      target.scrollIntoView({ behavior: 'smooth' });
      const cards = Array.from(target.querySelectorAll('.shop-card'));
      cards.forEach((item) => {
        const visible = item.textContent.toLowerCase().includes(category);
        item.style.display = visible ? '' : 'none';
      });
    });
  });
}

function initShop() {
  updateCartCount();
  renderShopSections();
  renderCart();
  renderProductDetail();
  renderCheckoutSummary();
  bindShopEvents();
}

document.addEventListener('DOMContentLoaded', initShop);
