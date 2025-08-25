// Navigation toggle and smooth scrolling
document.addEventListener("DOMContentLoaded", () => {
  const navToggleButton = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("site-nav");
  const backToTopButton = document.getElementById("backToTop");
  const header = document.querySelector(".site-header");

  if (navToggleButton && navMenu) {
    navToggleButton.addEventListener("click", () => {
      const willOpen = !navMenu.classList.contains("open");
      navMenu.classList.toggle("open", willOpen);
      navToggleButton.setAttribute("aria-expanded", String(willOpen));
    });

    navMenu.addEventListener("click", (event) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.matches("a[href^='#']")) {
        navMenu.classList.remove("open");
        navToggleButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Smooth scroll with header offset
  const links = document.querySelectorAll("a[href^='#']");
  for (const link of links) {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      const headerHeight = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top, behavior: "smooth" });
    });
  }

  // Back to top button visibility
  const onScroll = () => {
    if (!backToTopButton) return;
    if (window.scrollY > 600) {
      backToTopButton.classList.add("show");
    } else {
      backToTopButton.classList.remove("show");
    }
    updateActiveNavLink();
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  if (backToTopButton) {
    backToTopButton.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Stats count up
  const countElements = document.querySelectorAll(".stat .num");
  const countObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        countObserver.unobserve(entry.target);
      }
    }
  }, { threshold: 0.5 });
  for (const el of countElements) countObserver.observe(el);

  // FAQ: allow only one open at a time (optional UX)
  const faqItems = document.querySelectorAll(".faq-item");
  for (const details of faqItems) {
    details.addEventListener("toggle", () => {
      if (details.open) {
        for (const other of faqItems) {
          if (other !== details) other.removeAttribute("open");
        }
      }
    });
  }

  // Calculator
  const calcForm = document.getElementById("calc-form");
  const calcType = document.getElementById("calc-type");
  const calcQty = document.getElementById("calc-qty");
  const calcOut = document.getElementById("calc-out");

  const basePrices = {
    followers: 0.003,  // $ per unit
    views: 0.0005,
    likes: 0.001,
    comments: 0.02,
    favorites: 0.0012
  };

  const updateCalc = () => {
    if (!(calcType instanceof HTMLSelectElement) || !(calcQty instanceof HTMLInputElement) || !(calcOut instanceof HTMLOutputElement)) return;
    const type = calcType.value;
    const qty = Math.max(parseInt(calcQty.value || "0", 10), 0);
    const pricePer = basePrices[type] ?? 0.001;
    const estimated = qty * pricePer;
    calcOut.value = `$${estimated.toFixed(2)}`;
  };
  updateCalc();

  if (calcForm) {
    calcForm.addEventListener("input", updateCalc);
    calcForm.addEventListener("submit", (event) => {
      event.preventDefault();
      updateCalc();
      calcForm.classList.add("submitted");
    });
  }

  // Contact form validation (front-end only)
  const contactForm = document.getElementById("contact-form");
  const formNote = document.getElementById("form-note");
  const setError = (fieldId, message) => {
    const errorEl = document.querySelector(`[data-error-for='${fieldId}']`);
    if (errorEl) errorEl.textContent = message || "";
  };

  const validateEmail = (value) => /.+@.+\..+/.test(value);

  if (contactForm instanceof HTMLFormElement) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      let valid = true;

      const name = document.getElementById("name");
      const email = document.getElementById("email");
      const service = document.getElementById("service");
      const quantity = document.getElementById("quantity");

      if (name instanceof HTMLInputElement) {
        if (!name.value.trim()) { setError("name", "Please enter your name"); valid = false; } else { setError("name", ""); }
      }
      if (email instanceof HTMLInputElement) {
        if (!validateEmail(email.value)) { setError("email", "Enter a valid email"); valid = false; } else { setError("email", ""); }
      }
      if (service instanceof HTMLSelectElement) {
        if (!service.value) { setError("service", "Select a service"); valid = false; } else { setError("service", ""); }
      }
      if (quantity instanceof HTMLInputElement) {
        const q = parseInt(quantity.value || "0", 10);
        if (!q || q < 100) { setError("quantity", "Minimum is 100"); valid = false; } else { setError("quantity", ""); }
      }

      if (!formNote) return;
      if (valid) {
        formNote.textContent = "Thanks! We'll email you a quote shortly.";
        contactForm.reset();
      } else {
        formNote.textContent = "Please fix the errors above.";
      }
    });
  }

  // Highlight active navigation link on scroll
  const updateActiveNavLink = () => {
    const sections = ["home", "features", "pricing", "reviews", "faq", "contact"];
    let activeId = "home";
    const headerHeight = header ? header.offsetHeight + 6 : 0;
    for (const id of sections) {
      const el = document.getElementById(id);
      if (!el) continue;
      const top = el.getBoundingClientRect().top + window.scrollY - headerHeight;
      if (window.scrollY >= top) activeId = id;
    }
    const navLinks = document.querySelectorAll(".site-nav .nav-link");
    for (const link of navLinks) {
      const href = link.getAttribute("href") || "";
      const isActive = href === `#${activeId}`;
      link.classList.toggle("active", isActive);
    }
  };
  updateActiveNavLink();
});

function animateCount(el) {
  const targetStr = el.getAttribute("data-count") || "0";
  const target = parseInt(targetStr, 10) || 0;
  const durationMs = 1200;
  let start = null;

  const step = (timestamp) => {
    if (start === null) start = timestamp;
    const progress = Math.min(1, (timestamp - start) / durationMs);
    const value = Math.floor(easeOutCubic(progress) * target);
    el.textContent = value.toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function easeOutCubic(x) {
  return 1 - Math.pow(1 - x, 3);
}

