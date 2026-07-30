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
    document.body.style.overflow = "hidden";
  };

  const closeMenu = () => {
    if (!menuOverlay) return;
    menuOverlay.classList.remove("open");
    menuOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  if (menuOpen) menuOpen.addEventListener("click", openMenu);
  if (menuClose) menuClose.addEventListener("click", closeMenu);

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
  if (headerInner && !headerInner.querySelector(".site-nav")) {
    const links = [
      { href: "https://pawfectmainecoon.vercel.app/index.html", label: "Home" },
      { href: "https://pawfectmainecoon.vercel.app/available-kittens.html", label: "Available" },
      { href: "https://pawfectmainecoon.vercel.app/kings.html", label: "Kings" },
      { href: "https://pawfectmainecoon.vercel.app/queens.html", label: "Queens" },
      { href: "https://pawfectmainecoon.vercel.app/about.html", label: "About" },
      { href: "https://pawfectmainecoon.vercel.app/gallery.html", label: "Gallery" },
      { href: "https://pawfectmainecoon.vercel.app/adoption.html", label: "Adoption" },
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

    const nav = document.createElement("nav");
    nav.className = "site-nav";
    nav.setAttribute("aria-label", "Primary navigation");

    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    links.forEach((link) => {
      const anchor = document.createElement("a");
      anchor.href = link.href;
      anchor.textContent = link.label;
      const linkPath = new URL(link.href).pathname.split("/").pop() || "index.html";
      if (currentPage === linkPath) anchor.classList.add("active");
      nav.appendChild(anchor);
    });

    const menuButton = headerInner.querySelector(".menu-btn");
    if (menuButton) {
      headerInner.insertBefore(nav, menuButton);
    } else {
      headerInner.appendChild(nav);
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

  revealItems.forEach((item) => revealObserver.observe(item));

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

  if (loader) {
    window.addEventListener("load", () => {
      loader.classList.add("hidden");
      window.setTimeout(() => loader.remove(), 250);
    });
  }
});
