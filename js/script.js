document.addEventListener("DOMContentLoaded", () => {
  const menuOpen = document.getElementById("menuOpen");
  const menuClose = document.getElementById("menuClose");
  const menuOverlay = document.getElementById("menuOverlay");
  const siteHeader = document.querySelector(".site-header");
  const loader = document.querySelector(".page-loader");

  const openMenu = () => {
    if (!menuOverlay) return;
    menuOverlay.classList.add("open");
    menuOverlay.setAttribute("aria-hidden", "false");
    if (menuOpen) menuOpen.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };

  const closeMenu = () => {
    if (!menuOverlay) return;
    menuOverlay.classList.remove("open");
    menuOverlay.setAttribute("aria-hidden", "true");
    if (menuOpen) menuOpen.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  if (menuOpen) {
    menuOpen.setAttribute("type", "button");
    menuOpen.setAttribute("aria-expanded", "false");
    menuOpen.addEventListener("click", (event) => {
      event.preventDefault();
      openMenu();
    });
  }

  if (menuClose) {
    menuClose.setAttribute("type", "button");
    menuClose.addEventListener("click", (event) => {
      event.preventDefault();
      closeMenu();
    });
  }

  if (menuOverlay) {
    menuOverlay.addEventListener("click", (e) => {
      if (e.target === menuOverlay) closeMenu();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  if (siteHeader) {
    const handleScroll = () => {
      siteHeader.classList.toggle("scrolled", window.scrollY > 8);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
  }

  const headerInner = document.querySelector(".site-header .header-inner");
  if (menuOverlay && headerInner && !headerInner.querySelector(".site-nav")) {
    const navGroups = [
      { label: "Home", href: "index.html" },
      {
        label: "Kittens",
        children: [
          { label: "Available Kittens", href: "available-kittens.html" },
          { label: "Kings", href: "kings.html" },
          { label: "Queens", href: "queens.html" }
        ]
      },
      {
        label: "Adoption",
        children: [
          { label: "Adoption Process", href: "adoption.html" },
          { label: "Pricing", href: "pricing.html" },
          { label: "Application", href: "application.html" },
          { label: "Flight Nanny", href: "flight-nanny.html" }
        ]
      },
      {
        label: "Care",
        children: [
          { label: "Care Guide", href: "care-guide.html" },
          { label: "Insurance", href: "insurance.html" },
          { label: "Microchip", href: "microchip.html" },
          { label: "Resources", href: "resources.html" }
        ]
      },
      { label: "Shop", href: "shop.html" },
      { label: "About", href: "about.html" },
      { label: "Contact", href: "contact.html" }
    ];

    const nav = menuOverlay.querySelector(".menu-list");
    if (nav) {
      nav.innerHTML = "";
      const currentPath = window.location.pathname.split("/").pop() || "index.html";

      navGroups.forEach((group) => {
        const groupEl = document.createElement("div");
        groupEl.className = "nav-group";

        if (group.children) {
          const toggle = document.createElement("button");
          toggle.type = "button";
          toggle.className = "nav-dropdown-toggle";
          toggle.innerHTML = `<span>${group.label}</span><span class="chevron">▾</span>`;
          toggle.addEventListener("click", () => {
            const isOpen = groupEl.classList.contains("is-open");
            document.querySelectorAll(".nav-group.is-open").forEach((item) => item.classList.remove("is-open"));
            if (!isOpen) {
              groupEl.classList.add("is-open");
            }
          });

          const submenu = document.createElement("div");
          submenu.className = "submenu";
          group.children.forEach((child) => {
            const anchor = document.createElement("a");
            anchor.href = child.href;
            anchor.textContent = child.label;
            if (currentPath === child.href) anchor.classList.add("active");
            submenu.appendChild(anchor);
          });

          groupEl.appendChild(toggle);
          groupEl.appendChild(submenu);
        } else {
          const anchor = document.createElement("a");
          anchor.href = group.href;
          anchor.textContent = group.label;
          if (currentPath === group.href) anchor.classList.add("active");
          groupEl.appendChild(anchor);
        }

        nav.appendChild(groupEl);
      });
    }
  }

  document.querySelectorAll("img").forEach((img) => {
    if (!img.getAttribute("loading")) img.setAttribute("loading", "lazy");
    if (!img.getAttribute("decoding")) img.setAttribute("decoding", "async");
    img.setAttribute("draggable", "false");
    img.addEventListener("dragstart", (e) => e.preventDefault());
  });

  document.addEventListener("contextmenu", (e) => {
    const target = e.target;
    if (target && (target.tagName === "IMG" || (target.closest && target.closest(".gallery-grid, .kittens-grid, .hero")))) {
      e.preventDefault();
    }
  });

  document.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();
    const ctrl = e.ctrlKey || e.metaKey;
    if (ctrl && (key === "s" || key === "p" || key === "u")) {
      e.preventDefault();
    }
  });

  const products = [
    {
      id: 1,
      name: "Cloud Cat Bed",
      category: "beds",
      price: 72,
      rating: "4.9",
      emoji: "🛏️",
      image: "images/kittens/kitten1.jpg",
      description: "A plush, supportive bed designed for cozy naps and safe settling in.",
      features: ["Machine-washable", "Supportive cushion", "Warm neutral finish"]
    },
    {
      id: 2,
      name: "Velvet Blanket Set",
      category: "beds",
      price: 44,
      rating: "4.8",
      emoji: "🧵",
      image: "images/kittens/kitten2.jpg",
      description: "Soft, breathable blankets that make a new home feel calm and secure.",
      features: ["Premium fabric", "Easy-care wash", "Neutral tones"]
    },
    {
      id: 3,
      name: "Play Tunnel Set",
      category: "toys",
      price: 36,
      rating: "4.7",
      emoji: "🪁",
      image: "images/kittens/kitten3.jpg",
      description: "Encourages gentle exercise, confidence building, and happy exploration.",
      features: ["Soft tunnel", "Interactive teaser", "Great for shy kittens"]
    },
    {
      id: 4,
      name: "Wander Wand Kit",
      category: "toys",
      price: 28,
      rating: "4.6",
      emoji: "🪶",
      image: "images/kittens/kitten4.jpg",
      description: "A playful teaser set for interactive bonding and daily enrichment.",
      features: ["Feather wand", "Catnip teaser", "Indoor-friendly"]
    },
    {
      id: 5,
      name: "Stainless Bowls Duo",
      category: "bowls",
      price: 34,
      rating: "4.8",
      emoji: "🥣",
      image: "images/kittens/kitten5.jpg",
      description: "A polished feeding duo for comfort, easy cleaning, and everyday use.",
      features: ["Stainless steel", "Non-slip base", "Perfect for wet and dry food"]
    },
    {
      id: 6,
      name: "Litter Luxe Set",
      category: "litter",
      price: 58,
      rating: "4.9",
      emoji: "🧺",
      image: "images/gallery/gallery1.jpg",
      description: "A sleek, easy-clean starter litter setup for a calm first week home.",
      features: ["Low-odor design", "Easy-to-scoop tray", "Fits small apartments and nurseries"]
    },
    {
      id: 7,
      name: "Silk Grooming Kit",
      category: "grooming",
      price: 32,
      rating: "4.7",
      emoji: "🪮",
      image: "images/gallery/gallery2.jpg",
      description: "Gentle grooming tools for coats, paws, and daily comfort.",
      features: ["Soft brush", "Paw comb", "Travel pouch included"]
    },
    {
      id: 8,
      name: "Carry-On Carrier Deluxe",
      category: "travel",
      price: 86,
      rating: "4.9",
      emoji: "👜",
      image: "images/gallery/gallery3.jpg",
      description: "A secure, breathable carrier for vet visits and safe travel.",
      features: ["Ventilated panels", "Soft interior", "Easy-carry handle"]
    },
    {
      id: 9,
      name: "Velvet Collar Set",
      category: "collars",
      price: 24,
      rating: "4.6",
      emoji: "🎀",
      image: "images/gallery/gallery4.jpg",
      description: "A refined collar set with a matching charm and adjustable fit.",
      features: ["Adjustable buckle", "Brushed finish", "Personalized charm option"]
    },
    {
      id: 10,
      name: "Climb & Lounge Tree",
      category: "furniture",
      price: 128,
      rating: "4.9",
      emoji: "🏡",
      image: "images/gallery/gallery5.jpg",
      description: "A sturdy perch and lounge tower that supports play and relaxation.",
      features: ["Sturdy base", "Multiple resting spots", "Premium upholstery"]
    },
    {
      id: 11,
      name: "Wellness Calm Drops",
      category: "health",
      price: 26,
      rating: "4.8",
      emoji: "💊",
      image: "images/gallery/gallery6.jpg",
      description: "A gentle wellness support blend perfect for settling into a new routine.",
      features: ["Vet-friendly formula", "Easy daily use", "Calming support"]
    },
    {
      id: 12,
      name: "Starter Home Kit",
      category: "starter",
      price: 96,
      rating: "5.0",
      emoji: "🎁",
      image: "images/hero/hero.jpg",
      description: "A curated collection of must-have essentials for the first week home.",
      features: ["Bed and blanket", "Bowls and toys", "Litter and grooming basics"]
    }
  ];

  const productGrid = document.getElementById("productGrid");
  const cartList = document.getElementById("cartList");
  const cartTotal = document.getElementById("cartTotal");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const categoryButtons = Array.from(document.querySelectorAll(".category-pill"));
  const productModal = document.getElementById("productModal");
  const modalContent = document.getElementById("modalContent");
  const modalClose = document.getElementById("modalClose");
  const modalTitle = document.getElementById("modalTitle");

  let activeCategory = "all";
  let cart = [];

  const updateCheckoutState = () => {
    if (!checkoutBtn) return;
    checkoutBtn.disabled = !cart.length;
    checkoutBtn.textContent = cart.length ? "Proceed to Checkout" : "Reserve a Kitten";
  };

  const renderProducts = () => {
    if (!productGrid) return;
    const visibleProducts = activeCategory === "all"
      ? products
      : products.filter((product) => product.category === activeCategory);

    productGrid.innerHTML = visibleProducts.length
      ? visibleProducts.map((product) => `
        <article class="product-card">
          <img class="product-image" src="${product.image || "images/logo.png"}" alt="${product.name}" loading="lazy">
          <div class="product-meta">
            <h3>${product.name}</h3>
            <span class="price">$${product.price}</span>
          </div>
          <div class="product-rating">★ ${product.rating}</div>
          <p>${product.description}</p>
          <div class="product-actions">
            <button class="btn btn-outline" type="button" data-action="details" data-product-id="${product.id}">View Details</button>
            <button class="btn btn-outline" type="button" data-action="buy" data-product-id="${product.id}">Buy Now</button>
            <button class="btn btn-gold" type="button" data-action="add" data-product-id="${product.id}">Add to Cart</button>
          </div>
        </article>
      `).join("")
      : '<div class="cart-empty">No items in this category yet.</div>';
  };

  const renderCart = () => {
    if (!cartList) return;

    if (!cart.length) {
      cartList.innerHTML = '<div class="cart-empty">Your starter cart is empty.</div>';
      if (cartTotal) cartTotal.textContent = "$0.00";
      updateCheckoutState();
      return;
    }

    cartList.innerHTML = cart.map((item) => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <small>$${item.price} each</small>
        </div>
        <div class="cart-item-actions">
          <div class="quantity-controls">
            <button type="button" data-action="decrease" data-product-id="${item.id}">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-action="increase" data-product-id="${item.id}">+</button>
          </div>
          <button class="cart-remove" type="button" data-action="remove" data-product-id="${item.id}">Remove</button>
        </div>
      </div>
    `).join("");

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    if (cartTotal) cartTotal.textContent = `$${subtotal.toFixed(2)}`;
    updateCheckoutState();
  };

  const openModal = (productId) => {
    const product = products.find((item) => item.id === Number(productId));
    if (!product || !productModal || !modalContent || !modalTitle) return;

    const relatedProducts = products.filter((item) => item.id !== product.id).slice(0, 3);

    modalTitle.textContent = product.name;
    modalContent.innerHTML = `
      <div class="details-panel">
        <div class="product-gallery">
          <img class="product-image" src="${product.image || "images/logo.png"}" alt="${product.name}">
          <div class="product-gallery-thumbs">
            <img src="${product.image || "images/logo.png"}" alt="${product.name} preview">
            <img src="${product.image || "images/logo.png"}" alt="${product.name} preview 2">
            <img src="${product.image || "images/logo.png"}" alt="${product.name} preview 3">
          </div>
        </div>
      </div>
      <div class="details-panel">
        <p class="eyebrow">Premium Starter Essential</p>
        <h4>${product.name}</h4>
        <p class="price">$${product.price}</p>
        <p>${product.description}</p>
        <div class="product-actions">
          <button class="btn btn-outline" type="button" data-action="buy" data-product-id="${product.id}">Buy Now</button>
          <button class="btn btn-gold" type="button" data-action="add" data-product-id="${product.id}">Add to Cart</button>
        </div>
        <div class="product-section">
          <h5>Description</h5>
          <p>${product.description}</p>
        </div>
        <div class="product-section">
          <h5>Features</h5>
          <ul>
            ${product.features.map((feature) => `<li>${feature}</li>`).join("")}
          </ul>
        </div>
        <div class="product-section">
          <h5>Specifications</h5>
          <ul>
            <li>Material: Premium quality fabric</li>
            <li>Care: Easy-clean and durable</li>
            <li>Designed for: New kitten homes</li>
          </ul>
        </div>
        <div class="product-section">
          <h5>Shipping</h5>
          <p>Free shipping on orders over $75. Delivery in 3–5 business days.</p>
        </div>
        <div class="product-section">
          <h5>Customer Reviews</h5>
          <p>“Beautiful quality and perfect for our new kitten.” ★★★★★</p>
        </div>
        <div class="product-section">
          <h5>Related Products</h5>
          <div class="related-grid">
            ${relatedProducts.map((item) => `
              <div class="related-card">
                <strong>${item.name}</strong>
                <span>$${item.price}</span>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
    productModal.setAttribute("aria-hidden", "false");
  };

  const closeModal = () => {
    if (!productModal) return;
    productModal.setAttribute("aria-hidden", "true");
  };

  const addToCart = (productId) => {
    const product = products.find((item) => item.id === Number(productId));
    if (!product) return;
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    renderCart();
  };

  const adjustCart = (productId, change) => {
    const existing = cart.find((item) => item.id === Number(productId));
    if (!existing) return;
    existing.quantity += change;
    if (existing.quantity <= 0) {
      cart = cart.filter((item) => item.id !== Number(productId));
    }
    renderCart();
  };

  if (productGrid) {
    renderProducts();
    productGrid.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      const action = button.getAttribute("data-action");
      const productId = button.getAttribute("data-product-id");
      if (action === "add") addToCart(productId);
      if (action === "buy") {
        addToCart(productId);
        window.location.href = "application.html";
      }
      if (action === "details") openModal(productId);
    });
  }

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.getAttribute("data-category") || "all";
      categoryButtons.forEach((item) => item.classList.toggle("is-active", item === button));
      renderProducts();
    });
  });

  if (cartList) {
    cartList.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      const action = button.getAttribute("data-action");
      const productId = button.getAttribute("data-product-id");
      if (action === "increase") adjustCart(productId, 1);
      if (action === "decrease") adjustCart(productId, -1);
      if (action === "remove") adjustCart(productId, -999);
    });
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (productModal) {
    productModal.addEventListener("click", (event) => {
      if (event.target === productModal) closeModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (!cart.length) {
        alert("Add a starter item to your cart before reserving a kitten.");
        return;
      }
      window.location.href = "application.html";
    });
    updateCheckoutState();
  }

  const revealItems = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  revealItems.forEach((item) => {
    revealObserver.observe(item);
  });

  const testimonialCards = Array.from(document.querySelectorAll(".testimonial-card"));
  const testimonialDots = Array.from(document.querySelectorAll(".testimonial-dot"));
  const prevTestimonial = document.querySelector(".testimonial-prev");
  const nextTestimonial = document.querySelector(".testimonial-next");

  if (testimonialCards.length) {
    let activeIndex = 0;
    let testimonialTimer;

    const showTestimonial = (index) => {
      activeIndex = (index + testimonialCards.length) % testimonialCards.length;
      testimonialCards.forEach((card, cardIndex) => {
        card.classList.toggle("is-active", cardIndex === activeIndex);
      });
      testimonialDots.forEach((dot, dotIndex) => {
        dot.classList.toggle("is-active", dotIndex === activeIndex);
      });
    };

    const startAutoRotate = () => {
      clearInterval(testimonialTimer);
      testimonialTimer = window.setInterval(() => {
        showTestimonial(activeIndex + 1);
      }, 6000);
    };

    if (prevTestimonial) {
      prevTestimonial.addEventListener("click", () => {
        showTestimonial(activeIndex - 1);
        startAutoRotate();
      });
    }

    if (nextTestimonial) {
      nextTestimonial.addEventListener("click", () => {
        showTestimonial(activeIndex + 1);
        startAutoRotate();
      });
    }

    testimonialDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const index = Number(dot.getAttribute("data-index") || 0);
        showTestimonial(index);
        startAutoRotate();
      });
    });

    showTestimonial(0);
    startAutoRotate();
  }

  document.querySelectorAll(".faq-item").forEach((item) => {
    const button = item.querySelector(".faq-question");
    if (!button) return;

    button.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      document.querySelectorAll(".faq-item.is-open").forEach((openItem) => {
        openItem.classList.remove("is-open");
        const openButton = openItem.querySelector(".faq-question");
        if (openButton) openButton.setAttribute("aria-expanded", "false");
      });

      if (willOpen) {
        item.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });

  const applicationForm = document.getElementById("applicationForm");
  const reserveForm = document.getElementById("reserveForm");
  const applicationStatus = document.getElementById("applicationStatus");
  const reserveStatus = document.getElementById("reserveStatus");
  const applicationCount = document.getElementById("applicationCount");
  const reservationCount = document.getElementById("reservationCount");
  const dashboardList = document.getElementById("dashboardList");
  const kittenSearch = document.getElementById("kittenSearch");
  const kittenGender = document.getElementById("kittenGender");
  const kittenColor = document.getElementById("kittenColor");
  const kittenAvailability = document.getElementById("kittenAvailability");
  const resetFilters = document.getElementById("resetFilters");
  const kittenSearchResults = document.getElementById("kittenSearchResults");

  const readStoredEntries = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key) || "[]");
    } catch (error) {
      return [];
    }
  };

  const saveEntry = (key, payload) => {
    const entries = readStoredEntries(key);
    entries.unshift({ ...payload, createdAt: new Date().toLocaleString() });
    localStorage.setItem(key, JSON.stringify(entries.slice(0, 10)));
    return entries;
  };

  const setStatus = (element, message, isError = false) => {
    if (!element) return;
    element.textContent = message;
    element.style.color = isError ? "#ff9a9a" : "var(--accent)";
  };

  const refreshDashboard = () => {
    const applications = readStoredEntries("pawfect_applications");
    const reservations = readStoredEntries("pawfect_reservations");

    if (applicationCount) applicationCount.textContent = applications.length;
    if (reservationCount) reservationCount.textContent = reservations.length;

    if (dashboardList) {
      const entries = [...applications.map((item) => ({ label: `Application · ${item.name || "Guest"}`, detail: item.email || "" })), ...reservations.map((item) => ({ label: `Reservation · ${item.kitten || "Kitten"}`, detail: item.email || "" }))].slice(0, 6);
      dashboardList.innerHTML = entries.length
        ? entries.map((entry) => `<li><strong>${entry.label}</strong><div>${entry.detail}</div></li>`).join("")
        : "<li>No activity yet.</li>";
    }
  };

  if (applicationForm) {
    applicationForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(applicationForm);
      const payload = Object.fromEntries(formData.entries());
      saveEntry("pawfect_applications", payload);
      applicationForm.reset();
      setStatus(applicationStatus, "Application received. We’ll contact you shortly.");
      refreshDashboard();
    });
  }

  if (reserveForm) {
    reserveForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(reserveForm);
      const payload = Object.fromEntries(formData.entries());
      saveEntry("pawfect_reservations", payload);
      reserveForm.reset();
      setStatus(reserveStatus, "Reservation request saved. We’ll confirm availability soon.");
      refreshDashboard();
    });
  }

  const kittenInventory = [
    { name: "Luna", gender: "Female", color: "Silver", availability: "Available", personality: "Gentle and curious" },
    { name: "Milo", gender: "Male", color: "Black", availability: "Reserved", personality: "Playful and sociable" },
    { name: "Nova", gender: "Female", color: "Blue", availability: "Coming Soon", personality: "Calm and affectionate" },
    { name: "Oreo", gender: "Male", color: "Black", availability: "Available", personality: "Sweet and adventurous" }
  ];

  const renderInventory = () => {
    if (!kittenSearchResults) return;

    const query = (kittenSearch?.value || "").toLowerCase();
    const gender = kittenGender?.value || "All";
    const color = kittenColor?.value || "All";
    const availability = kittenAvailability?.value || "All";

    const filtered = kittenInventory.filter((kitten) => {
      const matchesQuery = `${kitten.name} ${kitten.personality}`.toLowerCase().includes(query);
      const matchesGender = gender === "All" || kitten.gender === gender;
      const matchesColor = color === "All" || kitten.color === color;
      const matchesAvailability = availability === "All" || kitten.availability === availability;
      return matchesQuery && matchesGender && matchesColor && matchesAvailability;
    });

    kittenSearchResults.innerHTML = filtered.length
      ? filtered.map((kitten) => `
        <article class="search-result-card">
          <strong>${kitten.name}</strong>
          <div>${kitten.personality}</div>
          <span>${kitten.gender} · ${kitten.color} · ${kitten.availability}</span>
        </article>
      `).join("")
      : '<div class="search-result-card">No kittens match these filters yet.</div>';
  };

  [kittenSearch, kittenGender, kittenColor, kittenAvailability].forEach((control) => {
    if (control) control.addEventListener("input", renderInventory);
    if (control) control.addEventListener("change", renderInventory);
  });

  if (resetFilters) {
    resetFilters.addEventListener("click", () => {
      if (kittenSearch) kittenSearch.value = "";
      if (kittenGender) kittenGender.value = "All";
      if (kittenColor) kittenColor.value = "All";
      if (kittenAvailability) kittenAvailability.value = "All";
      renderInventory();
    });
  }

  refreshDashboard();
  renderInventory();

  const phoneDigits = "9046382581";
  const phoneIntl = "1" + phoneDigits;
  const waLink = `https://wa.me/${phoneIntl}?text=${encodeURIComponent("Hi Pawfect Babies! I'm interested in a Maine Coon kitten. Please share availability and details.")}`;
  const telLink = `tel:+${phoneIntl}`;

  const floating = document.createElement("div");
  floating.className = "floating-actions";
  floating.innerHTML = `
    <a class="fab fab-whatsapp" href="${waLink}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">WhatsApp</a>
    <a class="fab fab-call" href="${telLink}" aria-label="Call Pawfect Babies">Call</a>
  `;
  document.body.appendChild(floating);

  const backToTop = document.createElement("button");
  backToTop.className = "back-to-top";
  backToTop.setAttribute("aria-label", "Back to top");
  backToTop.innerHTML = "↑";
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.appendChild(backToTop);

  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 320);
  });

  const footerInner = document.querySelector(".site-footer .footer-inner");
  if (footerInner && !footerInner.querySelector(".footer-links")) {
    const links = document.createElement("div");
    links.className = "footer-links";
    links.innerHTML = `
      <a href="privacy-policy.html">Privacy Policy</a>
      <a href="terms-and-conditions.html">Terms &amp; Conditions</a>
      <a href="faq.html">FAQ</a>
      <a href="https://www.instagram.com" target="_blank" rel="noopener">Instagram</a>
      <a href="https://www.facebook.com" target="_blank" rel="noopener">Facebook</a>
    `;
    footerInner.appendChild(links);
  }

  const forms = document.querySelectorAll(".contact-form");
  const inquiryStorageKey = "pawfect_inquiries";
  const analyticsStorageKey = "pawfect_analytics";

  const readStoredInquiries = () => {
    try {
      return JSON.parse(localStorage.getItem(inquiryStorageKey) || "[]");
    } catch (error) {
      return [];
    }
  };

  const saveInquiry = (payload) => {
    const inquiries = readStoredInquiries();
    inquiries.unshift({
      ...payload,
      createdAt: new Date().toISOString()
    });
    localStorage.setItem(inquiryStorageKey, JSON.stringify(inquiries.slice(0, 50)));
  };

  const trackPageView = () => {
    try {
      const analytics = JSON.parse(localStorage.getItem(analyticsStorageKey) || '{"visits":[]}');
      analytics.visits = analytics.visits || [];
      analytics.visits.push({
        page: window.location.pathname,
        title: document.title,
        time: new Date().toISOString()
      });
      localStorage.setItem(analyticsStorageKey, JSON.stringify(analytics));
      window.__siteAnalytics = analytics;
    } catch (error) {
      window.__siteAnalytics = { visits: [] };
    }
  };

  trackPageView();

  forms.forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const button = form.querySelector('button[type="submit"]');
      const status = form.querySelector(".form-status");
      const formData = new FormData(form);
      const payload = Object.fromEntries(formData.entries());
      const emailPayload = {
        ...payload,
        _subject: `New inquiry from ${payload.name || "website visitor"}`,
        _template: "table",
        _captcha: "false"
      };

      if (button) {
        button.disabled = true;
        button.innerHTML = '<span class="spinner"></span>Sending...';
      }
      if (status) {
        status.innerHTML = '<span class="spinner"></span>Sending your request...';
      }

      try {
        const response = await fetch("https://formsubmit.co/ajax/pawfectbabies0@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(emailPayload)
        });

        if (!response.ok) throw new Error("Request failed");
        saveInquiry(emailPayload);
        form.reset();
        if (status) {
          status.textContent = "Thanks! Your message has been sent and saved for follow-up.";
        }
      } catch (error) {
        saveInquiry(emailPayload);
        if (status) {
          status.textContent = "Your inquiry was saved locally. Please call or email us directly if needed.";
        }
      } finally {
        if (button) {
          button.disabled = false;
          button.innerHTML = "Send Message";
        }
      }
    });
  });

  const hideLoader = () => {
    if (!loader) return;
    loader.classList.add("hidden");
    window.setTimeout(() => loader.remove(), 250);
  };

  if (loader) {
    hideLoader();
    window.addEventListener("load", hideLoader, { once: true });
  }
});
