(() => {
  "use strict";

  const header = document.querySelector("[data-header]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");
  const yearNodes = document.querySelectorAll("[data-year]");
  const accordion = document.querySelector("[data-accordion]");
  const articleFilters = document.querySelectorAll("[data-article-filter]");
  const articleCards = document.querySelectorAll("[data-article-category]");
  const articleEmpty = document.querySelector("[data-article-empty]");

  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 18);
  };

  const closeMenu = () => {
    if (!menuToggle || !menu) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menu.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  const openMenu = () => {
    if (!menuToggle || !menu) return;
    menuToggle.setAttribute("aria-expanded", "true");
    menu.classList.add("is-open");
    document.body.classList.add("menu-open");
  };

  if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      isOpen ? closeMenu() : openMenu();
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 960) closeMenu();
    });
  }

  if (accordion) {
    accordion.querySelectorAll("details").forEach((item) => {
      item.addEventListener("toggle", () => {
        if (!item.open) return;
        accordion.querySelectorAll("details").forEach((other) => {
          if (other !== item) other.open = false;
        });
      });
    });
  }

  if (articleFilters.length && articleCards.length) {
    articleFilters.forEach((button) => {
      button.addEventListener("click", () => {
        const selected = button.dataset.articleFilter || "all";
        let visibleCount = 0;

        articleFilters.forEach((item) => {
          const isActive = item === button;
          item.classList.toggle("is-active", isActive);
          item.setAttribute("aria-pressed", String(isActive));
        });

        articleCards.forEach((card) => {
          const matches = selected === "all" || card.dataset.articleCategory === selected;
          card.hidden = !matches;
          if (matches) visibleCount += 1;
        });

        if (articleEmpty) articleEmpty.hidden = visibleCount !== 0;
      });
    });
  }

  yearNodes.forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });
})();
