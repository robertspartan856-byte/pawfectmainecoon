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
    const links = [
      { href: "https://pawfectmainecoon.vercel.app/index.html", label: "Home" },
      { href: "https://pawfectmainecoon.vercel.app/available-kittens.html", label: "Available Kittens" },
      { href: "https://pawfectmainecoon.vercel.app/kings.html", label: "Kings" },
      { href: "https://pawfectmainecoon.vercel.app/queens.html", label: "Queens" },
      { href: "https://pawfectmainecoon.vercel.app/about.html", label: "About Us" },
      { href: "https://pawfectmainecoon.vercel.app/gallery.html", label: "Gallery" },
      { href: "https://pawfectmainecoon.vercel.app/adoption.html", label: "Adoption Process" },
      { href: "https://pawfectmainecoon.vercel.app/pricing.html", label: "Pricing" },
      { href: "https://pawfectmainecoon.vercel.app/application.html", label: "Application" },
      { href: "https://pawfectmainecoon.vercel.app/care-guide.html", label: "Care Guide" },
      { href: "https://pawfectmainecoon.vercel.app/flight-nanny.html", label: "Flight Nanny" },
      { href: "https://pawfectmainecoon.vercel.app/information.html", label: "Information" },
      { href: "https://pawfectmainecoon.vercel.app/insurance.html", label: "Insurance" },
      { href: "https://pawfectmainecoon.vercel.app/microchip.html", label: "Microchip" },
      { href: "https://pawfectmainecoon.vercel.app/our-mco.html", label: "Our MCO" },
      { href: "https://pawfectmainecoon.vercel.app/our-merch.html", label: "Our Merch" },
      { href: "https://pawfectmainecoon.vercel.app/pet-portal.html", label: "Pet Portal" },
      { href: "https://pawfectmainecoon.vercel.app/resources.html", label: "Resources" },
      { href: "https://pawfectmainecoon.vercel.app/contact.html", label: "Contact" }
    ];

    const nav = menuOverlay.querySelector(".menu-list");
    if (nav) {
      links.forEach((link) => {
        const anchor = document.createElement("a");
        anchor.href = link.href;
        anchor.textContent = link.label;
        nav.appendChild(anchor);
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
