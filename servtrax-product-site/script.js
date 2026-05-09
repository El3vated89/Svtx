document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu Toggle
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  function toggleMenu() {
    mobileMenu.classList.toggle("hidden");
    // small timeout to allow display:block before transform runs
    setTimeout(() => {
      mobileMenu.classList.toggle("open");
    }, 10);
  }

  mobileBtn.addEventListener("click", toggleMenu);

  mobileLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      // Don't close if they expand the industries dropdown
      if (e.target.closest("#mobile-industries-btn")) return;

      if (mobileMenu.classList.contains("open")) {
        toggleMenu();
      }
    });
  });

  // FAQ Accordion
  const faqToggles = document.querySelectorAll(".faq-toggle");

  faqToggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const isExpanded = toggle.getAttribute("aria-expanded") === "true";
      const content = toggle.nextElementSibling;

      // Close all others
      faqToggles.forEach((otherToggle) => {
        if (otherToggle !== toggle) {
          otherToggle.setAttribute("aria-expanded", "false");
          otherToggle.nextElementSibling.classList.remove("open");
        }
      });

      // Toggle current
      if (isExpanded) {
        toggle.setAttribute("aria-expanded", "false");
        content.classList.remove("open");
      } else {
        toggle.setAttribute("aria-expanded", "true");
        content.classList.add("open");
      }
    });
  });

  // Form Submission
  const form = document.getElementById("early-access-form");
  const toast = document.getElementById("toast");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Store in localStorage as requested for the prototype
    let leads = JSON.parse(localStorage.getItem("servtraxLeads") || "[]");
    data.timestamp = new Date().toISOString();
    leads.push(data);
    localStorage.setItem("servtraxLeads", JSON.stringify(leads));

    // Show toast
    toast.classList.remove("hidden");

    // small delay before slide up animation
    setTimeout(() => {
      toast.classList.add("show");
    }, 10);

    form.reset();

    // Hide toast after 4 seconds
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => {
        toast.classList.add("hidden");
      }, 300); // Wait for transition
    }, 4000);
  });

  // Smooth scroll offset for fixed header
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      // Don't interfere if it's just "#"
      if (this.getAttribute("href") === "#") return;

      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // Back to Top Button
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 500) {
        backToTop.classList.add("visible");
      } else {
        backToTop.classList.remove("visible");
      }
    });

    backToTop.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Scroll animations
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        // Optional: Stop observing after animation if you only want it to happen once
        // observer.unobserve(entry.target);
      } else {
        // Optional: remove class when out of view if you want it to trigger again
        entry.target.classList.remove("is-visible");
      }
    });
  }, observerOptions);

  document
    .querySelectorAll(".animate-on-scroll, .feature-item")
    .forEach((el) => {
      observer.observe(el);
    });

  // Randomize Reviews
  const reviewContainers = document.querySelectorAll(".side-scroll-container");
  reviewContainers.forEach((container) => {
    // Basic check to see if this is the reviews container (contains stars)
    if (container.innerHTML.includes("&#9733;")) {
      const cards = Array.from(container.children);
      // shuffle the array
      for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
      }
      // append them back in random order
      cards.forEach((card) => container.appendChild(card));
    }
  });

  // Random popping buttons
  const randomBtns = [
    document.getElementById("randomBtnAI"),
    document.getElementById("randomBtnPrice"),
  ];
  let currentBtn = null;

  if (randomBtns[0] && randomBtns[1]) {
    // Only show them if we've scrolled a bit to not clutter hero
    let canShowRandom = window.scrollY > 300;
    window.addEventListener("scroll", () => {
      canShowRandom = window.scrollY > 300;
      if (!canShowRandom && currentBtn) {
        currentBtn.classList.remove("visible");
      }
    });

    setInterval(() => {
      if (!canShowRandom) return;

      // hide current
      if (currentBtn) {
        currentBtn.classList.remove("visible");
        let oldBtn = currentBtn;
        setTimeout(() => {
          oldBtn.style.display = "none";
        }, 300); // Wait for transition
        currentBtn = null;
      } else {
        // 70% chance to show a button
        if (Math.random() < 0.7) {
          // pick a button
          currentBtn =
            randomBtns[Math.floor(Math.random() * randomBtns.length)];

          currentBtn.style.display = "flex";
          currentBtn.className = "floating-btn floating-btn-left";

          // trigger animation
          setTimeout(() => {
            currentBtn.classList.add("visible");
          }, 50);
        }
      }
    }, 3500); // Pulse every 3.5 seconds to feel dynamic
  }
  const indBtn = document.getElementById("mobile-industries-btn");
  const indList = document.getElementById("mobile-industries-list");
  const indIcon = document.getElementById("mobile-industries-icon");

  if (indBtn && indList) {
    indBtn.addEventListener("click", () => {
      indList.classList.toggle("hidden");
      if (!indList.classList.contains("hidden")) {
        indList.style.display = "flex";
        indIcon.style.transform = "rotate(180deg)";
      } else {
        indList.style.display = "none";
        indIcon.style.transform = "rotate(0deg)";
      }
    });
  }
});
